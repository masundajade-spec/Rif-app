-- Stage in an isolated database after 20261222010000_rif_ai.sql.
begin;
create table public.rif_settings (
 singleton boolean primary key default true check(singleton),
 pilot boolean not null default true,
 sandbox boolean not null default false
);
insert into public.rif_settings default values;
create table public.rif_titles (
 curriculum text not null check(curriculum in ('ZIMSEC','Cambridge')),
 level text not null check(level in ('O-Level','A-Level')),
 subject text not null, depth text not null check(depth in ('foundation','standard','advanced','full')),
 primary key(curriculum,level,subject)
);
create table public.rif_assets (
 video_id int primary key references public.teacher_videos(id),
 object_path text unique not null check (object_path ~ '^[a-zA-Z0-9_-]+/[a-zA-Z0-9_-]+[.]mp4$')
);
create table public.rif_schools (
 id uuid primary key default gen_random_uuid(), payer uuid not null references public.profiles(id),
 name text not null, curriculum text not null check(curriculum in ('ZIMSEC','Cambridge')),
 seats int not null check(seats between 1 and 10000)
);
create table public.rif_seats (
 school_id uuid references public.rif_schools(id), learner uuid references public.profiles(id),
 primary key(school_id,learner)
);
create table public.rif_orders (
 id uuid primary key default gen_random_uuid(), payer uuid not null references public.profiles(id),
 learner uuid references public.profiles(id), kind text not null check(kind in ('book','week','board','both','video','school')),
 curriculum text, level text, subject text, video_id int references public.teacher_videos(id),
 teacher_id int references public.teacher_profiles(id), school_id uuid references public.rif_schools(id),
 seats int, amount_cents int not null check(amount_cents>0), currency text not null default 'USD' check(currency='USD'),
 state text not null default 'pending' check(state in ('pending','paid','refunded','cancelled')),
 poll_url text unique, provider_ref text unique, created_at timestamptz not null default now(),
 paid_at timestamptz, expires_at timestamptz,
 check ((kind='school' and learner is null and school_id is not null and seats>0)
     or (kind<>'school' and learner is not null and school_id is null)),
 check (kind<>'video' or (video_id is not null and teacher_id is not null)),
 check (kind not in ('week','book') or (subject is not null and level is not null)),
 check (kind in ('video','both') or (curriculum is not null and curriculum in ('Cambridge','ZIMSEC')))
);
create index rif_order_access on public.rif_orders(learner,kind,state);
alter table public.teacher_earnings add column rif_order_id uuid unique references public.rif_orders(id);
alter table public.teacher_earnings add column reversed_at timestamptz;
do $$
declare rel text;
begin
 foreach rel in array array['rif_settings','rif_titles','rif_assets','rif_orders','rif_schools','rif_seats'] loop
   execute format('alter table public.%I enable row level security',rel);
   execute format('revoke all on public.%I from public,anon,authenticated',rel);
   execute format('grant select,insert,update,delete on public.%I to service_role',rel);
 end loop;
end $$;
grant select on public.teacher_profiles,public.teacher_videos,public.teacher_earnings to service_role;
grant update(status) on public.teacher_videos to service_role;
revoke insert,update,delete,truncate on public.teacher_earnings from public,anon,authenticated;
-- Authenticated users cannot self-verify a profile, approve videos or change
-- ownership of a paid lesson. Source links of paid submissions remain private.
revoke insert,update,delete,truncate on public.teacher_profiles,public.teacher_videos from public,anon,authenticated;
grant insert (user_id,full_name,school,subject,bio,experience_years,rate_per_hour),
 update (full_name,school,subject,bio,experience_years,rate_per_hour) on public.teacher_profiles to authenticated;
grant insert (teacher_id,title,description,video_url,subject,curriculum,level,is_free,price,status)
 on public.teacher_videos to authenticated;
alter table public.teacher_profiles enable row level security;
alter table public.teacher_videos enable row level security;
alter table public.teacher_earnings enable row level security;
create policy rif_submission on public.teacher_videos as restrictive for insert to authenticated
 with check(status='pending' and video_url ~* '^https://' and (is_free or price>0)
 and exists(select 1 from public.teacher_profiles t where t.id=teacher_id and t.user_id=auth.uid()));
create policy rif_video_sources on public.teacher_videos as restrictive for select to public
 using ((is_free and status='approved') or exists(select 1 from public.teacher_profiles t where t.id=teacher_id and t.user_id=auth.uid()));
create policy rif_teacher_books on public.teacher_earnings as restrictive for select to public
 using (exists(select 1 from public.teacher_profiles t where t.id=teacher_id and t.user_id=auth.uid()));
-- This bucket is populated only by the moderation service after rights review.
insert into storage.buckets(id,name,public) values ('rif-premium','rif-premium',false);
create policy rif_private_assets on storage.objects as restrictive for all to anon, authenticated
 using (bucket_id <> 'rif-premium') with check(bucket_id <> 'rif-premium');

create function public.rif_assign_seat(p_school uuid,p_student uuid) returns void
language plpgsql security definer set search_path='' as $$
declare capacity int;
begin
 select seats into strict capacity from public.rif_schools where id=p_school for update;
 if exists(select from public.rif_seats where school_id=p_school and learner=p_student) then return; end if;
 if (select count(*) from public.rif_seats where school_id=p_school)>=capacity
 then raise exception 'No remaining seats'; end if;
 insert into public.rif_seats values(p_school,p_student);
end $$;
revoke all on function public.rif_assign_seat(uuid,uuid) from public,anon,authenticated;
grant execute on function public.rif_assign_seat(uuid,uuid) to service_role;
revoke insert,update on public.rif_seats from service_role;

create function public.rif_access_for(u uuid,b text,l text,s text,t text) returns boolean
language sql stable security definer set search_path='' as $$
 select u is not null and (
   exists(select 1 from public.rif_settings where pilot)
   or t=(select topic_name from public.syllabus_topics where curriculum=b and level=l and subject=s
         order by topic_order nulls last,id limit 1)
   or exists(select 1 from public.rif_orders o where o.state='paid' and o.expires_at>now()
     and (o.kind='both' or o.curriculum=b) and (
       (o.learner=u and (o.kind in ('both','board') or (o.kind in ('book','week') and o.level=l and o.subject=s)))
       or (o.kind='school' and exists(select 1 from public.rif_seats a join public.rif_schools h on h.id=a.school_id
         where a.school_id=o.school_id and a.learner=u and h.seats=o.seats and h.curriculum=o.curriculum))
     ))
 ) is true
$$;
revoke all on function public.rif_access_for(uuid,text,text,text,text) from public,anon,authenticated;
create function public.rif_my_access(b text,l text,s text,t text) returns boolean
language sql stable security definer set search_path='' as $$
 select public.rif_access_for(auth.uid(),b,l,s,t)
$$;
revoke all on function public.rif_my_access(text,text,text,text) from public;
grant execute on function public.rif_my_access(text,text,text,text) to authenticated;
do $$
declare rel text;
begin
 foreach rel in array array['notes_cache','checkpoint_quiz_cache','flashcards','flashcards_ai_cache'] loop
   execute format('alter table public.%I enable row level security',rel);
   execute format('revoke select on public.%I from public,anon',rel);
   execute format('grant select on public.%I to authenticated',rel);
   execute format('create policy rif_content on public.%I as restrictive for select to authenticated
     using(public.rif_my_access(curriculum,level,subject,%I))',rel,
     case when rel like 'flashcards%' then 'topic' else 'topic_name' end);
 end loop;
end $$;
-- Only the caller's flags and the reviewed public price tier. No IDs of other
-- learners, payment details or teacher records are exposed.
create function public.rif_guide_info() returns table(
 curriculum text, level text, subject text, depth text, full_access boolean, pilot boolean
) language sql stable security definer set search_path='' as $$
 select g.curriculum,g.level,g.subject,r.depth,
   public.rif_access_for(auth.uid(),g.curriculum,g.level,g.subject,null),c.pilot
 from (select distinct t.curriculum,t.level,t.subject from public.syllabus_topics t) g
 cross join public.rif_settings c left join public.rif_titles r
 on (r.curriculum,r.level,r.subject)=(g.curriculum,g.level,g.subject)
 where auth.uid() is not null
$$;
revoke all on function public.rif_guide_info() from public,anon;
grant execute on function public.rif_guide_info() to authenticated;

-- Wrap the existing reservation, so direct reads and generated content have
-- identical entitlement checks before any quota or generation is spent.
alter function public.reserve_rif_ai(uuid,text,text,text,text,text) rename to rif_reserve_after_access;
revoke all on function public.rif_reserve_after_access(uuid,text,text,text,text,text) from service_role;
create function public.reserve_rif_ai(p_user_id uuid,p_feature text,p_curriculum text,p_level text,p_subject text,p_topic text)
returns jsonb language plpgsql security definer set search_path='' as $$
begin
 if not public.rif_access_for(p_user_id,p_curriculum,p_level,p_subject,p_topic)
 then return '{"status":"locked"}'; end if;
 return public.rif_reserve_after_access(p_user_id,p_feature,p_curriculum,p_level,p_subject,p_topic);
end $$;
revoke all on function public.reserve_rif_ai(uuid,text,text,text,text,text) from public,anon,authenticated;
grant execute on function public.reserve_rif_ai(uuid,text,text,text,text,text) to service_role;

-- A verified gateway event and the ledger entry commit together. The order
-- itself is the entitlement. A reversal invalidates it without deleting history.
create function public.rif_settle(p_id uuid,p_ref text,p_cents int,p_currency text,p_state text)
returns text language plpgsql security definer set search_path='' set timezone='UTC' as $$
declare o public.rif_orders%rowtype; fee int;
begin
 select * into strict o from public.rif_orders where id=p_id for update;
 if o.amount_cents is distinct from p_cents or p_currency is distinct from o.currency
    or nullif(trim(p_ref),'') is null or o.poll_url is null or (o.provider_ref is not null and o.provider_ref<>p_ref)
 then raise exception 'Payment mismatch'; end if;
 if o.state=p_state then return o.state; end if;
 if p_state in ('refunded','cancelled') and o.state in ('pending','paid') then
   update public.rif_orders set state=p_state,provider_ref=p_ref where id=o.id;
   update public.teacher_earnings set reversed_at=now() where rif_order_id=o.id;
 elsif p_state='paid' and o.state='pending' then
   update public.rif_orders set state='paid',provider_ref=p_ref,paid_at=now(),expires_at=
     case when o.kind='week' then now()+interval '7 days' when o.kind<>'video' then now()+interval '1 month' end
     where id=o.id;
   if o.kind='video' then
     fee:=round(o.amount_cents*0.15);
     insert into public.teacher_earnings(teacher_id,student_id,video_id,amount,rif_commission,teacher_payout,rif_order_id)
       values(o.teacher_id,o.learner,o.video_id,o.amount_cents/100.0,fee/100.0,(o.amount_cents-fee)/100.0,o.id);
   end if;
 else raise exception 'Invalid state transition'; end if;
 return p_state;
end $$;
revoke all on function public.rif_settle(uuid,text,int,text,text) from public,anon,authenticated;
grant execute on function public.rif_settle(uuid,text,int,text,text) to service_role;
commit;

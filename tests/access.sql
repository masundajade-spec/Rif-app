-- Disposable test only. Load the fixture from reservation.sql and the AI migration first.
create schema auth;
create function auth.uid() returns uuid language sql as $$select nullif(current_setting('test.uid',true),'')::uuid$$;
create schema storage;
create table storage.buckets(id text primary key,name text,public boolean);
create table storage.objects(bucket_id text);
create table profiles(id uuid primary key);
create table teacher_profiles(id int primary key,user_id uuid,full_name text,school text,subject text,bio text,experience_years int,rate_per_hour numeric);
create table teacher_videos(id int primary key,teacher_id int,title text,description text,video_url text,subject text,curriculum text,level text,is_free boolean,price numeric,status text);
create table teacher_earnings(teacher_id int,student_id uuid,video_id int,amount numeric,rif_commission numeric,teacher_payout numeric);
create table flashcards(curriculum text,level text,subject text,topic text);
alter table syllabus_topics add column topic_order int default 1;
create policy existingread on notes_cache for select using(true);
alter table notes_cache enable row level security;
-- MIGRATION
insert into syllabus_topics(subject,curriculum,level,topic_name,topic_order) values('Mathematics','ZIMSEC','O-Level','Algebra',2);
insert into notes_cache(curriculum,level,subject,topic_name,content) values('ZIMSEC','O-Level','Mathematics','Algebra','Premium');
update rif_settings set pilot=false;
insert into profiles values ('11111111-1111-4111-8111-111111111111'),('22222222-2222-4222-8222-222222222222');
insert into teacher_profiles(id) values(3);
insert into teacher_videos(id) values(4);
set test.uid = '11111111-1111-4111-8111-111111111111';
set role authenticated;
do $$ begin
 assert (select count(*) from notes_cache)=1;
 assert (select full_access is false from public.rif_guide_info() limit 1);
 assert (select content from notes_cache limit 1)='Saved';
 assert not has_table_privilege('authenticated','rif_orders','SELECT');
 assert not has_column_privilege('authenticated','teacher_videos','status','UPDATE');
 assert not has_function_privilege('authenticated','rif_settle(uuid,text,int,text,text)','EXECUTE');
end $$;
reset role;
do $$
declare
 u uuid:=auth.uid(); stranger uuid:='22222222-2222-4222-8222-222222222222';
 o uuid; sch uuid; denied boolean:=false;
begin
 assert public.reserve_rif_ai(u,'notes','ZIMSEC','O-Level','Mathematics','Algebra')->>'status'='locked';
 assert public.reserve_rif_ai(u,'notes','ZIMSEC','O-Level','Mathematics','Integration')->>'status'='cached';
 assert not exists (select from ai_usage_log);
 insert into rif_orders(payer,learner,kind,curriculum,level,subject,amount_cents,poll_url)
 values(stranger,u,'book','ZIMSEC','O-Level','Mathematics',199,'poll1') returning id into o;
 begin perform rif_settle(o,'a',99,'USD','paid'); exception when raise_exception then denied:=true; end;
 assert denied and not rif_access_for(u,'ZIMSEC','O-Level','Mathematics','Algebra');
 perform rif_settle(o,'a',199,'USD','paid');
 assert rif_access_for(u,'ZIMSEC','O-Level','Mathematics','Algebra');
 assert not rif_access_for(stranger,'ZIMSEC','O-Level','Mathematics','Algebra');
 assert not rif_access_for(u,'Cambridge','O-Level','Mathematics','Algebra');
 assert not rif_access_for(u,'ZIMSEC','A-Level','Mathematics','Algebra');
 assert not rif_access_for(u,'ZIMSEC','O-Level','History','Algebra');
 update rif_orders set expires_at=now()-interval '1 second' where id=o;
 assert not rif_access_for(u,'ZIMSEC','O-Level','Mathematics','Algebra');
 insert into rif_orders(payer,learner,kind,teacher_id,video_id,amount_cents,poll_url)
 values(u,u,'video',3,4,10000,'poll2') returning id into o;
 perform rif_settle(o,'b',10000,'USD','paid');
 perform rif_settle(o,'b',10000,'USD','paid');
 assert (select count(*) from teacher_earnings)=1;
 assert (select teacher_payout=85 and rif_commission=15 from teacher_earnings);
 perform rif_settle(o,'b',10000,'USD','refunded');
 assert (select reversed_at is not null from teacher_earnings);
 denied:=false;
 begin perform rif_settle(o,'b',10000,'USD','paid'); exception when raise_exception then denied:=true; end;
 assert denied;
 insert into rif_schools(payer,name,curriculum,seats) values(stranger,'Test','ZIMSEC',1) returning id into sch;
 perform rif_assign_seat(sch,u);
 perform rif_assign_seat(sch,u);
 denied:=false;
 begin perform rif_assign_seat(sch,stranger); exception when raise_exception then denied:=true; end;
 assert denied;
 insert into rif_orders(payer,kind,school_id,seats,curriculum,amount_cents,poll_url)
 values(stranger,'school',sch,1,'ZIMSEC',100,'poll3') returning id into o;
 perform rif_settle(o,'c',100,'USD','paid');
 assert rif_access_for(u,'ZIMSEC','O-Level','Mathematics','Algebra');
 assert not rif_access_for(u,'Cambridge','O-Level','Mathematics','Algebra');
 perform rif_settle(o,'c',100,'USD','refunded');
 assert not rif_access_for(u,'ZIMSEC','O-Level','Mathematics','Algebra');
 update rif_settings set pilot=true;
 assert rif_access_for(u,'ZIMSEC','O-Level','Mathematics','Algebra');
end $$;

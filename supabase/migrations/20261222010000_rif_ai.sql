-- Apply only alongside the server-based AI release. No content is deleted.
begin;

alter table public.ai_usage_log add column if not exists request_key text;

-- Preserve existing RLS-protected cache reads. Only trusted code may publish
-- shared content, edit the syllabus or account for generation.
revoke insert, update, delete, truncate on
  public.ai_usage_log, public.notes_cache, public.flashcards_ai_cache,
  public.checkpoint_quiz_cache, public.syllabus_topics
  from public, anon, authenticated;
revoke select on public.ai_usage_log from public, anon, authenticated;
grant select on public.syllabus_topics to service_role;
grant select, insert on public.ai_usage_log, public.notes_cache,
  public.checkpoint_quiz_cache, public.flashcards_ai_cache to service_role;
grant usage on sequence public.ai_usage_log_id_seq, public.notes_cache_id_seq,
  public.flashcards_ai_cache_id_seq, public.checkpoint_quiz_cache_id_seq to service_role;

-- Called with the user ID verified by Auth on the server. Never accept an
-- account ID supplied in the browser request. Times in these tables are UTC.
create or replace function public.reserve_rif_ai(
  p_user_id uuid, p_feature text, p_curriculum text, p_level text, p_subject text, p_topic text
) returns jsonb language plpgsql volatile security invoker
set search_path = '' set timezone = 'UTC' as $$
declare
  saved jsonb;
  requested text := jsonb_build_array(p_feature,p_curriculum,p_level,p_subject,p_topic)::text;
  stamp timestamp;
begin
  if p_user_id is null or p_feature is null or p_feature not in ('notes','flashcards','checkpoint_quiz')
    or nullif(trim(p_topic),'') is null or length(p_topic) > 200 then
    return '{"status":"invalid"}';
  end if;

  -- Reject unknown subject combinations. Cards also support custom subtopics.
  if not exists (
    select 1 from public.syllabus_topics
    where curriculum=p_curriculum and level=p_level and subject=p_subject
      and (p_feature='flashcards' or topic_name=p_topic)
  ) then return '{"status":"invalid"}'; end if;

  -- Serialize only this short reservation, never the external API call.
  perform pg_advisory_xact_lock(126504422);
  stamp := clock_timestamp();
  if p_feature='notes' then
    select to_jsonb(content) into saved from public.notes_cache
      where curriculum=p_curriculum and level=p_level and subject=p_subject and topic_name=p_topic;
  elsif p_feature='checkpoint_quiz' then
    select questions into saved from public.checkpoint_quiz_cache
      where curriculum=p_curriculum and level=p_level and subject=p_subject and topic_name=p_topic;
  else
    select cards into saved from public.flashcards_ai_cache
      where curriculum=p_curriculum and level=p_level and subject=p_subject and topic=p_topic;
  end if;
  if saved is not null then return jsonb_build_object('status','cached','content',saved); end if;

  if exists (select 1 from public.ai_usage_log where request_key=requested
             and created_at > stamp - interval '90 seconds') then
    return '{"status":"busy"}';
  end if;
  if (select count(*) from public.ai_usage_log where user_id=p_user_id
      and created_at >= date_trunc('day',stamp)) >= 8 then
    return '{"status":"daily"}';
  end if;
  -- Keep the existing estimate. Actual provider billing varies with tokens.
  if (select coalesce(sum(estimated_cost),0) from public.ai_usage_log) + 0.03 > 4.50 then
    return '{"status":"budget"}';
  end if;
  insert into public.ai_usage_log(user_id,feature,estimated_cost,created_at,request_key)
    values(p_user_id,p_feature,0.03,stamp,requested);
  return '{"status":"reserved"}';
end;
$$;

revoke all on function public.reserve_rif_ai(uuid,text,text,text,text,text)
  from public, anon, authenticated;
grant execute on function public.reserve_rif_ai(uuid,text,text,text,text,text) to service_role;
commit;

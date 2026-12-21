-- Standalone fixture. Run ONLY in an empty, disposable PostgreSQL database.
create role anon;
create role authenticated;
create role service_role;
create table public.syllabus_topics (id serial, subject text, curriculum text, level text, topic_name text);
create table public.ai_usage_log (id serial, user_id uuid, feature text, estimated_cost numeric, created_at timestamp);
create table public.notes_cache (id serial, curriculum text, level text, subject text, topic_name text, content text);
create table public.flashcards_ai_cache (id serial, curriculum text, level text, subject text, topic text, cards jsonb);
create table public.checkpoint_quiz_cache (id serial, curriculum text, level text, subject text, topic_name text, questions jsonb);
grant all on all tables in schema public to anon, authenticated;
insert into public.syllabus_topics(subject,curriculum,level,topic_name)
values ('Mathematics','ZIMSEC','O-Level','Integration');
insert into public.notes_cache(curriculum,level,subject,topic_name,content)
values ('ZIMSEC','O-Level','Mathematics','Integration','Saved');
-- MIGRATION
do $$
begin
  assert not has_function_privilege('authenticated','public.reserve_rif_ai(uuid,text,text,text,text,text)','execute');
  assert not has_function_privilege('anon','public.reserve_rif_ai(uuid,text,text,text,text,text)','execute');
  assert not has_table_privilege('authenticated','public.notes_cache','insert');
  assert not has_table_privilege('anon','public.ai_usage_log','select');
  assert has_table_privilege('authenticated','public.notes_cache','select');
end; $$;
set role service_role;
do $$
declare
  u uuid := gen_random_uuid();
  v uuid := gen_random_uuid();
begin
  assert public.reserve_rif_ai(u,'notes','ZIMSEC','O-Level','Mathematics','Integration')->>'content' = 'Saved';
  assert public.reserve_rif_ai(u,'notes','ZIMSEC','O-Level','Mathematics','Unknown')->>'status' = 'invalid';
  assert (select count(*) from public.ai_usage_log) = 0;
  assert public.reserve_rif_ai(u,'checkpoint_quiz','ZIMSEC','O-Level','Mathematics','Integration')->>'status' = 'reserved';
  assert public.reserve_rif_ai(v,'checkpoint_quiz','ZIMSEC','O-Level','Mathematics','Integration')->>'status' = 'busy';
  for i in 1..7 loop
    assert public.reserve_rif_ai(u,'flashcards','ZIMSEC','O-Level','Mathematics','Subtopic ' || i)->>'status' = 'reserved';
  end loop;
  assert public.reserve_rif_ai(u,'flashcards','ZIMSEC','O-Level','Mathematics','More')->>'status' = 'daily';
  assert (select count(*) from public.ai_usage_log) = 8;
  assert public.reserve_rif_ai(v,'flashcards','ZIMSEC','O-Level','Mathematics','More')->>'status' = 'reserved';
  insert into public.ai_usage_log(estimated_cost) values(4.23);
  assert public.reserve_rif_ai(v,'flashcards','ZIMSEC','O-Level','Mathematics','Last')->>'status' = 'budget';
  assert public.reserve_rif_ai(v,'notes','ZIMSEC','O-Level','Mathematics','Integration')->>'status' = 'cached';
end; $$;
reset role;

import test from 'node:test';
import assert from 'node:assert/strict';
import handler from '../api/study.js';
import { requestStudyContent } from '../src/studyContent.js';

const fields = { curriculum: 'ZIMSEC', level: 'O-Level', subject: 'Additional Mathematics', topic: 'Integration' };
const notes = ['Key Concepts','Detailed Explanation','Examples','Exam Tips','Summary']
  .map(s => '## ' + s + '\nAn explanation with a worked example for this section.').join('\n');
const cards = Array.from({length:10}, (_,i) => ({front: 'Explain ' + i, back:'Definition'}));
const quiz = Array.from({length:3}, (_,i) => ({
  question: 'Question ' + i, options:{A:'One',B:'Two',C:'Three',D:'Four'}, correct:'A'
}));

async function run(t, opts = {}) {
  const feature = opts.feature || 'notes';
  const logs = [], writes = [];
  const req = { method: 'POST', headers: {'content-type':'application/json', authorization:'Bearer session'},
    body: { ...fields, feature }, ...opts.request };
  const res = {
    setHeader() {}, status(n) { this.code = n; return this; },
    json(body) { this.body = body; return this; },
  };
  const vars = { SUPABASE_URL:'https://demo.invalid', SUPABASE_SECRET_KEY:'sb_secret_example',
    ANTHROPIC_API_KEY:opts.paused ? '' : 'test-provider' };
  const prior = { ...process.env };
  Object.assign(process.env,vars);
  t.after(() => {
    for (const key of Object.keys(vars)) {
      if (prior[key] === undefined) delete process.env[key];
      else process.env[key] = prior[key];
    }
  });
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    const path = new URL(url).pathname;
    logs.push(path);
    const json = x => Response.json(x);
    const headers = new Headers(init.headers);
    if (path === '/auth/v1/user') {
      logs.push(headers.get('authorization'));
      return opts.signedOut ? Response.json({message:'Denied'}, {status:401}) : json({ id:'student' });
    }
    if (path === '/rest/v1/rpc/reserve_rif_ai') {
      logs.push(JSON.parse(init.body).p_user_id);
      return json(opts.decision || {status:'reserved'});
    }
    if (path === '/v1/messages') {
      logs.push(headers.get('x-api-key'));
      if (opts.outage) return new Response('private provider details',{status:503});
      return json({stop_reason:opts.stop || 'end_turn',content:[{type:'text',text:opts.text ?? notes}]});
    }
    if (path.startsWith('/rest/v1/')) {
      writes.push(JSON.parse(init.body));
      return opts.writeFailure ? Response.json({message:'private db details'},{status:400}) : new Response(null,{status:201});
    }
    throw Error('Unexpected path');
  });
  await handler(req,res);
  return { code:res.code, body:res.body, logs, writes };
}

for (const [feature,table,field,content] of [
  ['notes','notes_cache','content',notes],
  ['flashcards','flashcards_ai_cache','cards',cards],
  ['checkpoint_quiz','checkpoint_quiz_cache','questions',quiz],
]) {
  test('verified session, quota then validated ' + feature, async t => {
    const result = await run(t,{feature,text:feature === 'notes' ? notes : JSON.stringify(content)});
    assert.deepEqual(result.logs, ['/auth/v1/user','Bearer session','/rest/v1/rpc/reserve_rif_ai','student',
      '/v1/messages','test-provider','/rest/v1/'+table]);
    assert.equal(result.code,200);
    assert.deepEqual(result.body,{content});
    assert.deepEqual(result.writes[0][field],content);
    assert.equal(result.writes[0].generated_by,'student');
  });
}
for (const [label,opts,code] of [
  ['missing configuration',{paused:true},503],
  ['GET',{request:{method:'GET'}},405],
  ['missing token',{request:{headers:{'content-type':'application/json'}}},401],
  ['unverified token',{signedOut:true},401],
  ['unknown feature',{feature:'unknown'},400],
  ['unexpected request fields',{request:{body:{...fields,feature:'notes',model:'other'}}},400],
  ['budget',{decision:{status:'budget'}},429],
  ['daily',{decision:{status:'daily'}},429],
  ['busy',{decision:{status:'busy'}},409],
  ['unknown decision',{decision:{}},503],
  ['cached',{decision:{status:'cached',content:notes}},200],
]) {
  test(label+' skips provider',async t=>{
    const result=await run(t,opts);
    assert.equal(result.code,code);
    assert.ok(!result.logs.includes('/v1/messages'));
    assert.equal(result.writes.length,0);
    if (code===200) assert.deepEqual(result.body,{content:notes});
  });
}
for (const [label,opts] of [
  ['truncated response',{stop:'max_tokens'}],
  ['missing notes sections',{text:'Short'}],
  ['invalid card count',{feature:'flashcards',text:'[]'}],
  ['invalid quiz',{feature:'checkpoint_quiz',text:'[{}, {}, {}]'}],
  ['provider failure',{outage:true}],
  ['cache error',{writeFailure:true}],
]) {
  test(label+' returns a generic error',async t=>{
    const result=await run(t,opts);
    assert.deepEqual(result.body,{error:'unavailable'});
    assert.equal(result.code,opts.writeFailure?503:502);
    if(!opts.writeFailure) assert.equal(result.writes.length,0);
  });
}
test('client sends only the session and topic to the RIF API',async t=>{
  const client={auth:{getSession:async()=>({data:{session:{access_token:'session'}}})}};
  t.mock.method(globalThis,'fetch',async(url,init)=>{
    assert.equal(url,'/api/study');
    assert.equal(init.headers.Authorization,'Bearer session');
    assert.deepEqual(JSON.parse(init.body),{...fields,feature:'notes'});
    return Response.json({content:notes});
  });
  assert.equal(await requestStudyContent(client,'notes',...Object.values(fields)),notes);
});

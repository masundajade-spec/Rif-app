import test from 'node:test'
import assert from 'node:assert/strict'
import {Paynow} from 'paynow'
import {quote,reconcile,providerURL} from '../server/commerce.js'
import payment from '../api/payment.js'
import {serveVideo} from '../api/video.js'

const payer='22222222-2222-4222-8222-222222222222'
const learner='11111111-1111-4111-8111-111111111111'
function fakeDB(tables,user={id:payer}) {
  return {
    auth:{async getUser(){return {data:{user}}}},
    from(k) {
      let data=tables[k]
      return {select(){return this},limit(){return this},
        eq(name,value){if(data?.[name]!==value)data=null;return this},
        async single(){return {data,error:!data}},async maybeSingle(){return {data}},
        async order(){return {data:[data]}}}
    }
  }
}
function response(){return {setHeader(){},status(n){this.code=n;return this},json(body){this.body=body}}}
test('payment route is closed by default',async()=>{
  const res=response()
  await payment({method:'POST',body:{amount:1}},res)
  assert.equal(res.code,503)
})
test('server sets amount, title, linked learner and school seats',async()=>{
  const db=fakeDB({parent_children:{child_id:learner,parent_id:payer},
    syllabus_topics:{id:42,curriculum:'ZIMSEC',level:'O-Level',subject:'Maths'},
    rif_titles:{curriculum:'ZIMSEC',level:'O-Level',subject:'Maths',depth:'foundation'},
    rif_schools:{id:learner,curriculum:'ZIMSEC',payer,seats:200}})
  const book={kind:'book',id:42,learner}
  assert.equal((await quote(db,payer,book)).amount_cents,199)
  assert.equal((await quote(db,payer,{...book,kind:'week'})).amount_cents,75)
  assert.equal((await quote(db,payer,{kind:'school',id:learner})).amount_cents,20000)
  await assert.rejects(quote(db,payer,{...book,amount:1}))
  await assert.rejects(quote(fakeDB({}),payer,book))
  await assert.rejects(quote(db,learner,{kind:'school',id:learner}))
})
test('status is polled from a stored Paynow URL and checked with SDK before settlement',async()=>{
  const order={id:'order',poll_url:'https://www.paynow.co.zw/interface/checkpayment/?guid=x',currency:'USD',amount_cents:199}
  let writes=0
  const db={rpc(name,p){writes++;assert.equal(name,'rif_settle');return {data:p.p_state}}}
  const client=new Paynow('test','fake-test-key','','')
  const poll=(fields,invalid=false)=>async()=>{
    const data={reference:'order',paynowreference:'tx1',amount:'1.99',status:'Paid',...fields}
    const hash=invalid?'invalid':client.generateHash(data,'fake-test-key')
    return {ok:true,text:async()=>new URLSearchParams({...data,hash}).toString()}
  }
  assert.throws(()=>providerURL('https://example.org/',true))
  await assert.rejects(reconcile(db,order,client,poll({},true)))
  for(const invalid of [{amount:'1.00'},{reference:'other'},{currency:'EUR'}]) {
    await assert.rejects(reconcile(db,order,client,poll(invalid)))
  }
  assert.equal(await reconcile(db,order,client,poll({status:'Sent'})),'pending')
  assert.equal(writes,0)
  assert.equal(await reconcile(db,order,client,poll({})),'paid')
  assert.equal(await reconcile(db,order,client,poll({status:'Refunded'})),'refunded')
})
test('video listing withholds source, only a paid owner can obtain short playback',async()=>{
  const data={teacher_videos:{id:1,status:'approved',video_url:'private',is_free:false},
    rif_assets:{video_id:1,object_path:'teacher/lesson.mp4'},
    rif_orders:{learner,kind:'video',video_id:1,state:'paid'}}
  let calls=0
  async function run(action,user){
    const db=fakeDB(data,{id:user})
    db.storage={from:()=>({createSignedUrl(path,seconds){
      calls++;assert.equal(path,'teacher/lesson.mp4');assert.equal(seconds,120)
      return {data:{signedUrl:'temporary'}}
    }})}
    const res=response()
    await serveVideo({method:'POST',headers:{authorization:'Bearer session'},body:{id:1,action}},res,()=>db)
    return res
  }
  assert.equal((await run('list',payer)).body.items[0].video_url,null)
  assert.equal((await run('review',payer)).code,403)
  assert.equal((await run('watch',payer)).code,403)
  assert.equal(calls,0)
  assert.equal((await run('watch',learner)).body.url,'temporary')
  data.rif_orders.state='refunded'
  assert.equal((await run('watch',learner)).code,403)
  assert.equal(calls,1)
})

import test from 'node:test'
import assert from 'node:assert/strict'
import {environment} from '../server/chemistry/environment.js'
import {serveBook} from '../server/book.js'
import {parseChapter,chemistryDrafts,chemistryOrder,bookRows,isChapter,environmentId,deckTopics,chemistryOutline} from '../src/bookIndex.js'
import {usableCheckpoint} from '../src/checkpoint.js'
import {openChapter,localProgress,setLocal,withLocal} from '../src/bookClient.js'
import {catalogue,filterGuides,lessonFor} from '../src/libraryShelf.js'
import {reagents,steps,salts,airVolumes,reactions,scrub,balance,leaf} from '../src/environmentModels.js'
import {inventory} from './chemicalInventory.js'

const unit=parseChapter(environment)
const lines=unit.sections.flatMap(s=>s.blocks)
const course={subject:'Chemistry',curriculum:'Cambridge',level:'O-Level'}
const topic='Chemistry of the Environment'
const original=chemistryOrder.filter(t=>t!==topic).map((topic_name,id)=>({...course,topic_name,id:id+1}))

test('Unit 10 requires 5070 book access, even for a local topic',async()=>{
  assert.equal(unit.title,topic)
  assert.deepEqual(chemistryDrafts.slice(0,10),chemistryOrder.slice(0,10))
  const lesson={...course,topic}
  assert.ok(isChapter(lesson))
  await assert.rejects(openChapter({auth:{getSession:()=>({data:{session:null}})}},lesson),/Sign in/)
  async function read(patch,authorization='Bearer test'){
    const data=[{...course,full_access:true,...patch}]
    const client={auth:{getUser:()=>({data:{user:{id:'test'}}})},rpc:()=>({setHeader:()=>({data})})}
    const res={setHeader(){},status(code){this.code=code;return this},json(body){return [this.code,body.text]}}
    return serveBook({method:'POST',headers:{authorization},body:{chapter:topic}},res,client,true)
  }
  assert.deepEqual(await read({}),[200,environment])
  assert.deepEqual(await read({},''),[401,undefined])
  for(const other of [{curriculum:'ZIMSEC'},{subject:'Physics'},{level:'A-Level'},{full_access:false}]){
    assert.deepEqual(await read(other),[403,undefined])
  }
})
test('The missing topic appears once in Library, Notes and decks, without replacing a database id',()=>{
  const rows=bookRows(original)
  assert.deepEqual(bookRows(rows),rows)
  assert.equal(chemistryOutline(rows)[9].id,environmentId)
  const names=original.map(({topic_name})=>({topic_name}))
  assert.deepEqual(deckTopics(course,names),chemistryOrder)
  const real={...course,topic_name:topic,id:130}
  const complete=bookRows([...original,real])
  assert.equal(complete.length,12)
  assert.deepEqual(chemistryOutline(complete)[9],{...real,topic_order:10})
  for(const patch of [{curriculum:'ZIMSEC'},{level:'A-Level'},{subject:'Biology'}]){
    const other={...course,...patch}
    assert.ok(!deckTopics(other,names).includes(topic))
    assert.equal(bookRows(original.map(row=>({...row,...other}))).length,11)
  }
  const saved={...lessonFor(course,topic),y:87}
  const {guides,resume,next}=catalogue(rows,[{topic_id:environmentId,status:'in_progress'}],saved)
  assert.equal(next.topic,topic)
  assert.equal(filterGuides(guides,{query:'environment'})[0].topics[9].id,environmentId)
  assert.equal(lessonFor(guides[0],topic,resume),saved)
})
test('Device progress is separate by learner and retains existing mathematics progress',()=>{
  const store=new Map()
  const old=globalThis.localStorage
  try{
    globalThis.localStorage={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)}
    const prior=JSON.stringify({math:'done'})
    store.set('rif:v1:a:4037-progress',prior)
    setLocal('a',environmentId,'in_progress')
    assert.equal(store.get('rif:v1:a:4037-progress'),prior)
    assert.deepEqual(localProgress('a'),{math:'done',[environmentId]:'in_progress'})
    assert.deepEqual(localProgress('b'),{})
    setLocal('a',environmentId,'done')
    setLocal('a','math','in_progress')
    const progress=withLocal([],'a')
    assert.deepEqual(progress.map(p=>p.syllabus_topics.subject),['Additional Mathematics','Chemistry'])
    assert.equal(catalogue(bookRows(original),progress).guides[0].activity.done,1)
  }finally{
    if(old===undefined)delete globalThis.localStorage
    else globalThis.localStorage=old
  }
})
test('All 12 sections have revision links, an interactive figure, worked examples and independent practice',()=>{
  assert.equal(unit.ref,'10.1–10.3')
  const lessons=unit.sections.slice(1,-1)
  assert.deepEqual(lessons.map(l=>l.ref),[...Array(4).fill('10.1'),'10.2',...Array(7).fill('10.3')])
  for(const l of lessons){
    assert.ok(l.recap.title && l.recap.text && !l.blocks.includes(l.recap.text))
    for(const prefix of ['>','?'])assert.equal(l.blocks.filter(b=>b.startsWith(prefix)).length,2)
    assert.equal(l.blocks.filter(b=>b.startsWith('@chem-env-')).length,1)
  }
  assert.deepEqual(lines.filter(x=>x.startsWith('@')).map(x=>x.slice(10)),
    ['tests','purity','river','works','nutrients','air','burn','engine','scrub','energy','actions','leaf'])
  const qs=lines.filter(s=>s.startsWith('?')).map(q=>q.split(' › '))
  assert.equal(new Set(qs.map(q=>q[0])).size,25)
  assert.ok(qs.every(q=>q.length===2 && q[1].trim()))
  assert.equal(new Set(unit.flashcards.map(f=>f.front)).size,24)
  assert.ok(unit.flashcards.every(f=>f.back))
  assert.ok(usableCheckpoint(unit.checkpoint_quiz))
  assert.deepEqual(unit.checkpoint_quiz.map(x=>x.options[x.correct]),['Both contain water','Reaction with calcium oxide','12'])
  for(const x of unit.checkpoint_quiz)assert.equal(new Set(Object.values(x.options)).size,4)
})
test('All twelve display equations and three simulated combustion outcomes conserve atoms',()=>{
  const equations=lines.filter(s=>s.startsWith('::')).map(s=>s.split(' | ')[2])
  assert.deepEqual(inventory('C₆H₁₂O₆'),{charge:0,C:6,H:12,O:6})
  assert.equal(equations.length,12)
  for(const eq of [...equations,...reactions.map(r=>r[0])]){
    const [l,r]=eq.split(' → ')
    assert.deepEqual(inventory(l),inventory(r),eq)
  }
  assert.ok(equations.includes('2CO + 2NO → 2CO₂ + N₂'))
  for(let n=1;n<=5;n++){
    const {co2,water,oxygen,atoms}=leaf(n)
    assert.deepEqual([co2,water,oxygen],[6*n,6*n,6*n])
    assert.deepEqual(atoms,[co2,2*water,2*co2+water])
    assert.deepEqual(atoms,[6*n,12*n,6*n+2*oxygen])
  }
})
test('Water tests, treatment order and fertiliser atom counts match the lessons',()=>{
  assert.deepEqual(reagents.map(x=>[x.dry,x.wet]),[['White','Blue'],['Blue','Pink']])
  assert.deepEqual(steps.map(x=>x[0]),['Sedimentation','Filtration','Activated carbon','Chlorination'])
  for(const [,formula,npk] of salts){
    const {N=0,P=0,K=0}=inventory(formula.replace('(NH₄)₂','N₂H₈'))
    assert.deepEqual(npk,[N,P,K])
  }
})
test('Air, gas removal and energy models agree with conservation and boundary cases',()=>{
  assert.deepEqual(airVolumes(1000),[780,210,10])
  for(let i=0;i<=100;i++){
    const {captured,released}=scrub(240,i)
    assert.equal(released+captured,240)
    assert.equal(captured,240*i/100)
    assert.ok(released>=0)
    const model=balance(30,i)
    assert.equal(model.net,70-i)
    assert.equal(model.trend,i===70?'In balance':i<70?'Energy increases':'Energy decreases')
  }
})

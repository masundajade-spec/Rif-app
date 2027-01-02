import test from 'node:test'
import assert from 'node:assert/strict'
import {metals} from '../server/chemistry/metals.js'
import {serveBook} from '../server/book.js'
import {parseChapter,chemistryDrafts,chemistryOrder,bookRows,isChapter} from '../src/bookIndex.js'
import {usableCheckpoint} from '../src/checkpoint.js'
import {openChapter} from '../src/bookClient.js'
import {series,pairs,exchange,corrosion} from '../src/metalModels.js'
import {inventory} from './chemicalInventory.js'

const unit=parseChapter(metals)
const lines=unit.sections.flatMap(s=>s.blocks)
const course={subject:'Chemistry',curriculum:'Cambridge',level:'O-Level'}
test('Metals is Unit 9 of 5070, with the original id and access checks',async()=>{
  assert.equal(unit.title,'Metals')
  assert.deepEqual(chemistryDrafts.slice(0,9),chemistryOrder.slice(0,9))
  const lesson={...course,topic:unit.title}
  assert.ok(isChapter(lesson))
  const [row]=bookRows([{...course,topic_name:unit.title,id:49,status:'in_progress'}])
  assert.deepEqual([row.id,row.status,row.topic_order],[49,'in_progress',9])
  await assert.rejects(openChapter({auth:{getSession:()=>({data:{session:null}})}},lesson),/Sign in/)
  async function read(patch,authorization='Bearer test'){
    const data=[{...course,full_access:true,...patch}]
    const client={auth:{getUser:()=>({data:{user:{id:'test'}}})},rpc:()=>({setHeader:()=>({data})})}
    const res={setHeader(){},status(code){this.code=code;return this},json(body){return [this.code,body.text]}}
    return serveBook({method:'POST',headers:{authorization},body:{chapter:'Metals'}},res,client,true)
  }
  assert.deepEqual(await read({}),[200,metals])
  assert.deepEqual(await read({},''),[401,undefined])
  for(const other of [{curriculum:'ZIMSEC'},{subject:'Physics'},{level:'A-Level'},{full_access:false}]){
    assert.deepEqual(await read(other),[403,undefined])
  }
})
test('Every Metals lesson has linked revision, a model and two examples and exercises',()=>{
  assert.equal(unit.ref,'9.1–9.6')
  const lessons=unit.sections.slice(1,-1)
  assert.deepEqual(lessons.map(l=>l.ref),['9.1','9.1','9.2','9.3','9.4','9.4','9.4','9.5','9.5','9.6','9.6'])
  for(const l of lessons){
    assert.ok(l.recap.title && l.recap.text && !l.blocks.includes(l.recap.text))
    for(const prefix of ['>','?'])assert.equal(l.blocks.filter(b=>b.startsWith(prefix)).length,2)
    assert.equal(l.blocks.filter(b=>b.startsWith('@chem-mt-')).length,1)
  }
  assert.deepEqual(lines.filter(x=>x.startsWith('@')).map(x=>x.slice(9)),
    ['slip','products','cable','alloy','series','swap','evidence','rust','protect','furnace','cell'])
  const qs=lines.filter(s=>s.startsWith('?')).map(q=>q.split(' › '))
  assert.equal(new Set(qs.map(q=>q[0])).size,23)
  assert.ok(qs.every(q=>q.length===2 && q[1].trim()))
  assert.equal(new Set(unit.flashcards.map(f=>f.front)).size,22)
  assert.ok(unit.flashcards.every(f=>f.back))
  assert.ok(usableCheckpoint(unit.checkpoint_quiz))
  assert.deepEqual(unit.checkpoint_quiz.map(x=>x.options[x.correct]),
    ['Between zinc and iron','Zinc in contact with steel','Al³⁺ gains three electrons'])
  for(const x of unit.checkpoint_quiz)assert.equal(new Set(Object.values(x.options)).size,4)
})
function balance(eq){
  const [left,right]=eq.split(' → ')
  // Expand the single repeated group for the shared atom counter.
  const count=s=>inventory(s.replaceAll('Ca(OH)₂','CaO₂H₂'))
  assert.deepEqual(count(left),count(right),eq)
}
test('All 21 equation blocks conserve atoms and charge, including extraction',()=>{
  const equations=lines.filter(s=>s.startsWith('::')).map(s=>s.split(' | ')[2])
  assert.equal(equations.length,21)
  equations.forEach(balance)
  for(const eq of ['Fe₂O₃ + 3CO → 2Fe + 3CO₂','CaO + SiO₂ → CaSiO₃',
    'Al³⁺ + 3e⁻ → Al','2O²⁻ → O₂ + 4e⁻','2Al₂O₃ + 3C → 4Al + 3CO₂'])assert.ok(equations.includes(eq))
})
test('All 25 displacement predictions match the series and balance where applicable',()=>{
  assert.equal(series.map(e=>e[0]).join(' '),'K Na Ca Mg Al C Zn Fe H Cu Ag Au')
  assert.deepEqual(pairs.map(p=>p[1]),['Mg²⁺','Zn²⁺','Fe²⁺','Cu²⁺','Ag⁺'])
  for(let a=0;a<5;a++)for(let b=0;b<5;b++){
    const {equation,reason}=exchange(a,b)
    assert.ok(reason)
    assert.equal(!!equation,a<b)
    if(equation){
      balance(equation)
      assert.ok(equation.startsWith(pairs[a][0]+' + '))
      assert.ok(equation.endsWith(pairs[b][0]))
    }
  }
  assert.equal(exchange(3,4).equation,'Cu + 2Ag⁺ → Cu²⁺ + 2Ag')
})
test('Iron needs oxygen and water, and connected zinc protects a scratch',()=>{
  for(const air of [true,false])for(const water of [true,false]){
    assert.equal(corrosion(air,water,'Bare steel',false).startsWith('Rust develops'),air&&water)
  }
  for(const coat of ['Paint','Zinc'])assert.match(corrosion(true,true,coat,false),/intact/)
  assert.match(corrosion(true,true,'Paint',true),/Rust develops/)
  assert.match(corrosion(true,true,'Zinc',true),/Zinc loses electrons/)
})

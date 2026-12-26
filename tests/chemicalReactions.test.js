import {test} from 'node:test'
import assert from 'node:assert/strict'
import {parseChapter,isChapter} from '../src/bookIndex.js'
import {serveBook} from '../server/book.js'
import {chemicalReactions} from '../server/chemistry/chemicalReactions.js'
import {cubes,interval,runs,exchanges,systems,shift,oxidation,numberOf,agents,salts} from "../src/reactionModels.js"
import {inventory} from './chemicalInventory.js'

const unit=parseChapter(chemicalReactions)
const blocks=unit.sections.flatMap(s=>s.blocks)
test('Chemical Reactions is only served to the correct Chemistry guide',async()=>{
  const entitled={subject:'Chemistry',level:'O-Level',curriculum:'Cambridge',full_access:true}
  const request=async rights=>{
    const client={auth:{getUser:()=>({data:{user:{id:'local'}}})},rpc:()=>({setHeader:()=>({data:[rights]})})}
    const req={method:'POST',headers:{authorization:'Bearer example'},body:{chapter:'Chemical Reactions',level:'A-Level'}}
    const res={setHeader(){},status(code){this.code=code;return this},json({text}){return [this.code,text]}}
    return serveBook(req,res,client,true)
  }
  assert.ok(isChapter({...entitled,topic:'Chemical Reactions'}))
  assert.deepEqual(await request(entitled),[200,chemicalReactions])
  for(const patch of [{level:'A-Level'},{subject:'Physics'},{curriculum:'ZIMSEC'},{full_access:false}]){
    assert.deepEqual(await request({...entitled,...patch}),[403,undefined])
  }
})
test('Lessons cover 6.1 through 6.4 with recaps and independent practice',()=>{
  assert.equal(unit.ref,'6.1–6.4')
  const lessons=unit.sections.slice(1,-1)
  assert.deepEqual(lessons.map(x=>x.ref),['6.1',...Array(4).fill('6.2'),...Array(4).fill('6.3'),...Array(3).fill('6.4')])
  for(const s of lessons){
    assert.ok(s.recap.title && s.recap.text)
    assert.equal(s.blocks.filter(q=>q.startsWith('?')).length,2)
    assert.ok(s.blocks.some(q=>q.startsWith('>')))
    assert.equal(s.blocks.filter(q=>q.startsWith('@chem-rx-')).length,1)
  }
  assert.equal(new Set(blocks.filter(x=>x.startsWith('@'))).size,12)
  assert.equal(blocks.filter(x=>x.startsWith('>')).length,26)
  const questions=blocks.filter(x=>x.startsWith('?')).map(q=>q.split(' › '))
  assert.equal(new Set(questions.map(q=>q[0])).size,25)
  assert.ok(questions.every(q=>q.length===2 && q[1].trim()))
  assert.equal(new Set(unit.flashcards.map(c=>c.front)).size,24)
  assert.ok(unit.flashcards.every(c=>c.back))
  assert.deepEqual(unit.checkpoint_quiz.map(q=>q.options[q.correct]),[
    '1.5 cm³/s','Compression at constant temperature','It loses electrons and acts as the reducing agent.'
  ])
})
test('Reaction, hydrate and half-equations conserve every atom and net charge',()=>{
  const equations=blocks.filter(x=>x.startsWith(':: | ')).map(x=>x.split(' | ')[2])
  assert.equal(equations.length,12)
  for(const {dry,water} of salts)assert.ok(equations.includes(dry+'·'+water+'H₂O(s) ⇌ '+dry+'(s) + '+water+'H₂O(g)'))
  for(const eq of [...equations,...systems.map(x=>x.equation),...agents.map(a=>a[0])]){
    const [lhs,rhs]=eq.replace('·',' + ').split(/ [⇌→] /)
    assert.deepEqual(inventory(lhs),inventory(rhs),eq)
  }
})
test('Dividing the cube changes area but preserves the total marble volume',()=>{
  for(let n=1;n<=6;n++){
    const {side,count,area}=cubes(n)
    assert.ok(Math.abs(side**3*count-216)<1e-9)
    assert.ok(Math.abs(6*side**2*count-area)<1e-9)
  }
})
test('Mean rates match both gas traces, the opening question and the plateau',()=>{
  assert.deepEqual(runs.map((_,j)=>Array.from({length:6},(_,i)=>interval(j,i).rate)),
    [[1.2,.85,.55,.3,.1,0],[2.4,.55,.05,0,0,0]])
  assert.deepEqual(runs.map(r=>r.at(-1)),[60,60])
  assert.equal((runs[0][3]-runs[0][1])/40,.70)
})
test('Opposing particle transfers conserve the total and stay active at equilibrium',()=>{
  for(const [i,[a,b,f,r]] of exchanges.entries()){
    assert.equal(a+b,20)
    assert.ok(a>=f && b>=r)
    const next=exchanges[i+1]??exchanges[i]
    assert.deepEqual([a-f+r,b+f-r],next.slice(0,2))
    assert.equal(f===r,i>=3)
    assert.ok(f>0)
  }
})
test('All 45 equilibrium predictions agree with direction, gas counts and heat transfer',()=>{
  const expected=['RLLR','RLLR','RLLR','NNLR','LRRL']
  assert.equal(systems.length,expected.length)
  systems.forEach((s,i)=>{
    const predictions=Array.from({length:9},(_,j)=>{
      const [index,reason]=shift(s,j)
      assert.ok(reason)
      return 'LNR'[index]
    })
    assert.equal(predictions.join(''),expected[i]+'RLLRN')
  })
})
test('Oxidation numbers and roles include ions, free elements and molecules',()=>{
  assert.deepEqual(oxidation.map(numberOf),[3,6,-3,7,1,0,-1])
  assert.deepEqual(agents.map(a=>a.slice(1,3)),[['Zn','Cu²⁺'],['CO','CuO'],['Sn²⁺','Fe³⁺']])
  assert.deepEqual(salts.map(s=>s.colours),[['Blue','White'],['Pink','Blue']])
})

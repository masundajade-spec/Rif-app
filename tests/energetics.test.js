import {test} from 'node:test'
import assert from 'node:assert/strict'
import {parseChapter,isChapter} from '../src/bookIndex.js'
import {serveBook} from '../server/book.js'
import {energetics} from '../server/chemistry/energetics.js'
import {pathway,sketches,checkSketch,examples,total,markTotals} from '../src/energeticsModels.js'
import {inventory} from './chemicalInventory.js'

const unit=parseChapter(energetics)
const blocks=unit.sections.flatMap(s=>s.blocks)
test('Chemical Energetics is only served to the correct Chemistry guide',async()=>{
  const entitled={subject:'Chemistry',level:'O-Level',curriculum:'Cambridge',full_access:true}
  const request=async rights=>{
    const client={auth:{getUser:()=>({data:{user:{id:'local'}}})},rpc:()=>({setHeader:()=>({data:[rights]})})}
    const req={method:'POST',headers:{authorization:'Bearer example'},body:{chapter:'Chemical Energetics',level:'A-Level'}}
    const res={setHeader(){},status(code){this.code=code;return this},json({text}){return [this.code,text]}}
    return serveBook(req,res,client,true)
  }
  assert.ok(isChapter({...entitled,topic:'Chemical Energetics'}))
  assert.deepEqual(await request(entitled),[200,energetics])
  for(const patch of [{level:'A-Level'},{subject:'Physics'},{curriculum:'ZIMSEC'},{full_access:false}]){
    assert.deepEqual(await request({...entitled,...patch}),[403,undefined])
  }
})
test('All eight lessons in 5.1 have revision links, practice and a model',()=>{
  assert.equal(unit.title,'Chemical Energetics')
  assert.equal(unit.ref,'5.1')
  const lessons=unit.sections.slice(1,-1)
  assert.equal(lessons.length,8)
  for(const {ref,recap,blocks:parts} of lessons){
    assert.equal(ref,'5.1')
    assert.ok(recap.title && recap.text)
    assert.ok(parts.some(p=>p.startsWith('>')))
    assert.equal(parts.filter(p=>p.startsWith('?')).length,2)
    assert.equal(parts.filter(p=>p.startsWith('@chem-en-')).length,1)
  }
  assert.deepEqual(blocks.filter(x=>x.startsWith('@')).map(x=>x.slice(9)),['trace','levels','threshold','profile','draw','bonds','count','totals'])
  assert.equal(blocks.filter(x=>x.startsWith('>')).length,18)
  const questions=blocks.filter(x=>x.startsWith('?')).map(x=>x.split(' › '))
  assert.equal(new Set(questions.map(q=>q[0])).size,17)
  assert.ok(questions.every(q=>q.length===2 && q[1].trim()))
  assert.equal(new Set(unit.flashcards.map(c=>c.front)).size,16)
  assert.ok(unit.flashcards.every(c=>c.back))
  assert.deepEqual(unit.checkpoint_quiz.map(q=>q.options[q.correct]),[
    'The reaction absorbs energy and ΔH is positive.','70 and −40 kJ/mol','−160 kJ/mol'
  ])
})
test('Reversing the pathway swaps the barriers and reverses the sign of ΔH',()=>{
  assert.deepEqual(pathway(100,180,40),{delta:-60,activation:80,reverse:140})
  assert.deepEqual(pathway(40,180,100),{delta:60,activation:140,reverse:80})
  assert.deepEqual(pathway(100,150,100),{delta:0,activation:50,reverse:50})
  const delta=436+193-2*366
  assert.deepEqual(pathway(150,232,150+delta),{delta:-103,activation:82,reverse:185})
  const solution=unit.sections.at(-1).blocks.find(b=>b.startsWith('?'))
  for(const value of ['−103','47 kJ/mol','82 kJ/mol','185 kJ/mol'])assert.ok(solution.includes(value))
})
test('Both drawing tasks accept exactly one set of heights and arrow labels',()=>{
  const answers=sketches.map(task=>{
    const accepted=[]
    for(let peak=140;peak<=200;peak+=10)for(let end=20;end<=120;end+=10)for(const label of [0,1,2]){
      if(checkSketch(task,peak,end,label).startsWith('Correct.'))accepted.push([peak,end,label])
    }
    return accepted
  })
  assert.deepEqual(answers,[[[140,90,1]],[[170,40,1]]])
})
test('Every bond exercise matches its balanced equation and independent energy totals',()=>{
  const equations=blocks.filter(x=>x.startsWith(':: | ')).map(x=>x.split(' | ')[2])
  assert.deepEqual(equations,examples.map(x=>x.equation))
  for(const equation of equations){
    const [left,right]=equation.split(' → ')
    assert.deepEqual(inventory(left),inventory(right))
  }
  const answers=[[679,864,-185],[1370,1852,-482],[2648,3450,-802],[2346,2253,93]]
  assert.equal(examples.length,answers.length)
  examples.forEach((ex,i)=>{
    const [a,b,d]=answers[i]
    assert.deepEqual([total(ex.broken),total(ex.formed)],[a,b])
    assert.deepEqual(markTotals(ex,[String(a),String(b),String(d).replace('-','−')]),Array(3).fill('Correct'))
    assert.match(markTotals(ex,[String(a),String(b),String(-d)])[2],/sign/)
  })
})
test('The calculator distinguishes blank fields, negative magnitudes and missing coefficients',()=>{
  const [a,b,d]=markTotals(examples[0],['-679','432',''])
  assert.match(a,/positive/)
  assert.match(b,/product/)
  assert.match(d,/number/)
  assert.deepEqual(markTotals(examples[3],['2346','2253','+93.0']),Array(3).fill('Correct'))
})

import {test} from 'node:test'
import assert from 'node:assert/strict'
import {stoichiometry} from '../server/chemistry/stoichiometry.js'
import {serveBook} from '../server/book.js'
import {isChapter,parseChapter} from '../src/bookIndex.js'
import {usableCheckpoint} from '../src/checkpoint.js'
import {ammoniaCounts,waterReaction,particleCount,trials,titre,saltConcentration} from '../src/stoichiometryModels.js'

const book=parseChapter(stoichiometry)
const guide={subject:'Chemistry',level:'O-Level',curriculum:'Cambridge'}
const blocks=book.sections.flatMap(s=>s.blocks)

test('Stoichiometry uses its own O Level Chemistry access and topic key',async()=>{
  assert.equal(book.title,'Stoichiometry')
  const read=async(rights)=>{
    const client={auth:{getUser:()=>({data:{user:{id:'student'}}})},rpc:()=>({setHeader:()=>({data:[rights]})})}
    const req={method:'POST',headers:{authorization:'Bearer fixture'},body:{chapter:book.title}}
    const res={setHeader(){},status(code){this.code=code;return this},json({text}){return [this.code,text]}}
    return serveBook(req,res,client,true)
  }
  assert.ok(isChapter({...guide,topic:book.title}))
  const allowed={...guide,full_access:true}
  assert.deepEqual(await read(allowed),[200,stoichiometry])
  for(const patch of [{full_access:false},{level:'A-Level'},{curriculum:'ZIMSEC'},{subject:'Physics'}]){
    assert.deepEqual(await read({...allowed,...patch}),[403,undefined])
  }
})

test('Every Stoichiometry section has a recap, a worked example and solved practice',()=>{
  const teaching=book.sections.slice(1,-1)
  assert.deepEqual(teaching.map(s=>s.ref),[...Array(4).fill('3.1'),'3.2',...Array(7).fill('3.3')])
  for(const s of teaching){
    assert.ok(s.recap.title && s.recap.text && s.name)
    assert.ok(s.blocks.some(x=>x.startsWith('>')))
    assert.equal(s.blocks.filter(x=>x.startsWith('?')).length,2)
  }
  const questions=blocks.filter(x=>x.startsWith('?')).map(x=>x.split(' › '))
  assert.equal(new Set(questions.map(q=>q[0])).size,25)
  assert.ok(questions.every(q=>q.length===2 && q[1].trim()))
  assert.equal(new Set(book.flashcards.map(c=>c.front)).size,16)
  assert.ok(book.flashcards.every(c=>c.back))
  assert.deepEqual(blocks.filter(x=>x.startsWith('@')).map(x=>x.slice(10)),
    ['model','ions','balance','moles','limit','dilute','titre','percent'])
  assert.ok(usableCheckpoint(book.checkpoint_quiz))
  const keys=book.checkpoint_quiz.map(q=>q.options[q.correct])
  assert.deepEqual(keys,['Al₂O₃',(2.4/24*40).toFixed(2)+' g',(25*.2/20).toFixed(3)+' mol/dm³'])
})

// Independent check for the limited notation used in this unit's displayed reactions.
function inventory(side){
  const totals={charge:0}
  for(const term of side.split(' + ')){
    const match=/^(\d*)([A-Za-z₀-₉]+)([⁺⁻]?)(?:\(s\)|\(l\)|\(g\)|\(aq\))?$/.exec(term)
    assert.ok(match,term)
    const count=Number(match[1]||1)
    totals.charge+=count*({ '⁺':1,'⁻':-1,'':0 }[match[3]])
    const atoms=[...match[2].matchAll(/([A-Z][a-z]?)([₀-₉]?)/g)]
    assert.equal(atoms.map(m=>m[0]).join(''),match[2])
    for(const [,element,sub] of atoms){
      const n=sub?'₀₁₂₃₄₅₆₇₈₉'.indexOf(sub):1
      totals[element]=(totals[element]||0)+n*count
    }
  }
  return totals
}
test('Each displayed reaction conserves every element and net charge',()=>{
  const reactions=blocks.filter(x=>x.startsWith(':: | ') && x.includes(' → '))
  assert.equal(reactions.length,10)
  for(const line of reactions){
    const [left,right]=line.split(' | ')[2].split(' → ')
    assert.deepEqual(inventory(left),inventory(right),line)
  }
})
test('Ammonia balance distinguishes simplified, scaled and incorrect coefficients',()=>{
  for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)for(let c=1;c<=6;c++){
    const state=ammoniaCounts([a,b,c])
    assert.equal(state.balanced,3*a===b && 2*a===c)
    assert.equal(state.simplest,a===1 && b===3 && c===2)
  }
})
test('Water model conserves atoms with either reactant in excess and at the exact ratio',()=>{
  for(let h=1;h<=8;h++){
    const {water,spareH,spareO}=waterReaction(h)
    assert.ok(spareH>=0 && spareO>=0 && spareH*spareO===0)
    assert.equal(water+spareH,h)
    assert.equal(water+2*spareO,4)
  }
  assert.equal(particleCount(.5),'3.01 × 10²³')
  assert.equal(particleCount(2),'1.204 × 10²⁴')
  for(let i=1;i<=8;i++)for(const mol of [i/4,3*i/4]){
    const [mantissa,exponent]=particleCount(mol).split(' × ')
    assert.ok(Number(mantissa)>=1 && Number(mantissa)<10)
    assert.ok(Math.abs(Number(mantissa)*(exponent==='10²⁴'?10:1)-6.02*mol)<1e-10)
  }
})
test('Dilution conserves solute and the close titres give the worked concentration',()=>{
  for(let v=100;v<=500;v+=50)assert.ok(Math.abs(saltConcentration(v)*v/1000-.05)<1e-12)
  const readings=trials.map(titre)
  assert.deepEqual(readings,[1245,1290,1255])
  const mean=(readings[0]+readings[2])/200
  assert.equal(mean,12.50)
  assert.equal(.1*mean*2/25,.100)
})

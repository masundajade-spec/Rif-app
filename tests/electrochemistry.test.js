import {test} from 'node:test'
import assert from 'node:assert/strict'
import {parseChapter,isChapter} from '../src/bookIndex.js'
import {usableCheckpoint} from '../src/checkpoint.js'
import {serveBook} from '../server/book.js'
import {chemistry} from '../src/chemistry.js'
import {atomicStructure} from '../server/chemistry/atomicStructure.js'
import {stoichiometry} from '../server/chemistry/stoichiometry.js'
import {electrochemistry} from '../server/chemistry/electrochemistry.js'
import {acids} from '../server/chemistry/acids.js'
import {chemicalReactions} from '../server/chemistry/chemicalReactions.js'
import {energetics} from '../server/chemistry/energetics.js'
import {reactions,transfer,melts,salts,copperModel,cases} from '../src/electrochemistryModels.js'
import {inventory} from './chemicalInventory.js'

const unit=parseChapter(electrochemistry)
const blocks=unit.sections.flatMap(s=>s.blocks)
test('Electrochemistry is only served to the correct Chemistry guide',async()=>{
  const entitled={subject:'Chemistry',level:'O-Level',curriculum:'Cambridge',full_access:true}
  const request=async rights=>{
    const client={auth:{getUser:()=>({data:{user:{id:'local'}}})},rpc:()=>({setHeader:()=>({data:[rights]})})}
    const req={method:'POST',headers:{authorization:'Bearer example'},body:{chapter:'Electrochemistry',level:'A-Level'}}
    const res={setHeader(){},status(code){this.code=code;return this},json({text}){return [this.code,text]}}
    return serveBook(req,res,client,true)
  }
  assert.ok(isChapter({...entitled,topic:'Electrochemistry'}))
  assert.deepEqual(await request(entitled),[200,electrochemistry])
  for(const patch of [{level:'A-Level'},{subject:'Physics'},{curriculum:'ZIMSEC'},{full_access:false}]){
    assert.deepEqual(await request({...entitled,...patch}),[403,undefined])
  }
})
test('Unit 4 recaps link to all lessons and practice includes a worked challenge',()=>{
  assert.equal(unit.title,'Electrochemistry')
  assert.equal(unit.ref,'4.1–4.2')
  const lessons=unit.sections.slice(1,-1)
  assert.deepEqual(lessons.map(s=>s.ref),[...Array(8).fill('4.1'),'4.2','4.2'])
  for(const {recap,blocks:parts} of lessons){
    assert.ok(recap.title && recap.text)
    assert.ok(parts.some(p=>p.startsWith('>')))
    assert.equal(parts.filter(p=>p.startsWith('?')).length,2)
  }
  assert.deepEqual(blocks.filter(x=>x.startsWith('@')).map(x=>x.slice(9)),['path','balance','melt','salt','volumes','copper','plate','predict','fuel'])
  const questions=blocks.filter(x=>x.startsWith('?')).map(x=>x.split(' › '))
  assert.equal(new Set(questions.map(q=>q[0])).size,21)
  assert.ok(questions.every(q=>q.length===2 && q[1].trim()))
  assert.equal(new Set(unit.flashcards.map(c=>c.front)).size,16)
  assert.ok(unit.flashcards.every(c=>c.back))
})
test('Displayed electrode equations conserve both charge and atoms, including free electrons',()=>{
  const lines=blocks.filter(x=>x.startsWith(':: | '))
  assert.equal(lines.length,20)
  for(const line of lines){
    const [left,right]=line.split(' | ')[2].split(' → ')
    assert.deepEqual(inventory(left),inventory(right),line)
  }
})
test('Each balance exercise accepts only the correct number and side of electrons',()=>{
  const expected=[2,2,-2,3,-2,1]
  reactions.forEach((r,i)=>{
    for(const side of ['left','right'])for(let n=1;n<=3;n++){
      const term=(n===1?'':n)+'e⁻'
      const left=r.left+(side==='left'?' + '+term:'')
      const right=r.right+(side==='right'?' + '+term:'')
      const result=transfer(r,side,n)
      assert.equal(result.left,inventory(left).charge)
      assert.equal(result.right,inventory(right).charge)
      assert.equal(result.balanced,expected[i]===(side==='left'?n:-n))
    }
  })
})
test('Copper stays accounted for at every step with graphite or copper electrodes',()=>{
  for(let i=0;i<=8;i++)for(const mode of [0,1]){
    const {anode,cathode,dissolved}=copperModel(mode,i)
    assert.equal(anode+cathode+dissolved,860+510+128)
    assert.equal(cathode,510+8*i)
    assert.equal(mode?dissolved:anode,mode?128:860)
  }
})
test('Predictions distinguish water, concentration and the metal in the electrolyte',()=>{
  const products=rows=>rows.map(row=>row.slice(1,3).join('/'))
  assert.deepEqual(products(melts),['Pb/Br₂','Mg/Cl₂','K/Br₂'])
  assert.deepEqual(products(salts),['Na/Cl₂','H₂/Cl₂','H₂/O₂'])
  assert.deepEqual(products(cases),['Cu/Cl₂','H₂/Br₂','H₂/O₂','H₂/I₂','Cu/O₂','Mg/Cl₂'])
})
test('Chemistry checkpoint keys vary across units while retaining the intended answers',()=>{
  const orders=new Set()
  for(const text of [chemistry,atomicStructure,stoichiometry,electrochemistry,energetics,chemicalReactions,acids]){
    const quiz=parseChapter(text).checkpoint_quiz
    assert.ok(usableCheckpoint(quiz))
    const expected=text.split('\n').filter(s=>s.startsWith('%')).map(s=>s.split(' › ')[1])
    assert.deepEqual(quiz.map(q=>q.options[q.correct]),expected)
    assert.ok(quiz.every(q=>new Set(Object.values(q.options)).size===4))
    orders.add(quiz.map(q=>q.correct).join(''))
  }
  assert.equal(orders.size,7)
})

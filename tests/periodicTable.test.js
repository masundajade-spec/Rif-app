import test from 'node:test'
import assert from 'node:assert/strict'
import {periodicTable} from '../server/chemistry/periodicTable.js'
import {parseChapter,chemistryDrafts,chemistryOrder,bookRows,isChapter} from '../src/bookIndex.js'
import {usableCheckpoint} from '../src/checkpoint.js'
import {openChapter} from '../src/bookClient.js'
import {serveBook} from '../server/book.js'
import {position,ionAtoms,asIon,metals,displacement} from '../src/periodicModels.js'
import {inventory} from './chemicalInventory.js'

const unit=parseChapter(periodicTable)
const blocks=unit.sections.flatMap(s=>s.blocks)
const course={subject:'Chemistry',curriculum:'Cambridge',level:'O-Level'}
test('Unit 8 keeps the existing 5070 topic id and sample boundary',async()=>{
  assert.equal(unit.title,'The Periodic Table')
  assert.deepEqual(chemistryDrafts.slice(0,8),chemistryOrder.slice(0,8))
  assert.equal(isChapter({...course,topic:unit.title}),true)
  const [row]=bookRows([{...course,topic_name:unit.title,id:9001}])
  assert.equal(row.id,9001)
  assert.equal(row.topic_order,8)
  await assert.rejects(openChapter({auth:{getSession:()=>({data:{session:null}})}},{...course,topic:unit.title}),/Sign in/)
  async function read(rights,authorization='Bearer demo'){
    const client={auth:{getUser:()=>({data:{user:{id:'demo'}}})},rpc:()=>({setHeader:()=>({data:[rights]})})}
    const res={setHeader(){},status(code){this.code=code;return this},json(body){return [this.code,body.text]}}
    return serveBook({method:'POST',headers:{authorization},body:{chapter:unit.title}},res,client,true)
  }
  const paid={...course,full_access:true}
  assert.deepEqual(await read(paid),[200,periodicTable])
  assert.deepEqual(await read(paid,''),[401,undefined])
  for(const patch of [{curriculum:'ZIMSEC'},{level:'A-Level'},{subject:'Physics'},{full_access:false}]){
    assert.deepEqual(await read({...paid,...patch}),[403,undefined])
  }
})
test('All five sections link to revision notes, figures, worked examples and practice',()=>{
  const lessons=unit.sections.slice(1,-1)
  assert.equal(unit.ref,'8.1–8.5')
  assert.deepEqual(lessons.map(s=>s.ref),['8.1','8.1','8.1','8.2','8.2','8.3','8.3','8.3','8.4','8.5'])
  for(const lesson of lessons){
    assert.ok(lesson.recap.title && lesson.recap.text)
    for(const key of ['>','?'])assert.equal(lesson.blocks.filter(x=>x.startsWith(key)).length,2)
    assert.equal(lesson.blocks.filter(x=>x.startsWith('@chem-pt-')).length,1)
  }
  const questions=blocks.filter(x=>x.startsWith('?')).map(x=>x.split(' › '))
  assert.equal(new Set(questions.map(x=>x[0])).size,21)
  assert.ok(questions.every(x=>x.length===2 && x[1].trim()))
  assert.equal(new Set(unit.flashcards.map(x=>x.front)).size,20)
  assert.ok(unit.flashcards.every(x=>x.back))
  assert.ok(usableCheckpoint(unit.checkpoint_quiz))
  assert.deepEqual(unit.checkpoint_quiz.map(x=>x.options[x.correct]),['Period 3, Group II','Chlorine and potassium iodide','Iron forms FeCl₂ and FeCl₃.'])
})
test('Main group map handles helium and both period boundaries',()=>{
  const groups=['I','II','III','IV','V','VI','VII','VIII']
  for(let z=1;z<=20;z++){
    const atom=position(z)
    assert.equal(atom.rings.reduce((a,b)=>a+b),z)
    assert.equal(atom.period,z<=2?1:z<=10?2:z<=18?3:4)
    assert.equal(atom.group,z===1?'I':groups[(z+5)%8])
  }
  assert.throws(()=>position(21),RangeError)
  assert.throws(()=>position(0),RangeError)
})
test('The ten model ions conserve protons and have full outer shells',()=>{
  assert.deepEqual(ionAtoms.map(z=>asIon(z).formula),['Na⁺','Mg²⁺','Al³⁺','N³⁻','O²⁻','F⁻','S²⁻','Cl⁻','K⁺','Ca²⁺'])
  for(const z of ionAtoms){
    const {charge,rings}=asIon(z)
    assert.equal(rings.reduce((a,b)=>a+b)+charge,z)
    assert.equal(rings.at(-1),8)
  }
  assert.throws(()=>asIon(18),RangeError)
})
test('Group I has falling melting points and the sodium to potassium density exception',()=>{
  const [li,na,k]=metals
  assert.ok(li.mp>na.mp && na.mp>80 && k.mp<80)
  assert.ok(li.density<k.density && k.density<na.density)
})
test('All nine halogen pairs give only three possible displacements',()=>{
  const expected=[[null,'Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂','Cl₂ + 2I⁻ → 2Cl⁻ + I₂'],[null,null,'Br₂ + 2I⁻ → 2Br⁻ + I₂'],[null,null,null]]
  expected.forEach((row,a)=>row.forEach((eq,b)=>{
    const result=displacement(a,b)
    assert.equal(result.equation??null,eq)
    assert.ok(result.reason)
    if(eq)balance(eq)
  }))
})
function balance(eq){
  const [left,right]=eq.split(' → ')
  assert.deepEqual(inventory(left),inventory(right),eq)
}
test('Every displayed equation conserves atoms and charge, including both half-equations',()=>{
  const formulas=blocks.filter(x=>x.startsWith(':: | ')).map(x=>x.split(' | ')[2])
  assert.equal(formulas.length,8)
  formulas.forEach(balance)
})

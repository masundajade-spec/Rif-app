import {test} from 'node:test'
import assert from 'node:assert/strict'
import {parseChapter,isChapter} from '../src/bookIndex.js'
import {serveBook} from '../server/book.js'
import {acids} from '../server/chemistry/acids.js'
import {colours,indicators,titrate,neutralise,oxideCases,compounds,routes,excess,pairs} from '../src/acidModels.js'
import {inventory} from './chemicalInventory.js'

const unit=parseChapter(acids)
const blocks=unit.sections.flatMap(s=>s.blocks)
test('Acids Bases and Salts is only served to the correct Chemistry guide',async()=>{
  const entitled={subject:'Chemistry',level:'O-Level',curriculum:'Cambridge',full_access:true}
  const request=async rights=>{
    const client={auth:{getUser:()=>({data:{user:{id:'local'}}})},rpc:()=>({setHeader:()=>({data:[rights]})})}
    const req={method:'POST',headers:{authorization:'Bearer example'},body:{chapter:'Acids Bases and Salts',level:'A-Level'}}
    const res={setHeader(){},status(code){this.code=code;return this},json({text}){return [this.code,text]}}
    return serveBook(req,res,client,true)
  }
  assert.ok(isChapter({...entitled,topic:'Acids Bases and Salts'}))
  assert.deepEqual(await request(entitled),[200,acids])
  for(const patch of [{level:'A-Level'},{subject:'Physics'},{curriculum:'ZIMSEC'},{full_access:false}]){
    assert.deepEqual(await request({...entitled,...patch}),[403,undefined])
  }
})
test('Seven Chemistry drafts include all three parts of Unit 7 and linked revision',()=>{
  assert.equal(unit.ref,'7.1–7.3')
  const lessons=unit.sections.slice(1,-1)
  assert.deepEqual(lessons.map(x=>x.ref),[...Array(5).fill('7.1'),'7.2',...Array(6).fill('7.3')])
  for(const s of lessons){
    assert.ok(s.recap.title && s.recap.text)
    assert.equal(s.blocks.filter(q=>q.startsWith('?')).length,2)
    assert.ok(s.blocks.some(q=>q.startsWith('>')))
    assert.equal(s.blocks.filter(q=>q.startsWith('@chem-ab-')).length,1)
  }
  assert.equal(new Set(blocks.filter(x=>x.startsWith('@'))).size,12)
  assert.equal(blocks.filter(x=>x.startsWith('>')).length,26)
  const questions=blocks.filter(x=>x.startsWith('?')).map(q=>q.split(' › '))
  assert.equal(new Set(questions.map(q=>q[0])).size,25)
  assert.ok(questions.every(q=>q.length===2 && q[1].trim()))
  assert.equal(new Set(unit.flashcards.map(c=>c.front)).size,24)
  assert.ok(unit.flashcards.every(c=>c.back))
  assert.deepEqual(unit.checkpoint_quiz.map(q=>q.options[q.correct]),[
    'pH 3','ZnO','Titrate, repeat without indicator and crystallise.'
  ])
})
test('Acid dissociation, ion transfer, neutralisation and salt equations balance',()=>{
  const equations=blocks.filter(x=>x.startsWith(':: | ')).map(x=>x.split(' | ')[2])
  assert.equal(equations.length,22)
  for(const eq of equations){
    const [lhs,rhs]=eq.split(/ [⇌→] /)
    assert.deepEqual(inventory(lhs),inventory(rhs),eq)
  }
  for(const [,solid,ions] of pairs)if(solid)assert.deepEqual(inventory(ions),inventory(solid))
})
test('Indicator colours cover the full slider and distinguish yellow from neutral',()=>{
  for(let p=0;p<=14;p++){
    const shades=indicators(p)
    assert.equal(shades.length,4)
    assert.ok(shades.every(c=>Object.hasOwn(colours,c)))
  }
  assert.deepEqual(indicators(2),['Red','Red','Red','Colourless'])
  assert.deepEqual(indicators(4).slice(2),['Orange','Colourless'])
  assert.deepEqual(indicators(5).slice(2),indicators(7).slice(2))
  assert.deepEqual(indicators(7),['Green','Purple','Yellow','Colourless'])
  assert.deepEqual(indicators(12),['Violet','Blue','Yellow','Blue'])
})
test('A drop can separate equivalence from the methyl orange end-point',()=>{
  let previous=14
  for(let dose=0;dose<=2100;dose+=5){
    const {pH,reading,volume}=titrate(dose)
    assert.ok(pH<previous)
    assert.equal(Math.round((Number(reading)-1.35)*100),dose)
    assert.equal(Number(volume),(dose/100))
    previous=pH
  }
  assert.equal(titrate(0).pH,13)
  assert.deepEqual(titrate(2000),{pH:7,reading:'21.35',volume:'20.00',shade:'Yellow'})
  assert.equal(titrate(2005).shade,'Orange')
  assert.equal(titrate(2005).pH.toFixed(2),'3.90')
  assert.equal(titrate(2010).reading,'21.45')
  assert.equal(titrate(2100).shade,'Red')
})
test('Every neutralisation setting uses one hydrogen and one hydroxide per water molecule',()=>{
  for(let h=1;h<=10;h++)for(let oh=1;oh<=10;oh++){
    const {acid,alkali,water}=neutralise(h,oh)
    assert.equal(acid+water,h)
    assert.equal(alkali+water,oh)
    assert.equal(acid*alkali,0)
    assert.equal(acid-alkali,h-oh)
  }
})
test('The excess solid appears only after all three mmol of acid have reacted',()=>{
  assert.deepEqual(routes.map(x=>[x[0],x[2],x[4]]),[
    ['CuO','No gas','CuSO₄'],['Zn','Hydrogen','ZnSO₄'],['ZnCO₃','Carbon dioxide','ZnSO₄']
  ])
  for(let n=1;n<=5;n++){
    const {acid,salt,solid}=excess(n)
    assert.equal(acid+salt,3)
    assert.equal(salt+solid,n)
    assert.equal(solid>0,n>3)
  }
})
test('Rule exceptions, oxide classes and spectator-only mixture match the lesson',()=>{
  assert.deepEqual(oxideCases.map(c=>c[1]),['Acidic','Acidic','Basic','Basic','Amphoteric','Amphoteric'])
  const matching=type=>compounds.filter(x=>x[2]===type).map(x=>x[0])
  assert.deepEqual(matching('Soluble'),['Na₂CO₃','(NH₄)₂CO₃','AgNO₃','CaCl₂','CuSO₄','KOH'])
  assert.deepEqual(matching('Sparingly soluble'),['CaSO₄','Ca(OH)₂'])
  assert.deepEqual(matching('Insoluble'),['CaCO₃','AgCl','PbCl₂','BaSO₄','PbSO₄','Cu(OH)₂'])
  assert.deepEqual(pairs.map(x=>x[1]),['CaCO₃','AgCl','BaSO₄',''])
})

import {test} from 'node:test'
import assert from 'node:assert/strict'
import {parseChapter,bookRows,chemistryOrder,chemistryOutline,isChapter} from '../src/bookIndex.js'
import {openChapter} from '../src/bookClient.js'
import {usableCheckpoint} from '../src/checkpoint.js'
import {serveBook} from '../server/book.js'
import {atomicStructure} from '../server/chemistry/atomicStructure.js'
import {elements,ionCharge,shells,valence,molecules} from '../src/atomicModels.js'

const course={subject:'Chemistry',curriculum:'Cambridge',level:'O-Level'}
const sample={...course,topic:'States of Matter'}
test('Unit 1 is a self-contained Chemistry sample only for O Level 5070',async()=>{
  const chapter=await openChapter(null,sample)
  assert.equal(chapter.title,sample.topic)
  assert.equal(chapter.ref,'1.1–1.2')
  for(const change of [{level:'A-Level'},{curriculum:'ZIMSEC'},{subject:'Physics'},{topic:'Organic Chemistry'}]){
    assert.equal(await openChapter(null,{...sample,...change}),undefined)
  }
  assert.deepEqual(chemistryOrder.filter(topic=>isChapter({...course,topic})), [sample.topic,'Atomic Structure','Stoichiometry','Electrochemistry','Chemical Energetics','Chemical Reactions','Acids Bases and Salts','The Periodic Table','Metals','Chemistry of the Environment'])
})
test('The 12-unit outline keeps all 11 existing records and uses local progress only for the missing unit',()=>{
  const rows=chemistryOrder.filter(t=>t!=='Chemistry of the Environment').reverse()
    .map((topic_name,i)=>({...course,topic_name,id:700+i,topic_order:i,status:'in_progress'}))
  const ordered=bookRows(rows)
  assert.equal(ordered.length,12)
  const outline=chemistryOutline(ordered)
  assert.equal(outline.length,12)
  assert.equal(outline[9].topic_name,'Chemistry of the Environment')
  assert.equal(outline[9].local,true)
  assert.equal(outline[9].status,undefined)
  assert.deepEqual(outline.filter(r=>!r.planned).map(r=>r.topic_order),[1,2,3,4,5,6,7,8,9,10,11,12])
  for(const row of rows){
    const actual=outline.find(o=>o.topic_name===row.topic_name)
    assert.equal(actual.id,row.id)
    assert.equal(actual.status,row.status)
  }
  const env={...course,id:900,topic_name:chemistryOrder[9]}
  assert.equal(chemistryOutline(bookRows([...rows,env]))[9].id,900)
  const other=rows.map(r=>({...r,curriculum:'ZIMSEC'}))
  assert.deepEqual(bookRows(other),other)
})
test('Chemistry links revision, examples, questions, diagrams and a local checkpoint',async()=>{
  const {sections,flashcards,checkpoint_quiz}=await openChapter(null,sample)
  assert.deepEqual(sections.slice(1,-1).map(s=>s.ref),['1.1','1.1','1.1','1.1','1.2'])
  for(const section of sections.slice(1,-1)){
    assert.ok(section.recap.text && section.recap.title)
    assert.ok(section.blocks.some(l=>l.startsWith('>')))
    assert.ok(section.blocks.some(l=>l.startsWith('?')))
  }
  const blocks=sections.flatMap(s=>s.blocks)
  assert.deepEqual(blocks.filter(l=>l.startsWith('@')),['@chem-states','@chem-curve','@chem-piston','@chem-spread'])
  assert.equal(blocks.filter(l=>l.startsWith('?')).length,10)
  assert.ok(blocks.filter(l=>l.startsWith('?')).every(l=>l.split(' › ')[1]?.trim()))
  assert.equal(flashcards.length,8)
  assert.ok(usableCheckpoint(checkpoint_quiz))
  assert.deepEqual(checkpoint_quiz.map(q=>q.options[q.correct]),['Liquid and gas','More frequent impacts per unit area','X spreads faster on average'])
})

test('Atomic structure stays with signed-in 5070 readers and the correct guide',async()=>{
  const topic='Atomic Structure'
  const lesson={...course,topic}
  await assert.rejects(openChapter({auth:{getSession:()=>({data:{session:null}})}},lesson),/Sign in again/)
  const result=async(rights,preview=false,authorization='Bearer test')=>{
    const response={setHeader(){},status(s){this.code=s;return this},json(body){return [this.code,body.text]}}
    const client={auth:{getUser:()=>({data:{user:{id:'test'}}})},rpc:()=>({setHeader:()=>rights})}
    return serveBook({method:'POST',headers:{authorization},body:{chapter:topic,subject:'Physics'}},response,client,preview)
  }
  const allow={...course,full_access:true}
  assert.deepEqual(await result({data:[allow]}),[200,atomicStructure])
  assert.deepEqual(await result({data:[allow]},true,''),[401,undefined])
  for(const patch of [{curriculum:'ZIMSEC'},{subject:'Physics'},{level:'A-Level'},{level:'IGCSE'},{full_access:false}]){
    assert.deepEqual(await result({data:[{...allow,...patch}]},true),[403,undefined])
  }
  const missing={error:{code:'PGRST202'}}
  assert.deepEqual(await result(missing),[503,undefined])
  assert.deepEqual(await result(missing,true),[200,atomicStructure])
})

test('Chemistry 2.1–2.7 has linked revision, explanations and distinct questions',()=>{
  const chapter=parseChapter(atomicStructure)
  assert.equal(chapter.title,chemistryOrder[1])
  const teaching=chapter.sections.slice(1,-1)
  assert.deepEqual(teaching.map(s=>s.ref),['2.1','2.2','2.2','2.3','2.4','2.5','2.5','2.6','2.7'])
  for(const {name,blocks,recap} of teaching){
    assert.ok(recap.title && recap.text && !blocks.includes(recap.text),name)
    assert.ok(blocks.some(l=>l.startsWith('>')),name)
    assert.ok(blocks.filter(l=>l.startsWith('?')).length>=2,name)
  }
  const lines=chapter.sections.flatMap(s=>s.blocks)
  assert.deepEqual(lines.filter(l=>l.startsWith('@')).map(l=>l.slice(6)),
    ['samples','shells','isotopes','transfer','lattice','molecules','networks','metal'])
  const exercises=lines.filter(l=>l.startsWith('?'))
  assert.equal(new Set(exercises.map(l=>l.split(' › ')[0])).size,19)
  for(const q of exercises)assert.match(q,/^\?.+ › .+$/)
  assert.equal(new Set(chapter.flashcards.map(c=>c.front)).size,12)
  assert.ok(chapter.flashcards.every(c=>c.front && c.back))
  const quiz=chapter.checkpoint_quiz
  assert.ok(usableCheckpoint(quiz))
  assert.deepEqual(quiz.map(q=>q.options[q.correct]),[
    'Mass number '+(16+18)+' and charge 2−',String((60*20+40*22)/100),'Ions and delocalised electrons'])
  for(const q of quiz)assert.equal(new Set(Object.values(q.options)).size,4)
})

test('First 20 atoms and selected ions conserve the electron count',()=>{
  assert.equal(elements.length,20)
  elements.forEach((el,i)=>{
    const z=i+1
    assert.equal(shells(z).reduce((sum,n)=>sum+n,0),z)
    assert.equal(shells(z).length,z<=2?1:z<=10?2:z<=18?3:4)
    if(ionCharge[el])assert.ok(['','2','2,8','2,8,8'].includes(shells(z-ionCharge[el]).join(',')),el)
  })
  assert.deepEqual(shells(20),[2,8,8,2])
  assert.deepEqual(shells(17+1),[2,8,8])
})

test('All 11 dot-and-cross diagrams have the right atoms, pairs and complete shells',()=>{
  const totals={'H₂':2,'Cl₂':14,'H₂O':8,'CH₄':8,'NH₃':8,HCl:8,'CH₃OH':14,'C₂H₄':12,'O₂':12,'CO₂':16,'N₂':10}
  assert.deepEqual(Object.keys(molecules).sort(),Object.keys(totals).sort())
  for(const [formula,{atoms,bonds}] of Object.entries(molecules)){
    const symbols=formula.replace(/([A-Z][a-z]?)([₂₃₄]?)/g,(_,el,count)=>el.repeat(count?'₀₁₂₃₄'.indexOf(count):1)+' ')
    assert.deepEqual(atoms.map(a=>a.symbol).sort(),symbols.match(/[A-Z][a-z]?/g).sort(),formula)
    let electrons=0
    const shared=atoms.map(()=>0)
    for(const [a,b,n] of bonds){
      assert.notEqual(atoms[a].cross,atoms[b].cross,formula)
      shared[a]+=n
      shared[b]+=n
      electrons+=2*n
    }
    atoms.forEach(({symbol,lone},i)=>{
      assert.equal(shared[i]+2*lone.length,valence[symbol],formula)
      assert.equal(2*(shared[i]+lone.length),symbol==='H'?2:8,formula)
      electrons+=2*lone.length
    })
    assert.equal(electrons,totals[formula],formula)
  }
})

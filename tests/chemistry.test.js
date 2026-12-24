import {test} from 'node:test'
import assert from 'node:assert/strict'
import {bookRows,chemistryOrder,chemistryOutline,isChapter} from '../src/bookIndex.js'
import {openChapter} from '../src/bookClient.js'
import {usableCheckpoint} from '../src/checkpoint.js'

const course={subject:'Chemistry',curriculum:'Cambridge',level:'O-Level'}
const sample={...course,topic:'States of Matter'}
test('Unit 1 is a self-contained Chemistry sample only for O Level 5070',async()=>{
  const chapter=await openChapter(null,sample)
  assert.equal(chapter.title,sample.topic)
  assert.equal(chapter.ref,'1.1–1.2')
  for(const change of [{level:'A-Level'},{curriculum:'ZIMSEC'},{subject:'Physics'},{topic:'Atomic Structure'}]){
    assert.equal(await openChapter(null,{...sample,...change}),undefined)
  }
  assert.deepEqual(chemistryOrder.filter(topic=>isChapter({...course,topic})),[sample.topic])
})
test('The 12-unit outline adds no fake progress records to the 11 existing topics',()=>{
  const rows=chemistryOrder.filter(t=>t!=='Chemistry of the Environment').reverse()
    .map((topic_name,i)=>({...course,topic_name,id:700+i,topic_order:i,status:'in_progress'}))
  const ordered=bookRows(rows)
  assert.equal(ordered.length,11)
  const outline=chemistryOutline(ordered)
  assert.equal(outline.length,12)
  assert.deepEqual(outline[9],{topic_name:'Chemistry of the Environment',planned:true})
  assert.deepEqual(outline.filter(r=>!r.planned).map(r=>r.topic_order),[1,2,3,4,5,6,7,8,9,11,12])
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

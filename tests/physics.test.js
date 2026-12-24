import {test} from 'node:test'
import assert from 'node:assert/strict'
import {bookRows,isChapter} from '../src/bookIndex.js'
import {openChapter} from '../src/bookClient.js'
import {usableCheckpoint} from '../src/checkpoint.js'

const lesson={curriculum:'Cambridge',level:'O-Level',subject:'Physics',topic:'General Physics'}
const topics=['General Physics','Thermal Physics','Properties of Waves','Electricity and Magnetism','Atomic Physics','Space Physics']

test('Physics keeps syllabus progress IDs and numbers the existing units from 1',()=>{
  const rows=topics.map((topic_name,i)=>({...lesson,topic_name,id:2043+i,topic_order:99})).reverse()
  const sorted=bookRows(rows).sort((a,b)=>a.topic_order-b.topic_order)
  assert.deepEqual(sorted.map(row=>row.topic_order),[1,2,3,4,5,6])
  assert.deepEqual(sorted.map(row=>row.id),[2043,2044,2045,2046,2047,2048])
  assert.equal(bookRows(rows.slice(0,2)).length,2)
})

test('Only the first Cambridge O-Level Physics unit opens as a textbook',async()=>{
  assert.ok(isChapter(lesson))
  for(const change of [{level:'A-Level'},{curriculum:'ZIMSEC'},{subject:'Chemistry'},...topics.slice(1).map(topic=>({topic}))]){
    assert.equal(await openChapter(null,{...lesson,...change}),undefined)
  }
  const chapter=await openChapter(null,lesson)
  assert.equal(chapter.title,lesson.topic)
  assert.equal(chapter.ref,'1.1–1.8')
})

test('Each teaching section has a recap and practice with working',async()=>{
  const {sections,flashcards}=await openChapter(null,lesson)
  const teaching=sections.slice(1,-1)
  assert.equal(teaching.length,13)
  for(const {recap,blocks} of teaching){
    assert.ok(recap.title && recap.text,recap.title)
    assert.ok(blocks.some(line=>line.startsWith('?')),recap.title)
  }
  assert.equal(new Set(teaching.map(s=>s.recap.text)).size,13)
  assert.equal(new Set(flashcards.map(c=>c.front)).size,13)
  assert.ok(flashcards.every(c=>c.front && c.back))
  const lines=sections.flatMap(s=>s.blocks)
  assert.equal(new Set(lines.filter(l=>l.startsWith('@'))).size,10)
  assert.equal(lines.filter(l=>l.startsWith('>')).length,23)
  const practice=lines.filter(l=>l.startsWith('?'))
  assert.equal(practice.length,22)
  for(const line of practice)assert.match(line,/^\?.+ › .+$/)
})

test('Checkpoint answers match the triangle area, acceleration and efficiency',async()=>{
  const {checkpoint_quiz:quiz}=await openChapter(null,lesson)
  assert.ok(usableCheckpoint(quiz))
  assert.deepEqual(quiz.map(q=>q.options[q.correct]),[8*5/2+' m',15/5+' m/s²',350/500*100+'%'])
  for(const q of quiz)assert.equal(new Set(Object.values(q.options)).size,4)
})

test('The minibus solution separates reaction and braking distances and conserves energy',async()=>{
  const {sections}=await openChapter(null,lesson)
  const solution=sections.at(-1).blocks[0].split(' › ')[1]
  const speed=12, time=4, mass=1500
  const braking=speed*time/2, force=mass*speed/time
  const energy=mass*speed**2/2
  assert.equal(force*braking,energy)
  assert.ok(solution.includes('total is '+(speed*0.75+braking)+' m'))
  assert.ok(solution.includes('−'+force+' N'))
  assert.ok(solution.includes(energy.toLocaleString('en-US').replace(',',' ')+' J'))
})

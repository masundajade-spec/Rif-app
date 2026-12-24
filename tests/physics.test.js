import {serveBook} from '../server/book.js'
import {physicsChapters} from '../server/physics/index.js'
import {parseChapter,course,physicsOrder} from '../src/bookIndex.js'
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

test('Only the first Cambridge O-Level Physics unit is a local free sample',async()=>{
  assert.ok(isChapter(lesson))
  for(const change of [{level:'A-Level'},{curriculum:'ZIMSEC'},{subject:'Chemistry'},{topic:'Unknown'}]){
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

test('The five follow-on units contain their own notes, practice, visual aids and challenges',()=>{
  assert.deepEqual(physicsOrder,topics)
  const lessons=physicsChapters.map(parseChapter)
  assert.deepEqual(lessons.map(c=>c.title),topics.slice(1))
  assert.deepEqual(lessons.map(c=>c.ref),['2.1–2.3','3.1–3.4','4.1–4.6','5.1–5.2','6.1–6.2'])
  const seen=new Set()
  for(const lesson of lessons){
    const teaching=lesson.sections.slice(1,-1)
    assert.ok(teaching.length>=7)
    assert.equal(lesson.flashcards.length,teaching.length)
    assert.ok(lesson.flashcards.every(c=>c.front && c.back))
    assert.ok(lesson.sections.at(-1).blocks.some(l=>l.startsWith('?') && l.includes(' ¶ ')))
    for(const {recap,blocks} of teaching){
      assert.ok(recap.title && recap.text)
      assert.ok(!blocks.includes(recap.text))
      assert.ok(blocks.some(l=>l.startsWith('?')),recap.title)
      assert.equal(seen.has(recap.text),false)
      seen.add(recap.text)
    }
    const lines=lesson.sections.flatMap(s=>s.blocks)
    assert.ok(lines.filter(l=>l.startsWith('@')).length>=3)
    for(const l of lines.filter(l=>l.startsWith('?'))){
      assert.equal(l.split(' › ').length,2)
      assert.match(l,/^\?.+ › .+$/)
    }
  }
})

test('All 15 new checkpoint answers follow the calculation or concept after option rotation',()=>{
  const keys=[
    [180*30/90+' kPa',2*400*5+' J','It carries away water vapour'],
    [(2/5).toFixed(2)+' m',90-30+'°',340*0.2/2+' m'],
    [(18/180).toFixed(2)+' A',6*3/(6+3)+' Ω',12*100/400+' V'],
    [String(37-17),'Alpha',18/Math.log2(240/30)+' hours'],
    ['Uranus',6e11/3e8+' s','A redshift']
  ]
  physicsChapters.map(parseChapter).forEach(({checkpoint_quiz:q},i)=>{
    assert.ok(usableCheckpoint(q))
    assert.deepEqual(q.map(row=>row.options[row.correct]),keys[i])
    for(const row of q)assert.equal(new Set(Object.values(row.options)).size,4)
  })
})

async function answer(chapter,rights,token='Bearer school',preview=false){
  const response={setHeader(){},status(code){this.code=code;return this},json(body){return [this.code,body.text]}}
  const client={auth:{getUser:()=>({data:{user:{id:'test-user'}}})},rpc:()=>({setHeader:()=>rights})}
  return serveBook({method:'POST',headers:{authorization:token},body:{chapter,subject:'ignored'}},response,client,preview)
}
test('A book subscription only opens the corresponding Cambridge O-Level chapters',async()=>{
  const access=row=>({data:[{...row,full_access:true}]})
  for(const [i,title] of topics.slice(1).entries()){
    assert.equal(isChapter({...lesson,topic:title}),true)
    assert.deepEqual(await answer(title,access(lesson)),[200,physicsChapters[i]])
    for(const row of [course,{...lesson,level:'A-Level'},{...lesson,curriculum:'ZIMSEC'},{...lesson,level:'IGCSE'}]){
      assert.deepEqual(await answer(title,access(row)),[403,undefined])
    }
    assert.deepEqual(await answer(title,{data:[{...lesson,full_access:false}]},'Bearer school',true),[403,undefined])
    assert.deepEqual(await answer(title,access(lesson),''),[401,undefined])
    assert.deepEqual(await answer(title,{error:{code:'PGRST202'}}),[503,undefined])
  }
  assert.deepEqual(await answer('Kinematics',access(lesson)),[403,undefined])
  assert.deepEqual(await answer('Unknown',access(lesson)),[404,undefined])
})
test('Protected physics chapters require a session and never fall back to generated notes',async()=>{
  const client={auth:{getSession:()=>({data:{session:null}})}}
  for(const topic of topics.slice(1))await assert.rejects(openChapter(client,{...lesson,topic}),/Sign in again/)
})

test('Physics syllabus references stay separate from section and contents titles',()=>{
  const chapters=physicsChapters.map(parseChapter)
  const teaching=chapters.flatMap(c=>c.sections.slice(1,-1))
  assert.equal(teaching.length,43)
  for(const s of teaching){
    assert.match(s.ref,/^\d+(?:\.\d+)+(?:–\d+(?:\.\d+)+)?$/)
    assert.doesNotMatch(s.name,/^\d+\./)
  }
  assert.equal(chapters[0].sections.find(s=>s.ref==='2.3.1–2.3.2').name,'Conduction and convection')
  assert.equal(chapters[3].sections.find(s=>s.ref==='5.2.4').name,'Splitting and joining nuclei')
})

test('All three nuclear decay equations have a spoken description and their own display line',()=>{
  const lines=parseChapter(physicsChapters[3]).sections.flatMap(s=>s.blocks)
  const reactions=lines.filter(l=>l.startsWith(':: | ')).map(l=>l.split(' | '))
  for(const parts of reactions){
    assert.equal(parts.length,3)
    assert.ok(parts[1].trim().length>0)
  }
  assert.deepEqual(reactions.map(parts=>parts[2]),[
    '²¹⁰₈₄Po → ²⁰⁶₈₂Pb + ⁴₂He',
    '¹⁴₆C → ¹⁴₇N + ⁰₋₁e + ν̅ₑ',
    '⁶⁰₂₈Ni* → ⁶⁰₂₈Ni + γ'
  ])
})

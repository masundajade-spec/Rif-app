import assert from 'node:assert/strict'
import test from 'node:test'
import { markAnswers, numberFrom, papers, readSitting, sittingKey } from '../src/writtenPapers.js'
import { checkpointResult, checkpointKey, usableCheckpoint } from '../src/checkpoint.js'
import { starter } from '../src/sampleLessons.js'
import { findPractice } from '../src/practice.js'

test('both written papers have 20 marked parts, 10 different topics and a marking guide',()=>{
  assert.equal(papers.length,2)
  for (const p of papers) {
    assert.equal(p.duration_minutes,60)
    assert.equal(p.questions.length,10)
    assert.equal(new Set(p.questions.map(q=>q.topic)).size,10)
    for (const q of p.questions) {
      assert.equal(q.parts.length,2)
      assert.ok(q.parts.every(part=>part.method && part.prompt))
    }
    assert.deepEqual(findPractice(papers,{kind:'timed',board:p.curriculum,query:'maths'}),[p])
    assert.equal(findPractice(papers,{kind:'quick',query:''}).length,0)
    assert.equal(findPractice(papers,{level:'A-Level',query:''}).length,0)
    assert.equal(markAnswers(p,{}).filter(Boolean).length,0)
  }
})

test('Cambridge paper answer check from independent calculations',()=>{
  const keys=[5*5-10-3,4,5-2,6/(7-1),1,3,1,4+2,1+8*2-2*4,3-1,Math.sqrt(2**3+1),8/2,5*4/2*4,84-10,3,120+240,1,27-54+27+2,5-3+4,8-8+12]
  assert.deepEqual(markAnswers(papers[0],keys.map(String)),Array(20).fill(true))
})

test('ZIMSEC paper answer check includes signs and equivalent exact fractions',()=>{
  const keys=[4**2+2,7*3-5,'3/2',2*2,Math.hypot(6,8),'23/4',9*9,12,3*3,2*3,10*8,40-80,24*2,120-48,'9/6',9*6/2,'−4',12/6,4,'64/6']
  assert.deepEqual(markAnswers(papers[1],keys.map(String)),Array(20).fill(true))
  assert.equal(markAnswers(papers[1],{19:'10.6667'})[19],false)
  assert.equal(markAnswers(papers[1],{19:'32/3'})[19],true)
})

test('blank, partial, invalid and zero-denominator answers get no accidental credit',()=>{
  for (const v of ['', '   ','-','1/','1/0','0/0','1+2','2e2','1 2','//','13 units']) assert.equal(numberFrom(v),null)
  assert.equal(numberFrom(' −6 / 4 '),-1.5)
  assert.equal(numberFrom('0'),0)
})

test('an expired paper reopens in review, with attempts isolated by learner and paper',()=>{
  const state={stage:'work',index:2,answers:{1:'3'},methods:{},flags:{2:true},deadline:Date.now()-1}
  const key=sittingKey('first',papers[0])
  globalThis.sessionStorage={getItem:k=>k===key ? JSON.stringify(state) : null}
  try {
    assert.equal(readSitting('first',papers[0]).stage,'marked')
    assert.equal(readSitting('first',papers[0]).answers[1],'3')
    assert.equal(readSitting('second',papers[0]),null)
    assert.equal(readSitting('first',papers[1]),null)
    state.deadline=Date.now()+60000
    assert.equal(readSitting('first',papers[0]).stage,'work')
  } finally {delete globalThis.sessionStorage}
})

test('checkpoint outcome rules and storage scope match across Notes and Syllabus',()=>{
  assert.deepEqual([0,1,2,3].map(s=>checkpointResult(s,3).label),['Review','Review','Passed','Mastered'])
  assert.deepEqual([0,1,2,3].map(s=>checkpointResult(s,3).passed),[false,false,true,true])
  const lesson={subject:'Mathematics',curriculum:'ZIMSEC',level:'O-Level',topic:'Number and Number Sense'}
  assert.equal(checkpointKey('test',lesson),checkpointKey('test',{topic:lesson.topic,...lesson}))
  assert.notEqual(checkpointKey('test',lesson),checkpointKey('other',lesson))
  const qs=starter(lesson).checkpoint_quiz
  assert.ok(usableCheckpoint(qs))
  assert.equal(usableCheckpoint(qs.slice(0,1)),false)
  assert.equal(usableCheckpoint([qs[0],qs[1],{...qs[2],correct:'Z'}]),false)
})

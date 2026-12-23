import assert from 'node:assert/strict'
import test from 'node:test'
import { gradePaper, markAnswers, numberFrom, papers, readSitting, sittingKey } from '../src/writtenPapers.js'
import { checkpointResult, checkpointKey, usableCheckpoint } from '../src/checkpoint.js'
import { starter } from '../src/sampleLessons.js'
import { findPractice } from '../src/practice.js'

test('both written papers have 20 marked parts, 10 different topics and a marking guide',()=>{
  assert.equal(papers.length,6)
  for (const p of papers.slice(0,2)) {
    assert.equal(p.duration_minutes,60)
    assert.equal(p.questions.length,10)
    assert.equal(new Set(p.questions.map(q=>q.topic)).size,10)
    for (const q of p.questions) {
      assert.equal(q.parts.length,2)
      assert.ok(q.parts.every(part=>part.method && part.prompt))
    }
    assert.deepEqual(findPractice(papers,{kind:'timed',board:p.curriculum,query:'additional maths'}),[p])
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
  const state={stage:'work',index:2,answers:{1:'3'},steps:{},notes:{},flags:{2:true},deadline:Date.now()-1}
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

test('two papers per course with a key step and separate final answer for every part',()=>{
  assert.equal(new Set(papers.map(x=>x.id)).size,6)
  for (const subject of ['Mathematics','Physics','Additional Mathematics']) {
    for(const board of ['Cambridge','ZIMSEC']){
      const found=findPractice(papers,{board,subject,level:'O-Level',query:''})
      assert.equal(found.length,1)
      const [p]=found
      assert.equal(p.questions.length*6,p.duration_minutes)
      assert.equal(new Set(p.questions.map(q=>q.topic)).size,p.questions.length)
      for(const q of p.questions){
        assert.equal(q.parts.length,2)
        assert.ok(q.parts.every(x=>x.step && x.prompt && x.method))
      }
    }
  }
})

test('intermediate results across the two longer papers earn partial credit without final answers',()=>{
  const keys=[
    [5,-8,5,6,2,-2,-5,4,2,1,8,3,10,84,'-1/2',120,-12,3,-1,1],
    [4,5,3,2,6,'−3/4',18,6,8,2,10,40,24,120,'2/12',18,-12,6,0,32]
  ]
  keys.forEach((key,i)=>{
    const result=gradePaper(papers[i],{steps:key.map(String),answers:{}})
    assert.equal(result.score,20)
    assert.equal(result.review.length,10)
  })
})
test('independent calculations for the four shorter papers',()=>{
  const solutions=[
    [[48/4,36/4,8*2,8-3,10-2,2+2,8*5,26*3,'3/5','3/10'],
      [48-12,36+9,19-16,5*4,8/4,-4/2,40*3,78+80,'6/20','6/10']],
    [[180/9,20*5,11-7,120/4,50*2,50-15,22*7,20-15,4+6+6+9+10,6*8],
      [20*4,100/25,7+19*4,30+1,30/2,35*2,154*20,5*100/20,35/5,48-35]],
    [[10-2,12/2,600*30,2000*3*8,30/6,2*5,4+8,8/2,180-20,Math.log2(160/20)],
      [8/4,4*6,18000/6000,48000/600,5*0.4,2/10,6/12,4/2,80+20,3*3]],
    [[10*5*4,600/1000,22-7,3*4,12*10,600/4,340*0.6,102-34,12/6,12*6],
      [600/200,3*1000,15/5,6*4,120*5,150/2,204/2,136/340,12/3+12/6,72*10]]
  ]
  solutions.forEach(([steps,answers],i)=>{
    const result=gradePaper(papers[i+2],{steps:steps.map(String),answers:answers.map(String)})
    assert.equal(result.score,20)
    assert.deepEqual(result.review,[])
  })
})
test('a wrong step or final answer directs the student to the relevant topic, without scoring scratch notes',()=>{
  const paper=papers[0]
  const steps=paper.questions.flatMap(q=>q.parts.map(p=>String(p.intermediate)))
  const answers=paper.questions.flatMap(q=>q.parts.map(p=>String(p.answer)))
  steps[0]='6'
  answers[3]='1.000000000000000000001'
  const result=gradePaper(paper,{steps,answers,notes:{0:'5',1:'1'}})
  assert.equal(result.score,38)
  assert.deepEqual(result.review.map(q=>q.topic),['Functions','Indices and Surds'])
})

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { calculate } from '../src/calculate.js'
import { prepareQuestions, reviewPlan } from '../src/studyReview.js'
import { papers, sittingPaper, gradePaper } from '../src/writtenPapers.js'
import { illustratedLessons } from '../src/illustratedLessons.js'
import { starter, sampleDeck } from '../src/sampleLessons.js'
import { catalogue } from '../src/libraryShelf.js'

test('visible guide chapters keep existing progress on a repeated row and separate boards',()=>{
  const topic={subject:'Additional Mathematics',curriculum:'Cambridge',level:'O-Level',topic_name:'Functions'}
  const topics=[{...topic,id:8},{...topic,id:9},{...topic,id:12,curriculum:'ZIMSEC'}]
  const {guides}=catalogue(topics,[{topic_id:9,status:'done'}])
  assert.equal(guides.length,2)
  assert.equal(guides[0].topics.length,1)
  assert.equal(guides[0].activity.done,1)
  assert.equal(guides[0].topics[0].id,9)
  assert.equal(guides[1].topics[0].id,12)
})
test('all illustrated samples contain notes, three cards and three gradeable questions',()=>{
  assert.equal(illustratedLessons.length,4)
  for (const course of illustratedLessons){
    const {notes,checkpoint_quiz:quiz}=starter({...course,level:'O-Level'})
    assert.ok(notes.length>500)
    assert.equal(quiz.length,3)
    assert.equal(sampleDeck(course.curriculum,'O-Level',course.subject).length,3)
    for(const q of quiz){
      assert.equal(new Set(Object.values(q.options)).size,4)
      assert.ok(q.options[q.correct])
    }
    assert.equal(starter({...course,level:'A-Level'}),undefined)
  }
})
test('calculator respects precedence, parentheses, powers and angle units',()=>{
  assert.equal(calculate('3+4×5'),23)
  assert.equal(calculate('√(81)÷(2+1)'),3)
  assert.equal(calculate('−2^2'),-4)
  assert.equal(calculate('2^3^2'),512)
  assert.equal(calculate('sin(30)'),0.5)
  assert.equal(calculate('sin(π÷2)',false),1)
  assert.equal(calculate('10^−3'),0.001)
  assert.equal(calculate('log(100)+ln(1)'),2)
  assert.equal(calculate('2.5e-3×1000'),2.5)
})
test('invalid expressions are rejected',()=>{
  for(const raw of ['2+','1÷0','tan(90)','√(−1)','(2×3','2π','4..1','Infinity','0/0','1;2','2^9999','sin()','x'])assert.equal(calculate(raw),null,raw)
})
test('six written practices vary two problems on each retake and stay stable across a resume',()=>{
  for(const base of papers){
    assert.equal(!!base.calculator,base.subject!=='Additional Mathematics')
    let last=base
    for(let v=1;v<=9;v++){
      const trial=sittingPaper(base,v)
      assert.deepEqual(trial,sittingPaper(base,v))
      assert.deepEqual(trial.questions.map(q=>q.topic),base.questions.map(q=>q.topic))
      assert.equal(trial.questions.filter((q,i)=>q.stem!==last.questions[i].stem).length,2)
      const n=2+(v-1)%8
      const keys=base.subject==='Mathematics' ? [[15*n,12*n,3*n,n*2],[n*(n+1),10*n*(n+1),4*n+2,2*n*n+42*n+20]]
        :base.subject==='Physics' ? [[12,2,n+6,6*n+36],[12*n,720*n*(n+3),60*(n+3),60*n*(n+3)]]
        : [[3*n+1,(3*n+1)**2,n*n+1,n],[-2*n,n,n*n,3]]
      const questions=trial.questions.filter((q,i)=>q!==base.questions[i])
      const [a,b]=keys
      assert.equal(gradePaper({questions},{steps:[a[0],a[2],b[0],b[2]].map(String),
        answers:[a[1],a[3],b[1],b[3]].map(String)}).score,8)
      last=trial
    }
  }
})
test('Heritage preview replaces the five repeated questions only in the affected set',()=>{
  const course={subject:'Heritage Studies',curriculum:'ZIMSEC',level:'O-Level'}
  const text=['What are the Great Zimbabwe ruins?','What is intangible heritage?','Which UNESCO site is in Zimbabwe?','What is oral tradition?','What is the Shona word for spirit medium?']
  const rows=text.concat(text).map((question,i)=>({id:i+72,question,correct_answer:'A'}))
  const revised=prepareQuestions(course,rows)
  assert.equal(new Set(revised.map(q=>q.question)).size,10)
  assert.equal(reviewPlan(course,revised,{}).unmatched,0)
  assert.deepEqual(prepareQuestions(course,revised),revised)
  assert.equal(prepareQuestions({...course,level:'A-Level'},rows),rows)
  assert.deepEqual(prepareQuestions(course,rows.slice(5)),rows.slice(5))
})

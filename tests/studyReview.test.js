import test from 'node:test'
import assert from 'node:assert/strict'
import { quickSets, quickQuestions, grade } from '../src/practice.js'
import { prepareQuestions, reviewLesson, reviewPlan } from '../src/studyReview.js'
import { questionTopics } from '../src/questionTopics.js'

const course={curriculum:'ZIMSEC',level:'O-Level',subject:'Mathematics'}
const questions=[1,2,3,4].map(id=>({id,correct_answer:'A'}))

test('topics with wrong answers lead, skipped items stay distinct and correct topics get credit',()=>{
  const {focus,strengths,retry}=reviewPlan(course,questions,{1:'B',2:'C',4:'A'})
  assert.deepEqual(focus,[
    {topic:'Linear Equations and Inequalities',right:0,missed:2,skipped:0},
    {topic:'Number and Number Sense',right:0,missed:0,skipped:1},
  ])
  assert.equal(strengths[0].topic,'Quadratic Equations')
  assert.equal(retry.length,3)
  const perfect=reviewPlan(course,questions,{1:'A',2:'A',3:'A',4:'A'})
  assert.equal(perfect.retry.length,0)
  assert.equal(perfect.strengths.length,3)
})

test('unmapped questions have a course fallback and never cross board or level',()=>{
  for (const t of [{...course,level:'A-Level'},{...course,curriculum:'Cambridge'}]) {
    const plan=reviewPlan(t,questions,{})
    assert.equal(plan.unmatched,4)
    assert.equal(plan.focus.length,0)
    assert.ok(plan.details.every(x=>!x.steps))
    assert.equal(reviewLesson(t).step,'topics')
  }
})

test('all 69 quick sets map by the actual answer after question and choice shuffling',()=>{
  for(const set of quickSets){
    const rows=quickQuestions(set)
    const plan=reviewPlan(set,rows,{})
    assert.equal(plan.unmatched,0,set.subject)
    assert.equal(plan.retry.length,4)
    for (const {topic} of plan.details) {
      const lesson=reviewLesson(set,topic)
      assert.equal(lesson.filter,set.curriculum)
      assert.equal(lesson.subject,set.subject)
      assert.equal(lesson.level,set.level)
      assert.equal(lesson.step,'notes')
    }
  }
})

test('each mapped timed question has a single course and topic',()=>{
  const ids=Object.values(questionTopics).flatMap(group=>Object.values(group).flatMap(topics=>Object.values(topics).flat())).filter(Number.isInteger)
  assert.equal(ids.length,446)
  assert.equal(new Set(ids).size,ids.length)
})

test('arithmetic series uses the correct answer after option reordering and leaves source data alone',()=>{
  const q={id:95,question:'What is the sum of an arithmetic series with first term 2, common difference 3, and 5 terms?',option_a:'35',option_b:'25',option_c:'30',option_d:'40',correct_answer:'A'}
  const t={...course,level:'A-Level'}
  const rows=prepareQuestions(t,[q])
  assert.equal(grade(rows,{95:'D'}),1)
  assert.equal(grade(rows,{95:'A'}),0)
  assert.equal(q.correct_answer,'A')
  assert.equal(prepareQuestions(t,[{...q,question:'New edition'}])[0].correct_answer,'A')
})

test('Cambridge integration by parts has a valid product rule identity',()=>{
  const t={...course,curriculum:'Cambridge',level:'A-Level'}
  const [q]=prepareQuestions(t,[{id:449,question:'What is the formula for integration by parts?'}])
  assert.equal(q.option_a,'∫u dv = uv − ∫v du')
  assert.equal(q.correct_answer,'A')
  assert.equal(reviewPlan(t,[q],{}).focus[0].topic,'Pure Mathematics - Integration')
})

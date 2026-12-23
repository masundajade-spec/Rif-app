import test from 'node:test'
import assert from 'node:assert/strict'
import {compareMonthly as compare, priceFor, splitLesson, earningsSummary, weekly} from '../src/subscriptions.js'
import {starter} from '../src/sampleLessons.js'
test('empty selection has no charge',()=>assert.equal(compare({},true),null))
test('prices follow content depth, with bounded board adjustments',()=>{
  assert.equal(priceFor({curriculum:'ZIMSEC'},'full').cents,399)
  assert.equal(priceFor({curriculum:'Cambridge'},'foundation').cents,249)
  assert.equal(priceFor({curriculum:'Cambridge'},'full').cents,399)
  assert.throws(()=>priceFor({curriculum:'ZIMSEC'}))
})
test('three foundation books cost two cents less than a pass',()=>{
  assert.equal(compare({'ZIMSEC-foundation':3}).total,597)
  assert.equal(compare({'ZIMSEC-foundation':4}).total,599)
  assert.equal(compare({'ZIMSEC-advanced':2}).saving,99)
})
test('only apply the combined plan when it saves money',()=>{
  assert.equal(compare({'ZIMSEC-foundation':1,'Cambridge-foundation':1}).total,448)
  assert.equal(compare({'ZIMSEC-full':1,'Cambridge-full':1},true).total,898)
})
test('weekly remains separate, reject invalid selections',()=>{
  assert.equal(weekly.cents,75)
  assert.throws(()=>compare({xx:1}))
  assert.throws(()=>compare({'Cambridge-standard':-1}))
})
test('earnings reconcile recorded amounts, reversals, repeat students and rounding',()=>{
  assert.deepEqual(splitLesson(199),{commission:30,payout:169})
  const row={amount:'100.00',teacher_payout:85,rif_commission:'15.00',student_id:'1'}
  assert.deepEqual(earningsSummary([row,{...row,rif_commission:null},{...row,reversed_at:'today'},
    {...row,amount:'30.00'}]),{students:1,commission:3000,payout:17000,unreconciled:1})
})
test('starter chapters have a complete practice set with no external requests',()=>{
  for(const [subject,topic] of [['Mathematics','Number and Number Sense'],['French','Greetings and Introductions']]){
    const input={subject,topic,curriculum:'ZIMSEC',level:'O-Level'}
    const sample=starter(input)
    assert.ok(sample.notes.length>400)
    assert.equal(sample.flashcards.length,3)
    assert.equal(sample.checkpoint_quiz.length,3)
    for(const question of sample.checkpoint_quiz) assert.ok(question.options[question.correct])
    assert.equal(starter({...input,level:'A-Level'}),undefined)
  }
})

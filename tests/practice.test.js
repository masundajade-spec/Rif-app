import test from 'node:test'
import assert from 'node:assert/strict'
import {findPractice, quickSets, practiceList, quickQuestions, validQuestions, letters, grade} from '../src/practice.js'
import {filterGuides} from '../src/libraryShelf.js'

test('revision sets have distinct board, level and subject identifiers', () => {
  assert.equal(quickSets.length,69)
  assert.equal(new Set(quickSets.map(t=>t.id)).size,69)
  assert.equal(new Set(quickSets.flatMap(set => Object.values(set.items))).size,240)
})

test('all quick questions remain correctly keyed after shuffling', () => {
  for (const set of quickSets) {
    const rows = quickQuestions(set)
    assert.ok(validQuestions(rows))
    assert.equal(new Set(rows.map(q=>q.question)).size,4)
    assert.equal(new Set(rows.map(q=>q.id)).size,4)
    for(const q of rows) {
      const options = letters.map(l => q['option_'+l.toLowerCase()])
      assert.equal(new Set(options).size,4)
      assert.equal(set.items[options[letters.indexOf(q.correct_answer)]], q.question)
    }
    assert.equal(grade(rows,{}),0)
    assert.equal(grade(rows,Object.fromEntries(rows.map(q=>[q.id,q.correct_answer]))),4)
  }
})

test('empty, uncounted and untimed database entries cannot start a timed test', () => {
  const item = {id:1,subject:'Maths',curriculum:'ZIMSEC',level:'O-Level',title:'Paper',duration_minutes:30,questions:[{count:3}]}
  const list = practiceList([item,{...item,questions:[]},{...item,questions:[{count:0}]},{...item,duration_minutes:0}])
  assert.deepEqual(findPractice(list,{kind:'timed',query:''}).map(x=>x.id),[1])
})

test('guide links target an exact course and maths search spans the shelf and tests', () => {
  const query = 'maths'
  const list = findPractice(quickSets,{board:'Cambridge',level:'O-Level',query})
  assert.deepEqual(list.map(t=>t.subject),['Additional Mathematics'])
  assert.equal(filterGuides([{subject:'Additional Mathematics',topics:[]}],{query}).length,1)
  assert.equal(findPractice(quickSets,{board:'Cambridge',level:'A-Level',subject:'French',query:''}).length,1)
  assert.equal(findPractice(quickSets,{board:'Cambridge',level:'A-Level',subject:'French',query:'',kind:'timed'}).length,0)
})

test('incomplete answer options and invalid answer keys fail before a student begins', () => {
  const [q] = quickQuestions(quickSets[0])
  for (const rows of [[],null,[{...q,correct_answer:'Z'}],[{...q,option_b:' '}]]) assert.ok(!validQuestions(rows))
})

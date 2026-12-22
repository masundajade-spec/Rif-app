import test from 'node:test';
import assert from 'node:assert/strict';
import { studySummary, allRows, nextAward, practiceChoice } from '../src/homeStudy.js';

const maths = { subject: 'Mathematics', curriculum: 'ZIMSEC', level: 'O-Level' };
const other = { ...maths, curriculum: 'Cambridge' };
const topics = [
  { ...maths, id: 1, topic_name: 'Fractions', topic_order: 1 },
  { ...maths, id: 3, topic_name: 'Graphs', topic_order: 3 },
  { ...maths, id: 2, topic_name: 'Equations', topic_order: 2 },
  { ...other, id: 4, topic_name: 'Geometry', topic_order: 1 },
  { ...other, id: 5, topic_name: 'Calculus', topic_order: 2, level: 'A-Level' },
];

test('coverage is limited to started subjects, with boards and levels kept separate', () => {
  const summary = studySummary([
    { topic_id: 1, status: 'done' }, { topic_id: 4, status: 'in_progress' },
    { topic_id: 5, status: 'not_started' }, { topic_id: 12, status: 'done' },
  ], topics);
  assert.equal(summary.done, 1);
  assert.equal(summary.total, 4);
  assert.equal(summary.subjects.length, 2);
  assert.equal(summary.next.topic, 'Geometry');
  assert.equal(summary.next.filter, 'Cambridge');
});

test('new and finished learners have no fabricated next lesson', () => {
  assert.equal(studySummary([], topics).next, undefined);
  assert.equal(studySummary([{ topic_id: 4, status: 'done' }], topics).next, undefined);
  assert.equal(studySummary([{ topic_id: 1, status: 'done' }], topics).next.topic, 'Equations');
});

test('latest unfinished work takes priority over earlier unfinished topics', () => {
  const entries = [{ topic_id: 4, status: 'in_progress', updated_at: '2026-12-18' },
    { topic_id: 3, status: 'in_progress', updated_at: '2026-12-19' }];
  assert.equal(studySummary(entries, topics).next.topic, 'Graphs');
});

test('practice choice matches the course and prioritises an unattempted populated test', () => {
  const test = { ...maths, id: 1, questions: [{ count: 4 }], duration_minutes: 15, title: 'Practice 1' };
  const empty = { ...test, id: 2, questions: [{ count: 0 }] };
  const invalid = { ...test, id: 3, duration_minutes: 0 };
  const different = { ...test, ...other, id: 4 };
  const saved = { subject: maths.subject, filter: maths.curriculum, level: maths.level };
  assert.equal(practiceChoice([empty, invalid, different], saved, [], []), undefined);
  assert.equal(practiceChoice([empty, different, test, { ...test, id: 5 }], saved, [other], [{ test_id: 1 }]).id, 5);
});

test('badge hints use supported, still-reachable goals', () => {
  const badges = [
    { condition_type: 'messages_sent', condition_value: 7 },
    { condition_type: 'tests_taken', condition_value: 1 },
    { condition_type: 'topics_done', condition_value: 10 },
    { condition_type: 'tests_taken', condition_value: 5 },
  ];
  assert.equal(nextAward(badges, { tests_taken: 1, topics_done: 6 }).label, '6 of 10 topics');
  assert.equal(nextAward(badges, {}), undefined);
});

test('paged rows include topics beyond the first thousand and reject partial data', async () => {
  const rows = Array.from({ length: 1153 }, (_, n) => n);
  const source = () => ({ range: (first,last) => ({ data: rows.slice(first,last+1), count: rows.length }) });
  assert.deepEqual(await allRows(source), rows);
  assert.equal(await allRows(() => ({ range: () => ({data: [], count: 1}) })), null);
});

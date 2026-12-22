import test from 'node:test';
import assert from 'node:assert/strict';
import { catalogue, filterGuides, lessonFor } from '../src/libraryShelf.js';

const topics = [
  {id:1, curriculum:'Cambridge',level:'A-Level',subject:'Mathematics',topic_name:'Integration',topic_order:2},
  {id:2, curriculum:'Cambridge',level:'A-Level',subject:'Mathematics',topic_name:'Functions',topic_order:1},
  {id:3, curriculum:'ZIMSEC',level:'A-Level',subject:'Mathematics',topic_name:'Integration',topic_order:1},
  {id:4, curriculum:'Cambridge',level:'O-Level',subject:'Mathematics',topic_name:'Angles',topic_order:1},
];
const saved = {filter:'Cambridge',level:'A-Level',subject:'Mathematics',topic:'Integration',y:178,step:'notes'};
const progress = [{topic_id:2,status:'done'}];

test('A-Level filters and topic search keep the exam boards separate', () => {
  const {guides} = catalogue(topics,progress,saved);
  assert.equal(guides.length,3);
  const matches = filterGuides(guides,{query:'  inteG ',board:'Cambridge',level:'A-Level'});
  assert.equal(matches.length,1);
  assert.deepEqual(matches[0].topics.map(t=>t.id),[2,1]);
  assert.deepEqual(filterGuides(guides,{query:'',mine:true}),matches);
  assert.equal(filterGuides(guides,{query:'angles',level:'A-Level'}).length,0);
});
test('returning to a matching syllabus topic restores the last position only there', () => {
  const {guides,resume,next} = catalogue(topics,progress,saved);
  assert.equal(resume,saved);
  assert.equal(next.topic,'Integration');
  assert.equal(lessonFor(guides.find(g=>g.activity),'Integration',resume).y,178);
  assert.equal(lessonFor(guides.find(g=>g.curriculum==='ZIMSEC'),'Integration',resume).y,0);
  assert.equal(lessonFor(guides.find(g=>g.activity),'Functions',resume).y,0);
});
test('new students see no invented activity or stale recommendations', () => {
  const {resume,next,guides} = catalogue(topics,[],{...saved,topic:'Missing'});
  assert.equal(resume,null);
  assert.equal(next,undefined);
  assert.equal(filterGuides(guides,{query:'',mine:true}).length,0);
  assert.equal(filterGuides(guides,{query:'math'}).length,3);
});

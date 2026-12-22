import test from 'node:test';
import assert from 'node:assert/strict';
import {
  rememberScreen, lastScreen, saveNotePosition, notePosition, clearPosition,
  saveSetting, readSetting,
} from '../src/readingState.js';

const lesson = {
  filter: 'ZIMSEC', level: 'O-Level', subject: 'Additional Mathematics',
  topic: 'Integration', step: 'notes', y: 513,
};

function setup(t) {
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  const data = new Map();
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: {
      getItem: key => data.get(key) ?? null,
      setItem: (key, value) => data.set(key, value),
      removeItem: key => data.delete(key),
    },
  });
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, 'localStorage', previous);
    else delete globalThis.localStorage;
  });
  return data;
}

test('screens and reading positions stay separate on a shared phone', t => {
  setup(t);
  rememberScreen('one', 'Notes');
  saveNotePosition('one', lesson);
  rememberScreen('two', 'Analytics');
  assert.equal(lastScreen('one'), 'Notes');
  assert.deepEqual(notePosition('one'), lesson);
  assert.equal(notePosition('two'), null);
  saveSetting('rif:theme', 'light');
  clearPosition('one');
  assert.equal(lastScreen('one'), 'Dashboard');
  assert.equal(notePosition('one'), null);
  assert.equal(lastScreen('two'), 'Analytics');
  assert.equal(readSetting('rif:theme'), 'light');
});

test('only regular student sections can be resumed', t => {
  const data = setup(t);
  for (const screen of ['Admin', 'Teacher', 'Parent', 'Login', 'unknown']) {
    rememberScreen('one', screen);
    assert.equal(lastScreen('one'), 'Dashboard');
    data.set('rif:v1:one:screen', JSON.stringify(screen));
    assert.equal(lastScreen('one'), 'Dashboard');
  }
});

test('invalid saved data never opens a blank lesson', t => {
  const data = setup(t);
  data.set('rif:v1:one:note', '{');
  assert.equal(notePosition('one'), null);
  for (const invalid of [{ level: null }, { filter: 'Other' }, { subject: '' }, { topic: null }, { step: 'missing' }]) {
    saveNotePosition('one', { ...lesson, ...invalid });
    assert.equal(notePosition('one'), null);
  }
  saveNotePosition('one', { ...lesson, y: -20 });
  assert.equal(notePosition('one').y, 0);
});

test('blocked device storage still allows navigation and logout', t => {
  setup(t);
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true, get() { throw new Error('Storage disabled'); },
  });
  rememberScreen('one', 'Notes');
  saveNotePosition('one', lesson);
  assert.equal(lastScreen('one'), 'Dashboard');
  assert.equal(notePosition('one'), null);
  clearPosition('one');
});

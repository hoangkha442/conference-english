import test from 'node:test';
import assert from 'node:assert/strict';

const storage = new Map();
globalThis.localStorage = { getItem: (key) => storage.get(key) || null, setItem: (key, value) => storage.set(key, value) };
globalThis.window = { addEventListener() {}, dispatchEvent() {} };
const { BANK, activityStreak, contentFor, createCollectionSession, createSession, dueItems, localDay, nextLesson, rateItem, toggleSaved } = await import('../src/learning.js');
const { getState, setState } = await import('../src/store.js');
const { TOTAL, doneCount, totalOf } = await import('../src/lib.js');
const reset = () => setState(() => ({}));

test('all 119 days have usable bilingual practice without calendar gating', () => {
  assert.equal(TOTAL, 119);
  for (let i = 0; i < TOTAL; i++) {
    const lesson = contentFor(i);
    assert.ok(lesson.sentences.length > 0, `Day ${i}`);
    for (const entry of [...lesson.words, ...lesson.sentences]) {
      assert.ok(entry.en.length && entry.vi.length, `Bilingual content day ${i}`);
      assert.ok(BANK.some((item) => item.id === entry.id), `Review bank contains ${entry.id}`);
    }
  }
});
test('existing local progress survives schema upgrades', () => {
  setState(() => ({ done: { 0: true }, scores: { 1: { a: 2, b: 3, c: 4, d: 3 } }, blocks: { 0: ['anki', 'speak'] } }));
  const state = getState();
  assert.equal(state.done[0], true);
  assert.equal(totalOf(state.scores[1]), 12);
  assert.deepEqual(state.blocks[0], ['anki', 'speak']);
  assert.deepEqual(state.memory, {});
  assert.equal(state.preferences.minutes, 20);
  assert.equal(nextLesson(state), 1);
});
test('lesson recommendation follows completed work, including missed days', () => {
  reset();
  setState((s) => { s.done[1] = true; s.done[2] = true; });
  assert.equal(nextLesson(getState()), 0);
  setState((s) => { s.done[0] = true; });
  assert.equal(nextLesson(getState()), 3);
});
test('session duration controls workload and starts with reviews when due', () => {
  reset();
  setState((s) => { s.preferences.minutes = 10; });
  const short = createSession(0, 'daily', getState());
  assert.equal(short.steps.filter((item) => item.stage === 'vocab').length, 5);
  assert.equal(short.steps.filter((item) => item.stage === 'listen').length, 3);
  assert.equal(short.steps.filter((item) => item.stage === 'recall').length, 3);
  setState((s) => { s.preferences.minutes = 20; });
  assert.ok(createSession(0, 'daily', getState()).steps.length > short.steps.length);
  const item = BANK[0];
  setState((s) => { s.memory[item.id] = { due: localDay(), level: 0, count: 1 }; });
  assert.equal(createSession(0, 'daily', getState()).steps[0].stage, 'review');
});
test('rating schedules reviews in local calendar days and resets difficult items', () => {
  reset(); const item = BANK[0];
  rateItem(item, 'easy');
  let memory = getState().memory[item.id];
  const inThreeDays = new Date(); inThreeDays.setDate(inThreeDays.getDate() + 3);
  assert.equal(memory.due, localDay(inThreeDays));
  assert.equal(memory.level, 2);
  rateItem(item, 'again'); memory = getState().memory[item.id];
  const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1);
  assert.equal(memory.due, localDay(tomorrow));
  assert.equal(memory.level, 0);
  assert.equal(memory.count, 2);
  assert.equal(getState().activity[localDay()].count, 2);
  assert.equal(dueItems(getState()).length, 0);
});
test('review selection varies as content is practised, preserving new lesson order', () => {
  reset();
  const first = createSession(5, 'listen', getState());
  for (const item of first.steps) rateItem(item, 'easy');
  const next = createSession(5, 'listen', getState());
  assert.notEqual(first.steps[0].id, next.steps[0].id);
  assert.equal(createSession(0, 'listen', getState()).steps[0].id, contentFor(0).sentences[0].id);
});
test('only due items enter review and the oldest due date comes first', () => {
  reset(); const [first, second, third] = BANK;
  setState((s) => { s.memory[first.id] = { due: '2000-01-02' }; s.memory[second.id] = { due: '2000-01-01' }; s.memory[third.id] = { due: '2099-01-01' }; });
  assert.deepEqual(dueItems(getState()).map((item) => item.id), [second.id, first.id]);
});
test('bookmarks toggle, survive persistence, and form their own practice session', () => {
  reset(); const item = BANK[0]; toggleSaved(item.id);
  assert.ok(getState().saved.includes(item.id));
  assert.equal(createSession(0, 'saved', getState()).steps[0].id, item.id);
  assert.ok(JSON.parse(storage.get('conf-en-v1')).saved.includes(item.id));
  toggleSaved(item.id);
  assert.equal(createSession(0, 'saved', getState()).steps.length, 0);
});
test('real activity streak tolerates today not yet studied', () => {
  reset(); const yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 1);
  const before = new Date(); before.setDate(before.getDate() - 2);
  setState((s) => { s.activity[localDay(yesterday)] = { count: 1 }; s.activity[localDay(before)] = { count: 1 }; });
  assert.equal(activityStreak(getState()), 2);
  setState((s) => { s.activity[localDay()] = { count: 2 }; });
  assert.equal(activityStreak(getState()), 3);
});
test('invalid score values and out-of-range day counts do not produce misleading progress', () => {
  assert.equal(totalOf({ a: 0, b: 4, c: 3, d: 2 }), null);
  assert.equal(totalOf({ a: 'bad', b: 4, c: 3, d: 2 }), null);
  assert.equal(totalOf({ a: '', b: 4, c: 3, d: 2 }), null);
  assert.equal(doneCount({ done: { 0: true, 118: true, 119: true, '-1': true, broken: true } }), 2);
});
test('malformed saved sessions and preferences fall back safely', () => {
  setState(() => ({ session: { key: '0-daily', steps: [null], index: -2 }, preferences: { minutes: -10, rate: 100 }, done: [], scores: 'invalid' }));
  assert.equal(getState().session, null);
  assert.deepEqual(getState().preferences, { minutes: 20, rate: 0.9, sidebarCollapsed: false, sidebarWidth: 238 });
  assert.deepEqual(getState().done, {});
  assert.deepEqual(getState().scores, {});
});
test('collection practice uses only the chosen results and never grows beyond ten items', () => {
  reset();
  const items = BANK.filter((item) => item.kind === 'v').slice(25, 42);
  const session = createCollectionSession(items, getState(), 'Selected results');
  assert.equal(session.mode, 'collection');
  assert.equal(session.day, items[0].day);
  assert.deepEqual(session.steps.slice(0, 10).map((item) => item.id), items.slice(0, 10).map((item) => item.id));
  assert.equal(session.steps.length, 20);
  assert.ok(session.steps.slice(10).every((item) => item.stage === 'recall'));
  assert.equal(createCollectionSession([items[0], items[0]], getState()).steps.length, 2);
});
test('sidebar sizing persists without changing study preferences and clamps invalid widths', () => {
  reset();
  setState((s) => { s.preferences.sidebarCollapsed = true; s.preferences.sidebarWidth = 284; });
  assert.equal(JSON.parse(storage.get('conf-en-v1')).preferences.sidebarWidth, 284);
  assert.equal(getState().preferences.minutes, 20);
  setState((s) => { s.preferences.sidebarWidth = 900; });
  assert.equal(getState().preferences.sidebarWidth, 320);
  setState((s) => { s.preferences.sidebarWidth = 50; });
  assert.equal(getState().preferences.sidebarWidth, 200);
});

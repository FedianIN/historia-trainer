const test = require('node:test');
const assert = require('node:assert');
const C = require('../content.js');
const L = require('../logic.js');

const rng = () => 0.42;
const right = q => q.type === 'choice' ? q.answer
  : q.type === 'order' ? [...q.items].sort((a, b) => a.year - b.year).map(i => i.year)
  : Object.fromEntries(q.items.map(i => [i.text, i.role]));
const wrong = q => q.type === 'choice' ? q.options.find(o => o !== q.answer)
  : q.type === 'order' ? [] : {};
function play(session, state) { while (L.current(session)) L.submit(session, state, right(L.current(session))); }

test('mission has its stages in order', () => {
  const qs = L.buildMission(C, 'm1', L.freshState(), rng);
  assert.deepStrictEqual([...new Set(qs.map(q => q.stage))], ['pistas', 'cerradura', 'mapa', 'conspiracion']);
  for (const q of qs.filter(q => q.type === 'choice')) {
    assert.strictEqual(q.options.filter(o => o === q.answer).length, 1);
    assert.strictEqual(new Set(q.options).size, 3);
  }
});

test('perfect run passes and unlocks the next mission', () => {
  const st = L.freshState();
  assert.ok(!L.unlocked(C, st, 'm2'));
  const s = L.createSession(L.buildMission(C, 'm1', st, rng), 'm1');
  play(s, st);
  assert.strictEqual(L.finish(s, st).score, 100);
  assert.ok(L.unlocked(C, st, 'm2'));
  assert.strictEqual(L.rank(C, st, 'andalus'), 'Iniciado');
});

test('wrong answer returns in the same mission and is remembered at once', () => {
  const st = L.freshState();
  const s = L.createSession(L.buildMission(C, 'm1', st, rng), 'm1');
  const first = L.current(s);
  assert.strictEqual(L.submit(s, st, wrong(first)).correct, false);
  assert.ok(st.errors[first.id]);
  let seen = 0;
  while (L.current(s)) { if (L.current(s).id === first.id) seen++; L.submit(s, st, right(L.current(s))); }
  assert.strictEqual(seen, 1);
  assert.ok(st.errors[first.id], 'stays until right at first try in a later run');
});

test('mistake comes back in a later mission and clears when answered', () => {
  const st = L.freshState();
  st.errors['m1:term:0'] = true;
  const qs = L.buildMission(C, 'm2', st, rng);
  const review = qs.filter(q => q.id === 'm1:term:0');
  assert.strictEqual(review.length, 1);
  assert.ok(review[0].review);
  play(L.createSession(qs, 'm2'), st);
  assert.ok(!st.errors['m1:term:0']);
});

test('below 80% does not pass', () => {
  const st = L.freshState();
  const s = L.createSession(L.buildMission(C, 'm1', st, rng), 'm1');
  const missed = new Set();
  while (L.current(s)) {
    const q = L.current(s);
    const fail = !missed.has(q.id);
    missed.add(q.id);
    L.submit(s, st, fail ? wrong(q) : right(q));
  }
  assert.strictEqual(L.finish(s, st).passed, false);
  assert.ok(!L.unlocked(C, st, 'm2'));
});

test('unknown saved ids are ignored', () => {
  const st = L.freshState();
  st.errors['m9:term:99'] = true;
  assert.doesNotThrow(() => L.buildMission(C, 'm1', st, rng));
});

test('broken or unavailable storage gives a fresh state', () => {
  assert.deepStrictEqual(L.loadState({ getItem: () => '{oops' }), L.freshState());
  assert.deepStrictEqual(L.loadState({ getItem: () => 'null' }), L.freshState());
  assert.deepStrictEqual(L.loadState({ getItem: () => { throw new Error('blocked'); } }), L.freshState());
  assert.doesNotThrow(() => L.saveState({ setItem: () => { throw new Error('full'); } }, L.freshState()));
});

test('second topic is open from the start, with its own order and rank', () => {
  const st = L.freshState();
  assert.ok(L.unlocked(C, st, 'm4'));
  assert.ok(!L.unlocked(C, st, 'm5'));
  st.passed = { m1: true, m2: true, m3: true };
  assert.strictEqual(L.rank(C, st, 'andalus'), 'Maestro');
  assert.strictEqual(L.rank(C, st, 'feudal'), 'Novicio');
});

test('mistakes and year options stay inside their topic', () => {
  const st = L.freshState();
  st.errors['m1:term:0'] = true;
  const qs = L.buildMission(C, 'm4', st, rng);
  assert.ok(!qs.some(q => q.id.startsWith('m1:')));
  const years = C.missions.filter(m => m.topic === 'feudal').flatMap(m => m.events.map(e => e.year));
  for (const q of qs.filter(q => q.id.includes(':year:'))) for (const o of q.options) assert.ok(years.includes(o), String(o));
});

test('every mission of both topics can be completed', () => {
  const st = L.freshState();
  for (const m of C.missions) {
    const s = L.createSession(L.buildMission(C, m.id, st, rng), m.id);
    play(s, st);
    assert.ok(L.finish(s, st).passed, m.id);
  }
});

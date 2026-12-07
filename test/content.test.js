const test = require('node:test');
const assert = require('node:assert');
const C = require('../content.js');

test('each topic has three missions with enough material', () => {
  assert.deepStrictEqual(C.topics.map(t => t.id), ['andalus', 'feudal']);
  for (const t of C.topics) assert.strictEqual(C.missions.filter(m => m.topic === t.id).length, 3, t.id);
  assert.strictEqual(new Set(C.missions.map(m => m.id)).size, C.missions.length);
  for (const m of C.missions) {
    assert.ok(m.terms.length >= 6, m.id);
    assert.ok(m.events.length >= 3, m.id);
    assert.ok(m.plots.length >= 2, m.id);
    const years = m.events.map(e => e.year);
    assert.deepStrictEqual(years, [...years].sort((a, b) => a - b));
    for (const p of m.plots) {
      const all = [...p.causes, ...p.consequences, ...p.false];
      assert.strictEqual(new Set(all).size, all.length);
    }
  }
});

test('key dates from the design are present', () => {
  const years = C.missions.flatMap(m => m.events.map(e => e.year));
  for (const y of [622, 711, 756, 929, 936, 1031, 1085, 1086, 1212, 1492, 800, 843, 962, 1122]) assert.ok(years.includes(y), String(y));
});

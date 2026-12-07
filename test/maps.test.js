const test = require('node:test');
const assert = require('node:assert');
const C = require('../content.js');
const L = require('../logic.js');

function inside([x, y], poly) {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
}

test('every label sits on land, in view, and on top of its own territory', () => {
  assert.strictEqual(Object.keys(C.maps).length, 5);
  for (const [id, map] of Object.entries(C.maps)) {
    assert.ok(map.regions.length >= 3, id);
    const [w, e, s, n] = map.view;
    map.regions.forEach(r => {
      const [x, y] = r.at;
      assert.ok(x > w && x < e && y > s && y < n, id + ' view ' + r.name);
      assert.ok(map.land.some(p => inside(r.at, p)), id + ' land ' + r.name);
      const top = map.regions.filter(o => o.polys.some(p => inside(r.at, p))).pop();
      assert.strictEqual(top && top.name, r.name, id);
    });
  }
});

test('map missions get a map stage, one question per quizzed territory', () => {
  for (const m of C.missions) {
    const qs = L.buildMission(C, m.id, L.freshState(), () => 0.3).filter(q => q.stage === 'mapa');
    const regions = (m.maps || []).flatMap(id => C.maps[id].regions.filter(r => r.quiz !== false));
    assert.strictEqual(qs.length, regions.length + (m.mapqs || []).length, m.id);
    for (const q of qs) {
      assert.ok(C.maps[q.map], q.id);
      assert.strictEqual(new Set(q.options).size, 3, q.id);
      assert.ok(q.options.includes(q.answer), q.id);
      if (q.mark !== undefined) assert.strictEqual(C.maps[q.map].regions[q.mark].name, q.answer);
    }
  }
  assert.ok(L.buildMission(C, 'm1', L.freshState()).some(q => q.stage === 'mapa'));
});

test('a missed map question comes back later', () => {
  const st = L.freshState();
  const id = L.buildMission(C, 'm1', st).find(q => q.stage === 'mapa').id;
  st.errors[id] = true;
  const again = L.buildMission(C, 'm2', st).find(q => q.id === id);
  assert.ok(again && again.review);
});

// Reglas del juego, sin nada de pantalla.
(function (root) {
  const KEY = 'orden-andalus-v1';
  const STAGES = ['pistas', 'cerradura', 'mapa', 'conspiracion'];
  const PASS = 0.8;

  const freshState = () => ({ passed: {}, errors: {} });

  function shuffle(list, rng) {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const options = (answer, pool, rng) =>
    shuffle([answer, ...shuffle([...new Set(pool)].filter(x => x !== answer), rng).slice(0, 2)], rng);

  const sameTopic = (content, topic) => content.missions.filter(m => m.topic === topic);

  // Construye la pregunta de un id como "m1:term:0"; null si ya no existe.
  function question(content, id, rng) {
    const [mid, kind, n] = id.split(':');
    const m = content.missions.find(x => x.id === mid);
    if (!m) return null;
    const i = Number(n);

    if ((kind === 'term' || kind === 'def') && m.terms[i]) {
      const [term, def] = m.terms[i];
      const col = kind === 'term' ? 0 : 1;
      const answer = kind === 'term' ? term : def;
      return {
        id, stage: 'pistas', type: 'choice',
        title: kind === 'term' ? '¿Qué palabra es?' : '¿Qué significa?',
        prompt: kind === 'term' ? def : term,
        answer, options: options(answer, m.terms.map(t => t[col]), rng),
        explain: term + ': ' + def
      };
    }
    if (kind === 'order') {
      return {
        id, stage: 'cerradura', type: 'order', title: 'Ordena los hechos',
        prompt: 'Toca del más antiguo al más reciente.',
        items: shuffle(m.events, rng),
        explain: m.events.map(e => e.year + ' ' + e.text).join(' · ')
      };
    }
    if (kind === 'year' && m.events[i]) {
      const e = m.events[i];
      const years = sameTopic(content, m.topic).flatMap(x => x.events.map(v => v.year));
      return {
        id, stage: 'cerradura', type: 'choice', title: '¿En qué año?',
        prompt: e.text, answer: e.year, options: options(e.year, years, rng), explain: e.why
      };
    }
    if (kind === 'map') {
      // n = "idDelMapa.numeroDelTerritorio"
      const [mapId, r] = n.split('.');
      const map = content.maps[mapId];
      const region = map && map.regions[Number(r)];
      if (!region) return null;
      return {
        id, stage: 'mapa', type: 'choice', title: '¿Qué territorio está marcado?',
        prompt: map.title, map: mapId, mark: Number(r), answer: region.name,
        options: options(region.name, map.regions.map(x => x.name), rng),
        explain: region.name + ' — ' + map.title
      };
    }
    if (kind === 'mapq' && m.mapqs && m.mapqs[i]) {
      const [mapId, prompt, answer, wrong, why] = m.mapqs[i];
      return {
        id, stage: 'mapa', type: 'choice', title: 'Lee el mapa',
        prompt, map: mapId, answer, options: options(answer, wrong, rng), explain: why
      };
    }
    if (kind === 'plot' && m.plots[i]) {
      const p = m.plots[i];
      const tag = (list, role) => list.map(text => ({ text, role }));
      return {
        id, stage: 'conspiracion', type: 'board', title: 'Une las pruebas', prompt: p.event,
        items: shuffle([...tag(p.causes, 'causa'), ...tag(p.consequences, 'consecuencia'), ...tag(p.false, 'falsa')], rng),
        explain: p.why
      };
    }
    return null;
  }

  function buildMission(content, missionId, state, rng = Math.random) {
    const m = content.missions.find(x => x.id === missionId);
    const id = (kind, i) => m.id + ':' + kind + (i === undefined ? '' : ':' + i);
    const indexes = list => list.map((_, i) => i);
    const own = [
      ...shuffle(indexes(m.terms), rng).map(i => id('term', i)),
      ...shuffle(indexes(m.terms), rng).slice(0, 3).map(i => id('def', i)),
      id('order'),
      ...shuffle(indexes(m.events), rng).map(i => id('year', i)),
      ...(m.maps || []).flatMap(mapId => shuffle(indexes(content.maps[mapId].regions), rng)
        .filter(r => content.maps[mapId].regions[r].quiz !== false)
        .map(r => id('map', mapId + '.' + r))),
      ...indexes(m.mapqs || []).map(i => id('mapq', i)),
      ...indexes(m.plots).map(i => id('plot', i))
    ];
    // Los fallos pendientes vuelven al principio de su etapa.
    const pending = Object.keys(state.errors);
    const ids = sameTopic(content, m.topic).map(x => x.id);
    const review = pending.filter(x => !own.includes(x) && ids.includes(x.split(':')[0]));
    const all = [...review, ...own]
      .map(x => {
        const q = question(content, x, rng);
        if (q) q.review = pending.includes(x);
        return q;
      })
      .filter(Boolean);
    return STAGES.flatMap(stage => all.filter(q => q.stage === stage));
  }

  const createSession = (questions, missionId) =>
    ({ missionId, queue: [...questions], tried: {}, total: 0, right: 0, answers: 0, hits: 0 });

  const current = session => session.queue[0] || null;

  function isCorrect(q, response) {
    if (q.type === 'choice') return response === q.answer;
    if (q.type === 'order') {
      const sorted = q.items.map(i => i.year).sort((a, b) => a - b);
      return response.length === sorted.length && sorted.every((y, i) => response[i] === y);
    }
    return q.items.every(i => response[i.text] === i.role);
  }

  function submit(session, state, response) {
    const q = session.queue.shift();
    const correct = isCorrect(q, response);
    if (!session.tried[q.id]) {
      session.tried[q.id] = true;
      session.total++;
      if (correct) {
        session.right++;
        delete state.errors[q.id];
      }
    }
    if (!correct) {
      state.errors[q.id] = true;
      // Se repite al final de la misma etapa.
      let at = 0;
      while (at < session.queue.length && session.queue[at].stage === q.stage) at++;
      session.queue.splice(at, 0, q);
    }
    return { correct };
  }

  const sync = session => session.total ? Math.round(100 * session.right / session.total) : 100;

  function finish(session, state) {
    const passed = session.total > 0 && session.right / session.total >= PASS;
    if (passed) state.passed[session.missionId] = true;
    return { score: sync(session), passed };
  }

  function unlocked(content, state, missionId) {
    const mission = content.missions.find(m => m.id === missionId);
    if (!mission) return false;
    const list = sameTopic(content, mission.topic);
    const i = list.indexOf(mission);
    return i === 0 || !!state.passed[list[i - 1].id];
  }

  function rank(content, state, topic) {
    const list = sameTopic(content, topic);
    const done = list.filter(m => state.passed[m.id]).length;
    if (done === list.length) return 'Maestro';
    return done ? 'Iniciado' : 'Novicio';
  }

  function loadState(storage) {
    try {
      const s = JSON.parse(storage.getItem(KEY));
      if (s && typeof s.passed === 'object' && typeof s.errors === 'object' && s.passed && s.errors) return s;
    } catch (e) { /* sin guardado o dañado */ }
    return freshState();
  }

  function saveState(storage, state) {
    try { storage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* el juego sigue sin guardar */ }
  }

  const Logic = { freshState, buildMission, createSession, current, submit, sync, finish, unlocked, rank, loadState, saveState };
  if (typeof module !== 'undefined') module.exports = Logic;
  else root.Logic = Logic;
})(this);

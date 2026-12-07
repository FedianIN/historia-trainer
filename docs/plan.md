# Historia Trainer Implementation Plan

**Goal:** playable first version of the al-Ándalus trainer (3 missions).
**Spec:** docs/design.md
**Tech Stack:** plain HTML/CSS/JS, no dependencies, tests with `node --test`.

## Global Constraints
- All game text in Spanish. No Assassin's Creed names or art.
- Works by opening index.html; phone and computer.
- Mission passed at >= 80% first-try answers. Ranks: Novicio, Iniciado, Maestro.
- Board step uses taps (Causa / Consecuencia / No encaja), not drag and drop.

## Review Focus
- Corrupted or unavailable localStorage: game still starts.
- Leaving mid-mission: mistakes already made are kept.
- Saved mistake ids that no longer exist in content: ignored.
- Double tap on an answer: counted once.
- Wrong answer: returns in the same mission until answered right.

## Tasks
- [x] 1. content.js: `CONTENT.missions[{id,place,title,years,terms[{term,def}],events[{year,text,why}],plots[{event,causes[],consequences[],false[],why}]}]`; test/content.test.js
- [x] 2. logic.js: `buildMission(content,id,state,rng)`, `createSession(qs)`, `submit(session,state,response)`, `finish(session,state)`, `unlocked`, `rank`, `loadState(storage)`, `saveState`; test/logic.test.js first
- [x] 3. index.html: map, three stages, result screen; play through in browser
- [x] 4. README.md, git init, private GitHub repo, push

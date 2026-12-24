// Run from the repository with: node scripts/verify-placement-pool.mjs
// Uses the project's TypeScript dependency; modern Node can also strip types
// when running this test in a source-only workspace.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtemp, readFile, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = new URL('../src/components/placement/', import.meta.url);
const temporary = await mkdtemp(join(tmpdir(), 'mt-placement-test-'));
try {
  let transform;
  try {
    const ts = (await import('typescript')).default;
    transform = source => ts.transpileModule(source, {
      compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
    }).outputText;
  } catch (error) {
    if (error.code !== 'ERR_MODULE_NOT_FOUND') throw error;
    const { stripTypeScriptTypes } = await import('node:module');
    if (!stripTypeScriptTypes) throw new Error('Run npm install before executing this test.');
    transform = source => stripTypeScriptTypes(source, { mode: 'transform' });
  }

  const modules = ['placementQuality', 'placementBank', 'placementEngine', 'placementDraft', 'placementProfile'];
  for (const name of modules) {
    const source = await readFile(new URL(name + '.ts', root), 'utf8');
    const js = transform(source).replace(/(['"])\.\/(placementQuality|placementBank|placementEngine|placementDraft|placementProfile)\1/g, '$1./$2.mjs$1');
    await writeFile(join(temporary, name + '.mjs'), js);
  }
  const load = name => import(pathToFileURL(join(temporary, name + '.mjs')).href);
  const { bank, historicalBank, LEVELS } = await load('placementBank');
  const {
    PLACEMENT_VERSION, QUESTIONS_PER_STAGE, QUESTIONS_PER_SKILL, PASS_THRESHOLD, STAGE_SKILLS,
    prepareStage, prepareQuestionPool, validateQuestionPool, restorePlacement,
  } = await load('placementEngine');
  const { newDraft, parseDraft, advanceDraft, finishDraftEarly } = await load('placementDraft');
  const { parsePlacement } = await load('placementProfile');

  assert.equal(PLACEMENT_VERSION, 'pilot-1');
  assert.equal(QUESTIONS_PER_STAGE, 6);
  assert.equal(PASS_THRESHOLD, 5);
  const seeded = seed => () => {
    // Mix adjacent seeds so the first shuffle draw is not correlated.
    seed = (seed + 0x6D2B79F5) >>> 0;
    let value = Math.imul(seed ^ (seed >>> 15), seed | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 2 ** 32;
  };

  function checkStage(stage, pool) {
    assert.equal(stage.length, 6);
    assert.equal(new Set(stage.map(q => q.prompt)).size, 6);
    for (const skill of STAGE_SKILLS) {
      assert.equal(stage.filter(q => q.skill === skill).length, QUESTIONS_PER_SKILL);
    }
    for (const question of stage) {
      const original = pool.find(q => q[0] === question.skill && q[1] === question.prompt);
      assert.ok(original);
      assert.equal(question.options.length, 4);
      assert.deepEqual([...question.options].sort(), [...original[2]].sort());
      assert.equal(question.options[question.correct], original[2][original[3]]);
    }
  }

  // The full V13.3.2 bank and the original 108 pilot records are frozen
  // for compatibility with every previously saved stage.
  assert.equal(createHash('sha256').update(JSON.stringify(historicalBank)).digest('hex'),
    '72af0efe8064c0a185f23e39f19235a45034f8f9756834fcffb5b97448538617');
  console.log('PASS: Full 324-item V13.3.2 historical bank preserved exactly');
  const courses = ['de', 'en', 'fr'];
  const legacyItems = courses.flatMap(course => LEVELS.flatMap(level => historicalBank[course][level].slice(0, 6)));
  assert.equal(legacyItems.length, 108);
  assert.equal(createHash('sha256').update(JSON.stringify(legacyItems)).digest('hex'),
    '6672b8f7f1d5be313ed27a7cad779aca1b6f9caf5849abc02e1000558ca7d6c1', 'Original pilot questions changed');
  console.log('PASS: 108 legacy pilot items preserved exactly');

  let currentTotal = 0;
  let expandedTrials = 0;
  let recoveryTrials = 0;
  let revisedTotal = 0;
  const lengthStats = (pool, readingOnly = false) => {
    const items = pool.filter(q => readingOnly ? q[0] === 'reading' : q[0] !== 'grammar');
    let longest = 0, shortest = 0;
    for (const [, , options, correct] of items) {
      const others = options.filter((_,i) => i !== correct).map(o=>o.length);
      longest += Number(options[correct].length > Math.max(...others));
      shortest += Number(options[correct].length < Math.min(...others));
    }
    return { longest, shortest, total: items.length };
  };
  function draftFor(course, stage, questions, kind) {
    return { version: PLACEMENT_VERSION, kind: 'active', course,
      id: kind + '-' + course + '-' + stage, stage,
      questions, answers: [questions[0].correct], selected: -1,
      scores: LEVELS.slice(0, stage).map(level => ({ level, correct: 5 })) };
  }
  for (const course of courses) {
    const coursePrompts = new Set();
    let courseTotal = 0;
    for (const [levelIndex, level] of LEVELS.entries()) {
      const pool = bank[course][level];
      const oldPool = historicalBank[course][level];
      const changed = pool.filter((q,i) => JSON.stringify(q) !== JSON.stringify(oldPool[i]));
      assert.equal(changed.length, levelIndex < 2 ? 0 : 9);
      revisedTotal += changed.length;
      assert.ok(pool.every((q,i) => q[0] === oldPool[i][0]), 'Skill labels must remain stable');
      if (levelIndex >= 2) {
        assert.equal(changed.filter(q => q[0] === 'reading').length, 6);
        for (const q of changed.filter(q => q[0] === 'reading')) {
          const parts = q[1].split('\n\n');
          assert.equal(parts.length, 2);
          const words = parts[0].trim().split(/\s+/).length;
          assert.ok(words >= [0,0,35,40,55,60][levelIndex], course+'/'+level+' passage too short: '+words);
          assert.ok(parts[1].endsWith('?'));
        }
      }
      currentTotal += pool.length;
      courseTotal += pool.length;
      assert.equal(pool.length, 18, course + '/' + level + ' pool size');
      for (const skill of STAGE_SKILLS) {
        assert.equal(pool.filter(q => q[0] === skill).length, 6, course + '/' + level + '/' + skill);
      }
      for (const question of pool) {
        const identity = question[1].trim().replace(/\s+/g, ' ').toLowerCase();
        assert.ok(!coursePrompts.has(identity), 'Repeated prompt across levels: ' + question[1]);
        coursePrompts.add(identity);
      }
      validateQuestionPool(pool);
      checkStage(prepareStage(course, level), pool);

      const before = JSON.stringify(pool);
      const signatures = new Set();
      const sampled = new Set();
      for (let seed = 1; seed <= 100; seed++) {
        const stage = prepareQuestionPool(pool, seeded(seed));
        checkStage(stage, pool);
        signatures.add(stage.map(q => q.prompt).sort().join('|'));
        for (const q of stage) sampled.add(q.prompt);
        expandedTrials++;
        const oldStage = prepareQuestionPool(oldPool, seeded(seed));
        for (const [kind, questions] of [['historical', oldStage], ['active', stage]]) {
          const draft = draftFor(course, levelIndex, questions, kind);
          assert.deepEqual(parseDraft(draft, course), draft);
          recoveryTrials++;
        }
      }
      assert.ok(signatures.size > 1, 'Expanded pool must produce different question sets');
      assert.equal(sampled.size, pool.length, 'All items should appear across the seeded test runs');
      assert.equal(JSON.stringify(pool), before, 'Sampler must not mutate content');

      // Confirm both a pre-expansion six-item draft and a sampled new-stage
      // draft retain original order, answer indexes and previous scores.
      for (const [kind, questions] of [
        ['legacy', oldPool.slice(0, 6).map(([skill, prompt, options, correct]) => ({
          skill, prompt, options: [...options].reverse(), correct: 3 - correct,
        }))],
        ['expanded', prepareQuestionPool(pool, seeded(12345 + levelIndex))],
      ]) {
        const draft = {
          version: PLACEMENT_VERSION, kind: 'active', course,
          id: kind + '-' + course + '-' + level, stage: levelIndex,
          questions, answers: [questions[0].correct], selected: -1,
          scores: LEVELS.slice(0, levelIndex).map(level => ({ level, correct: 5 })),
        };
        assert.deepEqual(parseDraft(draft, course), draft);
      }
    }
    assert.equal(courseTotal, 108);
    console.log('PASS: ' + course + ' contains 108 questions; 18 per level and 6 per skill');
  }
  assert.equal(revisedTotal, 108);
  assert.equal(currentTotal, 324);
  assert.equal(recoveryTrials, 3600);
  console.log('PASS: '+revisedTotal+' targeted B1–C2 revisions (72 reading, 12 grammar, 24 vocabulary); A1/A2 unchanged');
  console.log('PASS: '+recoveryTrials+' historical/current sampled stage drafts restored');

  // Check both extremes to avoid replacing a "longest answer wins" cue
  // with a "shortest answer wins" cue. This is a heuristic, not calibration.
  for (const level of LEVELS.slice(2)) {
    const previous = courses.flatMap(c => historicalBank[c][level]);
    const active = courses.flatMap(c => bank[c][level]);
    const oldReading = lengthStats(previous, true), newReading = lengthStats(active, true);
    const oldLanguage = lengthStats(previous), newLanguage = lengthStats(active);
    assert.ok(newReading.longest <= 7 && newReading.shortest <= 7, level+' reading length clue exceeds limit');
    if (level === 'C2') assert.ok(newLanguage.longest < oldLanguage.longest, 'C2 longest-answer bias should decrease');
    console.log('QUALITY: '+level+' reading longest '+oldReading.longest+'/18 -> '+newReading.longest+'/18; shortest '+oldReading.shortest+'/18 -> '+newReading.shortest+'/18');
  }

  // A draft with mixed incompatible revisions is not a legitimate stage;
  // reject unknown options, duplicates and changed skill distributions too.
  for (const course of courses) {
    const oldPool = historicalBank[course].B2;
    const pool = bank[course].B2;
    const prepared = ([skill,prompt,options,correct]) => ({skill,prompt,options:[...options],correct});
    const prior = oldPool.slice(0,6).map(prepared);
    const revised = pool.slice(0,6).map(prepared);
    const mixed = [...prior.slice(0,5), revised[5]];
    assert.equal(parseDraft(draftFor(course,3,mixed,'mixed'), course), null);
    const altered = revised.map(q=>({...q,options:[...q.options]}));
    altered[0].options[0] = 'unknown option';
    assert.equal(parseDraft(draftFor(course,3,altered,'altered'), course), null);
    assert.equal(parseDraft(draftFor(course,3,[...revised.slice(0,5),revised[4]],'duplicate'),course),null);
    assert.equal(parseDraft(draftFor(course,3,[...revised.slice(0,5),prepared(pool[6])],'unbalanced'),course),null);
    const fakeKey = revised.map(q=>({...q,correct:(q.correct+1)%4}));
    const bad = draftFor(course,3,fakeKey,'fake-key');
    const restored = parseDraft(bad,course);
    assert.deepEqual(restored.questions,revised);
  }
  console.log('PASS: Mixed revisions, unknown choices, duplicates and unbalanced drafts rejected; stored answer keys recomputed');
  console.log('PASS: All 18 language/level pools valid; ' + currentTotal + ' real questions');
  console.log('PASS: ' + expandedTrials + ' real expanded-pool trials, balanced selection, unique prompts, correct option mapping, full pool coverage, variation and no mutation');
  console.log('PASS: Legacy and expanded paused drafts verified across all 18 pools');

  const source = bank.de.A1;
  assert.throws(() => validateQuestionPool(source.filter(q => q[0] !== 'grammar')), /Insufficient/);
  assert.throws(() => validateQuestionPool([...source, source[0]]), /Duplicate/);
  assert.throws(() => validateQuestionPool([...source, ['grammar', 'invalid', ['a', 'a', 'b', 'c'], 0]]), /Invalid/);
  assert.throws(() => validateQuestionPool([...source, ['grammar', 'invalid', ['a', 'b', 'c', 'd'], 4]]), /Invalid/);
  console.log('PASS: Invalid/undersized pools, duplicate prompts and choices, invalid answer index rejected');

  const now = new Date('2026-12-20T09:30:42.794Z');
  const advance = (draft, choice) => advanceDraft({ ...draft, selected: choice }, now);
  for (const course of ['de', 'en', 'fr']) {
    // A saved V13.2.2 draft contains the actual items and option order.
    // Reconstruct its former shape with unchanged original question records.
    const legacyQuestions = historicalBank[course].B1.slice(0, 6).map(([skill, prompt, options, correct]) => ({
      skill, prompt, options: [...options].reverse(), correct: 3 - correct,
    }));
    const legacy = { version: 'pilot-1', kind: 'active', course, id: 'legacy-' + course,
      stage: 2, questions: legacyQuestions, answers: [legacyQuestions[0].correct],
      selected: -1, scores: [{ level: 'A1', correct: 6 }, { level: 'A2', correct: 5 }] };
    const restored = parseDraft(legacy, course);
    assert.deepEqual(restored, legacy);
    const early = finishDraftEarly(restored, now);
    assert.equal(early.result.recommended, 'B1');
    assert.equal(early.result.highestPassed, 'A2');
    assert.equal(early.result.completion, 'early');
    assert.deepEqual(parsePlacement(early.result), early.result);
    let beginner = newDraft(course);
    for (let i = 0; i < 6; i++) beginner = advance(beginner, -1);
    assert.equal(beginner.kind, 'finished');
    assert.equal(beginner.result.recommended, 'A1');
    assert.equal(beginner.result.scores[0].correct, 0);
    let full = newDraft(course);
    for (let i = 0; i < 36; i++) full = advance(full, full.questions[full.answers.length].correct);
    assert.equal(full.kind, 'finished');
    assert.equal(full.result.recommended, 'C2');
    assert.equal(full.result.highestPassed, 'C2');
  }
  const oldResult = restorePlacement('de', [{ level: 'A1', correct: 6 }, { level: 'A2', correct: 6 }, { level: 'B1', correct: 6 }], now);
  assert.equal(oldResult.recommended, 'B2');
  assert.deepEqual(parsePlacement(oldResult), oldResult);
  console.log('PASS: Legacy paused drafts, early finish, beginner finish, C2 finish and prior B2 record preserved');
  console.log('ALL PLACEMENT POOL TESTS PASSED');
} finally {
  await rm(temporary, { recursive: true, force: true });
}

// Run from the repository with: node scripts/verify-placement-pool.mjs
// Uses the project's TypeScript dependency; modern Node can also strip types
// when running this test in a source-only workspace.
import assert from 'node:assert/strict';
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

  const modules = ['placementBank', 'placementEngine', 'placementDraft', 'placementProfile'];
  for (const name of modules) {
    const source = await readFile(new URL(name + '.ts', root), 'utf8');
    const js = transform(source).replace(/(['"])\.\/(placementBank|placementEngine|placementDraft|placementProfile)\1/g, '$1./$2.mjs$1');
    await writeFile(join(temporary, name + '.mjs'), js);
  }
  const load = name => import(pathToFileURL(join(temporary, name + '.mjs')).href);
  const { bank, LEVELS } = await load('placementBank');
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
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2 ** 32;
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

  let currentTotal = 0;
  let expandedTrials = 0;
  for (const course of ['de', 'en', 'fr']) {
    for (const level of LEVELS) {
      const pool = bank[course][level];
      currentTotal += pool.length;
      validateQuestionPool(pool);
      checkStage(prepareStage(course, level), pool);

      // Synthetic test-only variants prove the sampler works for larger pools.
      // No synthetic questions are added to the real question bank.
      const larger = pool.flatMap(q => [q, ...[1, 2].map(i => [q[0], q[1] + ' [fixture ' + i + ']', q[2], q[3]])]);
      const before = JSON.stringify(larger);
      const signatures = new Set();
      for (let seed = 1; seed <= 100; seed++) {
        const stage = prepareQuestionPool(larger, seeded(seed));
        checkStage(stage, larger);
        signatures.add(stage.map(q => q.prompt).sort().join('|'));
        expandedTrials++;
      }
      assert.ok(signatures.size > 1, 'Expanded pool must produce different question sets');
      assert.equal(JSON.stringify(larger), before, 'Sampler must not mutate content');
    }
  }
  console.log('PASS: All 18 language/level pools valid; ' + currentTotal + ' real questions');
  console.log('PASS: ' + expandedTrials + ' expanded-pool trials, balanced selection, unique prompts, correct option mapping, variation and no mutation');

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
    const legacyQuestions = bank[course].B1.map(([skill, prompt, options, correct]) => ({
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

import { bank, LEVELS, type Level, type PlacementCourse, type Question, type Skill } from './placementBank';

export const PLACEMENT_VERSION = 'pilot-1';
// Keep the pilot-1 score contract: two items in each of three skills.
export const STAGE_SKILLS = ['grammar', 'vocabulary', 'reading'] as const satisfies readonly Skill[];
export const QUESTIONS_PER_SKILL = 2;
export const QUESTIONS_PER_STAGE = STAGE_SKILLS.length * QUESTIONS_PER_SKILL;
export const PASS_THRESHOLD = 5;
export type StageScore = { level: Level; correct: number };
export type PreparedQuestion = { skill: Skill; prompt: string; options: string[]; correct: number };
export type PlacementResult = {
  version: typeof PLACEMENT_VERSION;
  course: PlacementCourse;
  completedAt: string;
  scores: StageScore[];
  recommended: Level;
  highestPassed: Level | null;
  completion: 'automatic' | 'early';
};

function shuffle<T>(values: readonly T[], random: () => number): T[] {
  const result = [...values];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// Validate developer-authored pools before sampling. A short or malformed pool
// is a content error, not a reason to change the scoring denominator.
export function validateQuestionPool(pool: readonly Question[]): void {
  const counts: Record<Skill, number> = { grammar: 0, vocabulary: 0, reading: 0 };
  const prompts = new Set<string>();
  for (const item of pool) {
    const [skill, prompt, options, correct] = item;
    if (!STAGE_SKILLS.includes(skill) || typeof prompt !== 'string' || !prompt.trim()
      || !Array.isArray(options) || options.length !== 4
      || options.some(o => typeof o !== 'string' || !o.trim())
      || new Set(options.map(o => o.trim())).size !== 4
      || !Number.isInteger(correct) || correct < 0 || correct >= options.length) {
      throw new Error('Invalid placement question');
    }
    const identity = prompt.trim().replace(/\s+/g, ' ');
    if (prompts.has(identity)) throw new Error('Duplicate placement prompt: ' + prompt);
    prompts.add(identity);
    counts[skill]++;
  }
  for (const skill of STAGE_SKILLS) {
    if (counts[skill] < QUESTIONS_PER_SKILL) throw new Error('Insufficient placement questions: ' + skill);
  }
}

// Sample without replacement within each skill, then shuffle the six selected
// questions and their options. The original pool is never mutated.
export function prepareQuestionPool(pool: readonly Question[], random: () => number = Math.random): PreparedQuestion[] {
  validateQuestionPool(pool);
  const selected = STAGE_SKILLS.flatMap(skill =>
    shuffle(pool.filter(question => question[0] === skill), random).slice(0, QUESTIONS_PER_SKILL)
  );
  return shuffle(selected, random).map(([skill, prompt, options, correct]) => {
    const order = shuffle(options.map((_, i) => i), random);
    return { skill, prompt, options: order.map(i => options[i]), correct: order.indexOf(correct) };
  });
}

export function prepareStage(course: PlacementCourse, level: Level): PreparedQuestion[] {
  return prepareQuestionPool(bank[course][level]);
}

export function passed(score: StageScore): boolean {
  return score.correct >= PASS_THRESHOLD;
}

// The first unpassed band is the recommended learning entry point;
// reaching the top band still gives only a provisional recommendation.
export function finishPlacement(course: PlacementCourse, scores: StageScore[], now = new Date()): PlacementResult | null {
  if (scores.length < 1 || scores.length > LEVELS.length) return null;
  if (scores.some((score, i) => score.level !== LEVELS[i] || !Number.isInteger(score.correct)
    || score.correct < 0 || score.correct > QUESTIONS_PER_STAGE || (i < scores.length - 1 && !passed(score)))) return null;
  const last = scores[scores.length - 1];
  if (passed(last) && scores.length < LEVELS.length) return null;
  return {
    version: PLACEMENT_VERSION,
    completion: 'automatic',
    course,
    completedAt: now.toISOString(),
    scores: scores.map(s => ({ ...s })),
    recommended: last.level,
    highestPassed: passed(last) ? last.level : scores.length > 1 ? scores[scores.length - 2].level : null,
  };
}

// Voluntary completion: only fully assessed, passed stages count.
// The current, unfinished stage is neither passed nor failed.
export function finishEarlyPlacement(course: PlacementCourse, scores: StageScore[], now = new Date()): PlacementResult | null {
  if (scores.length < 1 || scores.length >= LEVELS.length) return null;
  if (scores.some((score,i) => !score || score.level !== LEVELS[i] || !Number.isInteger(score.correct)
    || score.correct < PASS_THRESHOLD || score.correct > QUESTIONS_PER_STAGE)) return null;
  return {
    version: PLACEMENT_VERSION, completion:'early', course, completedAt:now.toISOString(),
    scores:scores.map(s=>({...s})), highestPassed:LEVELS[scores.length-1], recommended:LEVELS[scores.length]
  };
}

// Older records have no completion field. The score sequence determines the
// completion type unambiguously, so no new database column is necessary.
export function restorePlacement(course: PlacementCourse, scores: StageScore[], now: Date): PlacementResult | null {
  return finishPlacement(course,scores,now) ?? finishEarlyPlacement(course,scores,now);
}

function key(userId: string, course: PlacementCourse) {
  return `mt-placement:${PLACEMENT_VERSION}:${userId}:${course}`;
}

// Advisory pilot results are stored on this browser, under the signed-in account.
// No answer text, email address or name is stored. Never use this for authorization.
export function savePlacement(userId: string | null, result: PlacementResult): boolean {
  if (!userId) return false;
  try {
    localStorage.setItem(key(userId, result.course), JSON.stringify(result));
    return true;
  } catch { return false; }
}

export function loadPlacement(userId: string | null, course: PlacementCourse): PlacementResult | null {
  if (!userId) return null;
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(key(userId, course)) || 'null');
    if (!raw || typeof raw !== 'object') return null;
    const item = raw as Partial<PlacementResult>;
    if (item.version !== PLACEMENT_VERSION || item.course !== course || !Array.isArray(item.scores)
      || typeof item.completedAt !== 'string' || !Number.isFinite(Date.parse(item.completedAt))) return null;
    // Recompute the recommendation rather than trusting stored derived values.
    return restorePlacement(course, item.scores, new Date(item.completedAt));
  } catch { return null; }
}

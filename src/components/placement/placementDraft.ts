import { bank, historicalBank, LEVELS, type PlacementCourse, type Question } from './placementBank';
import { finishPlacement, finishEarlyPlacement, restorePlacement, passed, prepareStage, PLACEMENT_VERSION, QUESTIONS_PER_STAGE, QUESTIONS_PER_SKILL, STAGE_SKILLS, type PlacementResult, type PreparedQuestion, type StageScore } from './placementEngine';

type DraftBase = {version: typeof PLACEMENT_VERSION; course: PlacementCourse; id: string};
export type ActiveDraft = DraftBase & {
  kind: 'active'; stage: number; questions: PreparedQuestion[];
  answers: number[]; selected: number | null; scores: StageScore[];
};
export type FinishedDraft = DraftBase & {kind: 'finished'; result: PlacementResult};
export type PlacementDraft = ActiveDraft | FinishedDraft;

function key(accountId: string, course: PlacementCourse) {
  return `mt-placement-draft:${PLACEMENT_VERSION}:${accountId}:${course}`;
}
function validChoice(x: unknown): x is number {
  return typeof x === 'number' && Number.isInteger(x) && x >= -1 && x < 4;
}
function validateScores(raw: unknown): StageScore[] | null {
  if (!Array.isArray(raw) || raw.length > LEVELS.length) return null;
  if (raw.some((s,i) => !s || s.level !== LEVELS[i] || !Number.isInteger(s.correct) || s.correct < 0 || s.correct > QUESTIONS_PER_STAGE)) return null;
  return raw.map(s => ({level:s.level,correct:s.correct}));
}

export function parseDraft(raw: unknown, course: PlacementCourse): PlacementDraft | null {
  if (!raw || typeof raw !== 'object') return null;
  const d = raw as Partial<PlacementDraft>;
  if (d.version !== PLACEMENT_VERSION || d.course !== course || typeof d.id !== 'string' || !d.id || d.id.length > 100) return null;
  const base: DraftBase = {version:PLACEMENT_VERSION,course,id:d.id};
  if (d.kind === 'finished') {
    const r = d.result;
    if (!r || r.course !== course || r.version !== PLACEMENT_VERSION || typeof r.completedAt !== 'string' || !Number.isFinite(Date.parse(r.completedAt))) return null;
    const scores = validateScores(r.scores);
    const result = scores && restorePlacement(course,scores,new Date(r.completedAt));
    return result ? {...base,kind:'finished',result} : null;
  }
  if (d.kind !== 'active' || typeof d.stage !== 'number' || !Number.isInteger(d.stage) || d.stage < 0 || d.stage >= LEVELS.length) return null;
  const scores = validateScores(d.scores);
  if (!scores || scores.length !== d.stage || !scores.every(passed)) return null;
  if (!Array.isArray(d.answers) || d.answers.length >= QUESTIONS_PER_STAGE || !d.answers.every(validChoice)) return null;
  if (d.selected !== null && !validChoice(d.selected)) return null;
  if (!Array.isArray(d.questions) || d.questions.length !== QUESTIONS_PER_STAGE) return null;
  const level = LEVELS[d.stage];
  // A stage is restored from one complete approved bank, not a mixture.
  // Earlier stages have only scores; the next stage uses the current bank.
  const questions = restoreQuestions(d.questions, bank[course][level])
    ?? restoreQuestions(d.questions, historicalBank[course][level]);
  if (!questions) return null;
  return {...base,kind:'active',stage:d.stage,questions,answers:[...d.answers],selected:d.selected,scores};
}
function restoreQuestions(saved: PreparedQuestion[], originals: readonly Question[]): PreparedQuestion[] | null {
  const seen = new Set<number>();
  const questions: PreparedQuestion[] = [];
  for (const q of saved) {
    if (!q || !Array.isArray(q.options) || q.options.length !== 4 || new Set(q.options).size !== 4) return null;
    const index = originals.findIndex(([skill,prompt,options]) => skill === q.skill
      && prompt === q.prompt && q.options.every(o => options.includes(o)));
    if (index < 0 || seen.has(index)) return null;
    const [skill,prompt,options,correct] = originals[index];
    seen.add(index);
    // Never trust the saved correct index; derive it from approved content.
    questions.push({skill,prompt,options:[...q.options],correct:q.options.indexOf(options[correct])});
  }
  if (STAGE_SKILLS.some(skill => questions.filter(q => q.skill === skill).length !== QUESTIONS_PER_SKILL)) return null;
  return questions;
}
export function newDraft(course: PlacementCourse): ActiveDraft {
  return {version:PLACEMENT_VERSION,course,id:Date.now().toString(36)+'-'+Math.random().toString(36).slice(2),
    kind:'active',stage:0,questions:prepareStage(course,LEVELS[0]),answers:[],selected:null,scores:[]};
}
export function advanceDraft(d: ActiveDraft, now = new Date()): PlacementDraft {
  if (d.selected === null) return d;
  const answers = [...d.answers,d.selected];
  if (answers.length < QUESTIONS_PER_STAGE) return {...d,answers,selected:null};
  const correct = answers.reduce((sum,choice,i) => sum + Number(choice === d.questions[i].correct),0);
  const scores = [...d.scores,{level:LEVELS[d.stage],correct}];
  const result = finishPlacement(d.course,scores,now);
  if (result) return {version:d.version,course:d.course,id:d.id,kind:'finished',result};
  const stage = d.stage + 1;
  return {...d,stage,questions:prepareStage(d.course,LEVELS[stage]),answers:[],selected:null,scores};
}
export function finishDraftEarly(d: ActiveDraft, now = new Date()): FinishedDraft | null {
  const result = finishEarlyPlacement(d.course,d.scores,now);
  return result ? {version:d.version,course:d.course,id:d.id,kind:'finished',result} : null;
}
export function loadDraft(accountId: string | null, course: PlacementCourse): PlacementDraft | null {
  if (!accountId) return null;
  try { return parseDraft(JSON.parse(localStorage.getItem(key(accountId,course)) || 'null'),course); }
  catch { return null; }
}
export function saveDraft(accountId: string | null, draft: PlacementDraft): boolean {
  if (!accountId) return false;
  try { localStorage.setItem(key(accountId,draft.course),JSON.stringify(draft)); return true; }
  catch { return false; }
}
export function clearDraft(accountId: string | null, course: PlacementCourse, id: string): boolean {
  if (!accountId) return false;
  try {
    const existing = parseDraft(JSON.parse(localStorage.getItem(key(accountId,course)) || 'null'),course);
    // Don't remove a different attempt started in another tab.
    if (existing && existing.id === id) localStorage.removeItem(key(accountId,course));
    return true;
  } catch { return false; }
}

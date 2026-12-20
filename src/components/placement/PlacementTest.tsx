import React, { useEffect, useRef, useState } from 'react';
import { LEVELS, type Level, type PlacementCourse, type Skill } from './placementBank';
import {
  prepareStage, finishPlacement, loadPlacement, savePlacement, passed,
  QUESTIONS_PER_STAGE, type PreparedQuestion, type StageScore, type PlacementResult
} from './placementEngine';
import './placement.css';

type Props = {
  uiLanguage: PlacementCourse;
  initialCourse: PlacementCourse;
  userId: string | null;
  hasLevel: (course: PlacementCourse, level: Level) => boolean;
  onOpenCourse: (course: PlacementCourse, level: Level) => void;
  onExit: () => void;
};

const courses = { de: 'Deutsch', en: 'English', fr: 'Français' };
const labels = {
  de: {
    title: 'Dein persönlicher Einstufungstest', intro: 'Finde heraus, auf welcher Stufe du am sinnvollsten weiterlernst.',
    choose: 'Welche Sprache möchtest du testen?', mode: 'A1 bis C2 · 6 Fragen je Stufe',
    instructions: 'Beginne mit den Grundlagen. Bei mindestens 5 richtigen Antworten steigst du zur nächsten Stufe auf. Wähle „Ich weiss es nicht“, wenn du unsicher bist.',
    disclaimer: 'Orientierungstest für Grammatik, Wortschatz und Leseverstehen. Kein offizielles Sprachenzertifikat; Hören, Sprechen und Schreiben werden hier noch nicht geprüft.',
    start: 'Einstufungstest starten', later: 'Später testen', retake: 'Neuen Test starten', last: 'Letzte Empfehlung auf diesem Gerät',
    stage: 'Teststufe', question: 'Frage', of: 'von', next: 'Weiter', finish: 'Ergebnis anzeigen', unsure: 'Ich weiss es nicht',
    exit: 'Test verlassen', confirmExit: 'Test verlassen? Die Antworten dieses laufenden Tests werden nicht gespeichert.',
    result: 'Deine Lernempfehlung', recommended: 'Empfohlener Kurseinstieg',
    explanation: 'Trainiere auf dieser Stufe weiter. Die Empfehlung ist vorläufig und basiert nur auf diesem kurzen Test.',
    highest: 'Höchste bestandene Teststufe', none: 'Noch keine Teststufe bestanden',
    completed: 'Ausgewertete Fragen', band: 'Stufe', score: 'Richtig', status: 'Auswertung',
    pass: 'Bestanden', practice: 'Weiter üben', saved: 'Ergebnis für dein Konto auf diesem Gerät gespeichert.',
    unsaved: 'Ergebnis nicht gespeichert. Du kannst die Empfehlung in dieser Sitzung nutzen.',
    open: 'Empfohlenen Kurs öffnen', browse: 'Verfügbare Kurse ansehen',
    unavailable: 'Für diese Stufe sind derzeit noch keine Lektionen verfügbar. Du kannst die übrigen Kurse ansehen.',
    skills: {grammar:'Grammatik', vocabulary:'Wortschatz', reading:'Leseverstehen'},
  },
  en: {
    title:'Your personal placement test', intro:'Find the most useful level at which to continue learning.',
    choose:'Which language would you like to test?', mode:'A1 to C2 · 6 questions per level',
    instructions:'Start with the basics. At least 5 correct answers unlock the next stage. Choose “I don’t know” if you are unsure.',
    disclaimer:'A screening test for grammar, vocabulary and reading. Not an official language certificate; listening, speaking and writing are not assessed yet.',
    start:'Start placement test', later:'Take the test later', retake:'Start a new test', last:'Last recommendation on this device',
    stage:'Test level', question:'Question', of:'of', next:'Continue', finish:'View result', unsure:'I don’t know',
    exit:'Leave test', confirmExit:'Leave the test? Answers from this unfinished attempt will not be saved.',
    result:'Your learning recommendation', recommended:'Recommended starting course',
    explanation:'Continue learning at this level. The recommendation is provisional and based only on this short test.',
    highest:'Highest test stage passed', none:'No test stage passed yet', completed:'Questions assessed', band:'Level', score:'Correct', status:'Assessment',
    pass:'Passed', practice:'Keep practising', saved:'Result saved for your account on this device.',
    unsaved:'Result not saved. You can use the recommendation in this session.',
    open:'Open recommended course', browse:'Browse available courses',
    unavailable:'Lessons at this level are not available yet. You can browse the other courses.',
    skills:{grammar:'Grammar',vocabulary:'Vocabulary',reading:'Reading'},
  },
  fr: {
    title:'Votre test de positionnement', intro:'Découvrez le niveau le plus adapté pour poursuivre votre apprentissage.',
    choose:'Quelle langue souhaitez-vous tester ?', mode:'A1 à C2 · 6 questions par niveau',
    instructions:'Commencez par les bases. Au moins 5 bonnes réponses permettent de passer au niveau suivant. Choisissez « Je ne sais pas » en cas de doute.',
    disclaimer:'Test indicatif de grammaire, de vocabulaire et de compréhension écrite. Ce n’est pas un certificat officiel ; la compréhension orale, l’expression orale et écrite ne sont pas encore évaluées.',
    start:'Commencer le test', later:'Passer le test plus tard', retake:'Recommencer le test', last:'Dernière recommandation sur cet appareil',
    stage:'Niveau du test', question:'Question', of:'sur', next:'Continuer', finish:'Voir le résultat', unsure:'Je ne sais pas',
    exit:'Quitter le test', confirmExit:'Quitter le test ? Les réponses de cette tentative inachevée ne seront pas enregistrées.',
    result:'Votre recommandation', recommended:'Niveau conseillé pour commencer',
    explanation:'Poursuivez votre apprentissage à ce niveau. Cette recommandation est provisoire et repose uniquement sur ce court test.',
    highest:'Niveau le plus élevé réussi', none:'Aucun niveau réussi pour le moment', completed:'Questions évaluées', band:'Niveau', score:'Réponses justes', status:'Évaluation',
    pass:'Réussi', practice:'Continuer à pratiquer', saved:'Résultat enregistré pour votre compte sur cet appareil.',
    unsaved:'Résultat non enregistré. Vous pouvez utiliser la recommandation pendant cette session.',
    open:'Ouvrir le cours recommandé', browse:'Consulter les cours disponibles',
    unavailable:'Les leçons de ce niveau ne sont pas encore disponibles. Vous pouvez consulter les autres cours.',
    skills:{grammar:'Grammaire',vocabulary:'Vocabulaire',reading:'Compréhension écrite'},
  },
} satisfies Record<PlacementCourse, {skills: Record<Skill, string>; [key: string]: string | Record<Skill,string>}>;

export default function PlacementTest({uiLanguage, initialCourse, userId, hasLevel, onOpenCourse, onExit}: Props) {
  const t = labels[uiLanguage];
  const [course, setCourse] = useState<PlacementCourse>(initialCourse);
  const [phase, setPhase] = useState<'intro'|'test'|'result'>('intro');
  const [stage, setStage] = useState(0);
  const [questions, setQuestions] = useState<PreparedQuestion[]>([]);
  const [position, setPosition] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const [scores, setScores] = useState<StageScore[]>([]);
  const [result, setResult] = useState<PlacementResult | null>(null);
  const [saved, setSaved] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const previous = phase === 'intro' ? loadPlacement(userId, course) : null;
  useEffect(() => { if (phase !== 'intro') heading.current?.focus(); }, [phase, stage, position]);
  const current = questions[position];

  function start() {
    setStage(0); setPosition(0); setCorrect(0); setScores([]); setSelected(null);
    setResult(null); setSaved(false); setQuestions(prepareStage(course, LEVELS[0])); setPhase('test');
  }

  function next(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (phase !== 'test' || selected === null || !current) return;
    const count = correct + (selected === current.correct ? 1 : 0);
    setSelected(null);
    if (position + 1 < QUESTIONS_PER_STAGE) {
      setCorrect(count); setPosition(p => p + 1); return;
    }
    const score: StageScore = {level: LEVELS[stage], correct: count};
    const completed = [...scores, score];
    setScores(completed);
    const final = finishPlacement(course, completed);
    if (final) {
      setResult(final); setSaved(savePlacement(userId, final)); setPhase('result');
    } else if (stage + 1 < LEVELS.length) {
      setStage(s => s + 1); setPosition(0); setCorrect(0);
      setQuestions(prepareStage(course, LEVELS[stage + 1]));
    }
  }

  function leave() {
    if (phase !== 'test' || window.confirm(t.confirmExit)) onExit();
  }

  return <section className="mt-placement" lang={uiLanguage} aria-label={t.title}>
    {phase === 'intro' && <>
      <h1>{t.title}</h1>
      <p className="mt-placement-lead">{t.intro}</p>
      <p className="mt-placement-mode">{t.mode}</p>
      <div className="mt-placement-languages" role="group" aria-label={t.choose}>
        <p>{t.choose}</p>
        <div>{(Object.keys(courses) as PlacementCourse[]).map(c =>
          <button key={c} type="button" lang={c} aria-pressed={course === c} onClick={() => setCourse(c)}>{courses[c]}</button>
        )}</div>
      </div>
      <div className="mt-placement-levels" aria-label="A1 – C2">{LEVELS.map(l => <span key={l}>{l}</span>)}</div>
      <p>{t.instructions}</p>
      <p className="mt-placement-note">{t.disclaimer}</p>
      {previous && <div className="mt-placement-last"><span>{t.last}</span><strong>{previous.recommended}</strong></div>}
      <div className="mt-placement-actions">
        <button type="button" className="mt-placement-primary" onClick={start}>{previous ? t.retake : t.start}</button>
        <button type="button" className="mt-placement-secondary" onClick={leave}>{t.later}</button>
      </div>
    </>}
    {phase === 'test' && current && <>
      <div className="mt-placement-top"><span>{courses[course]} · {t.stage} {LEVELS[stage]}</span><span>{t.question} {position + 1} {t.of} {QUESTIONS_PER_STAGE}</span></div>
      <div className="mt-placement-levels" aria-label="A1 – C2">{LEVELS.map((l,i) => <span key={l} className={i < stage ? 'is-passed' : i === stage ? 'is-current' : ''}>{l}</span>)}</div>
      <progress className="mt-placement-progress" max={QUESTIONS_PER_STAGE} value={position} aria-label={t.question}/>
      <p className="mt-placement-mode">{t.skills[current.skill]}</p>
      <h2 ref={heading} tabIndex={-1} lang={course} className="mt-placement-question">{current.prompt}</h2>
      <form onSubmit={next}>
        <fieldset className="mt-placement-options" aria-labelledby="mt-placement-answer-label">
          <legend id="mt-placement-answer-label" className="mt-placement-sr">{t.question} {position + 1}</legend>
          {current.options.map((option, i) => <label key={i} lang={course} className={selected === i ? 'is-selected' : ''}>
            <input type="radio" name="placement-answer" checked={selected === i} onChange={() => setSelected(i)}/>
            <span>{option}</span>
          </label>)}
          <label className={selected === -1 ? 'is-selected mt-placement-unsure' : 'mt-placement-unsure'}>
            <input type="radio" name="placement-answer" checked={selected === -1} onChange={() => setSelected(-1)}/><span>{t.unsure}</span>
          </label>
        </fieldset>
        <div className="mt-placement-actions">
          <button type="submit" className="mt-placement-primary" disabled={selected === null}>{stage === LEVELS.length - 1 && position === QUESTIONS_PER_STAGE-1 ? t.finish : t.next}</button>
          <button type="button" className="mt-placement-secondary" onClick={leave}>{t.exit}</button>
        </div>
      </form>
    </>}
    {phase === 'result' && result && <>
      <h1 ref={heading} tabIndex={-1}>{t.result}</h1>
      <div className="mt-placement-result">
        <span lang={course}>{courses[course]}</span>
        <strong>{result.recommended}</strong>
        <span>{t.recommended}</span>
      </div>
      <p>{t.explanation}</p>
      <div className="mt-placement-summary">
        <div><span>{t.highest}</span><strong>{result.highestPassed || t.none}</strong></div>
        <div><span>{t.completed}</span><strong>{result.scores.length * QUESTIONS_PER_STAGE}</strong></div>
      </div>
      <table className="mt-placement-table"><thead><tr><th>{t.band}</th><th>{t.score}</th><th>{t.status}</th></tr></thead>
        <tbody>{result.scores.map(s => <tr key={s.level}><th scope="row">{s.level}</th><td>{s.correct}/{QUESTIONS_PER_STAGE}</td><td>{passed(s) ? t.pass : t.practice}</td></tr>)}</tbody>
      </table>
      <p className="mt-placement-note">{t.disclaimer}</p>
      <p role="status" className="mt-placement-save">{saved ? t.saved : t.unsaved}</p>
      {!hasLevel(course,result.recommended) && <p className="mt-placement-note">{t.unavailable}</p>}
      <div className="mt-placement-actions">
        <button type="button" className="mt-placement-primary" onClick={() => onOpenCourse(course,result.recommended)}>{hasLevel(course,result.recommended)?t.open:t.browse}</button>
        <button type="button" className="mt-placement-secondary" onClick={() => setPhase('intro')}>{t.retake}</button>
        <button type="button" className="mt-placement-secondary" onClick={leave}>{t.exit}</button>
      </div>
    </>}
  </section>;
}

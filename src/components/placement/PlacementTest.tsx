import React, { useEffect, useRef, useState } from 'react';
import { LEVELS, type Level, type PlacementCourse, type Skill } from './placementBank';
import {
  passed, QUESTIONS_PER_STAGE, type PlacementResult
} from './placementEngine';
import { advanceDraft, finishDraftEarly, clearDraft, loadDraft, newDraft, saveDraft, type PlacementDraft, type ActiveDraft } from './placementDraft';
import { resultState, type PlacementSnapshot } from './placementProfile';
import { PlacementSyncNotice } from './PlacementRecommendations';
import './placement.css';

type Props = {
  uiLanguage: PlacementCourse;
  initialCourse: PlacementCourse;
  accountId: string | null;
  profile: PlacementSnapshot;
  onComplete: (result: PlacementResult) => void;
  onRetry: () => void;
  hasLevel: (course: PlacementCourse, level: Level) => boolean;
  onOpenCourse: (course: PlacementCourse, level: Level) => void;
  onExit: () => void;
};

const courses = { de: 'Deutsch', en: 'English', fr: 'Français' };
const labels = {
  de: {
    title: 'Dein persönlicher Einstufungstest', intro: 'Finde heraus, auf welcher Stufe du am sinnvollsten weiterlernst.',
    choose: 'Welche Sprache möchtest du testen?', mode: 'A1 bis C2 · 6 Fragen je Stufe',
    instructions: 'Beginne mit den Grundlagen. Bei mindestens 5 richtigen Antworten steigst du zur nächsten Stufe auf. Mit weniger als 5 richtigen Antworten oder nach C2 endet der Test automatisch. Wähle „Ich weiss es nicht“, wenn du unsicher bist.',
    disclaimer: 'Orientierungstest für Grammatik, Wortschatz und Leseverstehen. Kein offizielles Sprachenzertifikat; Hören, Sprechen und Schreiben werden hier noch nicht geprüft.',
    start: 'Einstufungstest starten', later: 'Später testen', retake: 'Neuen Test starten', last: 'Letzte Lernempfehlung',
    stage: 'Teststufe', question: 'Frage', of: 'von', next: 'Weiter', finish: 'Ergebnis anzeigen', unsure: 'Ich weiss es nicht',
    exit: 'Zur Startseite', confirmExit: 'Diesen laufenden Test wirklich verwerfen? Deine bisherigen Antworten gehen verloren.',
    pause:'Speichern und später fortsetzen', resume:'Test fortsetzen', cancelDraft:'Test verwerfen', newTest:'Neuen Test starten',
    draftTitle:'Gespeicherter Test auf diesem Gerät', draftPassed:'Höchste bestandene Stufe', draftSaved:'Testfortschritt auf diesem Gerät gespeichert.',
    draftInfo:'Du kannst jederzeit pausieren oder nach einer bestandenen Stufe den Test abschliessen. Ergebnisse werden nach Abschluss mit deinem Konto synchronisiert.',
    finishEarly:'Test abschliessen', earlyConfirm:'Den Test mit den bereits bestandenen Stufen abschliessen? Antworten der noch nicht ausgewerteten Stufe zählen nicht zum Ergebnis.',
    earlyNote:'Vorzeitig abgeschlossen. Nur vollständig ausgewertete Stufen zählen. Die empfohlene Einstiegsstufe wurde noch nicht vollständig geprüft.',
    earlyHighest:'Bestandene Stufe behalten', earlyUnavailable:'Schliesse zuerst mindestens eine Stufe erfolgreich ab.',
    draftError:'Testfortschritt konnte nicht auf diesem Gerät gespeichert werden. Bleibe auf dieser Seite und versuche es erneut.',
    stageFinish:'Stufe auswerten', retrySave:'Ergebnis erneut speichern', viewSaved:'Gespeichertes Ergebnis anzeigen',
    result: 'Deine Lernempfehlung', recommended: 'Empfohlener Kurseinstieg',
    explanation: 'Trainiere auf dieser Stufe weiter. Die Empfehlung ist vorläufig und basiert nur auf diesem kurzen Test.',
    highest: 'Höchste bestandene Teststufe', none: 'Noch keine Teststufe bestanden',
    completed: 'Ausgewertete Fragen', band: 'Stufe', score: 'Richtig', status: 'Auswertung',
    pass: 'Bestanden', practice: 'Weiter üben', saved: 'Ergebnis mit deinem Konto synchronisiert.',
    pending: 'Ergebnis auf diesem Gerät gespeichert. Die Cloud-Synchronisierung steht noch aus.',
    unsaved: 'Dieses Ergebnis ist noch nicht sicher gespeichert. Bitte erneut synchronisieren, bevor du das Fenster schliesst.',
    open: 'Empfohlenen Kurs öffnen', browse: 'Verfügbare Kurse ansehen',
    unavailable: 'Für diese Stufe sind derzeit noch keine Lektionen verfügbar. Du kannst die übrigen Kurse ansehen.',
    skills: {grammar:'Grammatik', vocabulary:'Wortschatz', reading:'Leseverstehen'},
  },
  en: {
    title:'Your personal placement test', intro:'Find the most useful level at which to continue learning.',
    choose:'Which language would you like to test?', mode:'A1 to C2 · 6 questions per level',
    instructions:'Start with the basics. At least 5 correct answers unlock the next stage. The test finishes automatically with fewer than 5 correct answers, or after C2. Choose “I don’t know” if you are unsure.',
    disclaimer:'A screening test for grammar, vocabulary and reading. Not an official language certificate; listening, speaking and writing are not assessed yet.',
    start:'Start placement test', later:'Take the test later', retake:'Start a new test', last:'Latest learning recommendation',
    stage:'Test level', question:'Question', of:'of', next:'Continue', finish:'View result', unsure:'I don’t know',
    exit:'Back to home', confirmExit:'Discard this unfinished test? Your answers so far will be lost.',
    pause:'Save and continue later', resume:'Resume test', cancelDraft:'Discard test', newTest:'Start a new test',
    draftTitle:'Saved test on this device', draftPassed:'Highest stage passed', draftSaved:'Test progress saved on this device.',
    draftInfo:'You can pause at any time or finish after passing a stage. Results sync with your account after completion.',
    finishEarly:'Finish test', earlyConfirm:'Finish using the stages already passed? Answers from the unfinished stage will not count toward your result.',
    earlyNote:'Finished early. Only fully assessed stages count. The recommended starting level has not yet been fully assessed.',
    earlyHighest:'Keep your passed level', earlyUnavailable:'Complete and pass at least one stage first.',
    draftError:'Test progress could not be saved on this device. Stay on this page and try again.',
    stageFinish:'Assess this stage', retrySave:'Save result again', viewSaved:'View saved result',
    result:'Your learning recommendation', recommended:'Recommended starting course',
    explanation:'Continue learning at this level. The recommendation is provisional and based only on this short test.',
    highest:'Highest test stage passed', none:'No test stage passed yet', completed:'Questions assessed', band:'Level', score:'Correct', status:'Assessment',
    pass:'Passed', practice:'Keep practising', saved:'Result synced with your account.',
    pending:'Result saved on this device. Cloud synchronization is pending.',
    unsaved:'This result is not yet safely stored. Please retry before closing this window.',
    open:'Open recommended course', browse:'Browse available courses',
    unavailable:'Lessons at this level are not available yet. You can browse the other courses.',
    skills:{grammar:'Grammar',vocabulary:'Vocabulary',reading:'Reading'},
  },
  fr: {
    title:'Votre test de positionnement', intro:'Découvrez le niveau le plus adapté pour poursuivre votre apprentissage.',
    choose:'Quelle langue souhaitez-vous tester ?', mode:'A1 à C2 · 6 questions par niveau',
    instructions:'Commencez par les bases. Au moins 5 bonnes réponses permettent de passer au niveau suivant. Le test se termine automatiquement avec moins de 5 bonnes réponses, ou après C2. Choisissez « Je ne sais pas » en cas de doute.',
    disclaimer:'Test indicatif de grammaire, de vocabulaire et de compréhension écrite. Ce n’est pas un certificat officiel ; la compréhension orale, l’expression orale et écrite ne sont pas encore évaluées.',
    start:'Commencer le test', later:'Passer le test plus tard', retake:'Recommencer le test', last:'Dernière recommandation',
    stage:'Niveau du test', question:'Question', of:'sur', next:'Continuer', finish:'Voir le résultat', unsure:'Je ne sais pas',
    exit:'Retour à l’accueil', confirmExit:'Abandonner ce test en cours ? Vos réponses seront perdues.',
    pause:'Enregistrer et reprendre plus tard', resume:'Reprendre le test', cancelDraft:'Abandonner le test', newTest:'Commencer un nouveau test',
    draftTitle:'Test enregistré sur cet appareil', draftPassed:'Niveau réussi le plus élevé', draftSaved:'Progression du test enregistrée sur cet appareil.',
    draftInfo:'Vous pouvez faire une pause à tout moment ou terminer après avoir réussi un niveau. Les résultats sont synchronisés à la fin du test.',
    finishEarly:'Terminer le test', earlyConfirm:'Terminer le test avec les niveaux déjà réussis ? Les réponses du niveau non terminé ne seront pas comptabilisées.',
    earlyNote:'Test terminé avant la fin. Seuls les niveaux entièrement évalués sont pris en compte. Le niveau de départ conseillé n’a pas encore été entièrement évalué.',
    earlyHighest:'Conserver le niveau réussi', earlyUnavailable:'Terminez et réussissez au moins un niveau.',
    draftError:'Impossible d’enregistrer la progression sur cet appareil. Restez sur cette page et réessayez.',
    stageFinish:'Évaluer ce niveau', retrySave:'Enregistrer à nouveau', viewSaved:'Voir le résultat enregistré',
    result:'Votre recommandation', recommended:'Niveau conseillé pour commencer',
    explanation:'Poursuivez votre apprentissage à ce niveau. Cette recommandation est provisoire et repose uniquement sur ce court test.',
    highest:'Niveau le plus élevé réussi', none:'Aucun niveau réussi pour le moment', completed:'Questions évaluées', band:'Niveau', score:'Réponses justes', status:'Évaluation',
    pass:'Réussi', practice:'Continuer à pratiquer', saved:'Résultat synchronisé avec votre compte.',
    pending:'Résultat enregistré sur cet appareil. Synchronisation en attente.',
    unsaved:'Ce résultat n’est pas encore sauvegardé de façon fiable. Réessayez avant de fermer cette fenêtre.',
    open:'Ouvrir le cours recommandé', browse:'Consulter les cours disponibles',
    unavailable:'Les leçons de ce niveau ne sont pas encore disponibles. Vous pouvez consulter les autres cours.',
    skills:{grammar:'Grammaire',vocabulary:'Vocabulaire',reading:'Compréhension écrite'},
  },
} satisfies Record<PlacementCourse, {skills: Record<Skill, string>; [key: string]: string | Record<Skill,string>}>;

export default function PlacementTest({uiLanguage, initialCourse, accountId, profile, onComplete, onRetry, hasLevel, onOpenCourse, onExit}: Props) {
  const t = labels[uiLanguage];
  const [course, setCourse] = useState<PlacementCourse>(initialCourse);
  const [phase, setPhase] = useState<'intro'|'test'|'result'>('intro');
  const [draft, setDraft] = useState<PlacementDraft | null>(null);
  const [savedLocally,setSavedLocally] = useState(true);
  const [,setRevision] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const active = draft?.kind === 'active' ? draft : null;
  const result = draft?.kind === 'finished' ? draft.result : null;
  const stage = active?.stage ?? 0;
  const position = active?.answers.length ?? 0;
  const selected = active?.selected ?? null;
  const current = active?.questions[position];
  // Longer B1–C2 reading items contain a passage and a separate question.
  const readingParts = current?.skill === 'reading' ? current.prompt.split('\n\n') : [];
  const readingPassage = readingParts.length === 2 ? readingParts[0] : null;
  const questionText = readingPassage ? readingParts[1] : current?.prompt;
  const previous = phase === 'intro' ? profile.latest[course] : null;
  const stored = phase === 'intro' ? loadDraft(accountId,course) : null;
  const resultStatus = result ? resultState(profile,result) : null;
  useEffect(() => { if (phase !== 'intro') heading.current?.focus(); }, [phase, stage, position]);
  useEffect(() => {
    if (draft?.kind === 'finished' && (resultStatus === 'synced' || resultStatus === 'pending')) {
      clearDraft(accountId,draft.course,draft.id);
    }
  }, [accountId,draft,resultStatus]);
  useEffect(() => {
    if (phase !== 'test' || savedLocally) return;
    const warn = (e:BeforeUnloadEvent) => {e.preventDefault(); e.returnValue = '';};
    window.addEventListener('beforeunload',warn);
    return () => window.removeEventListener('beforeunload',warn);
  }, [phase,savedLocally]);
  useEffect(() => {
    // React re-renders the resume card when another tab updates its stored draft.
    const changed = (e:StorageEvent) => {
      if (e.key?.startsWith('mt-placement-draft:')) setRevision(v=>v+1);
    };
    window.addEventListener('storage',changed);
    return () => window.removeEventListener('storage',changed);
  }, []);

  function persist(next: PlacementDraft) {
    setDraft(next);
    const ok = saveDraft(accountId,next);
    setSavedLocally(ok);
    return ok;
  }
  function start() {
    if (stored && !window.confirm(t.confirmExit)) return;
    persist(newDraft(course));
    setPhase('test');
  }
  function resume() {
    const existing = loadDraft(accountId,course);
    if (!existing) {setRevision(v=>v+1);return;}
    setDraft(existing);setSavedLocally(true);
    if (existing.kind === 'finished') {
      // Same result and timestamp on reload; the V13.2 transport deduplicates it.
      if (resultState(profile,existing.result) === 'unsaved') onComplete(existing.result);
      setPhase('result');
    } else setPhase('test');
  }
  function select(choice:number) {
    if (active) persist({...active,selected:choice});
  }
  function next(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (phase !== 'test' || !active || active.selected === null) return;
    const updated = advanceDraft(active);
    persist(updated);
    if (updated.kind === 'finished') {
      onComplete(updated.result);
      setPhase('result');
    }
  }
  function finishEarly() {
    // Read the visible active draft, or reload the saved draft when on the intro.
    const source = phase === 'test' ? active : loadDraft(accountId,course);
    if (!source || source.kind !== 'active' || source.scores.length === 0) return;
    if (!window.confirm(t.earlyConfirm)) return;
    const completed = finishDraftEarly(source);
    if (!completed) return;
    persist(completed);
    onComplete(completed.result);
    setPhase('result');
  }
  function pause() {
    if (active && persist(active)) onExit();
  }
  function discard() {
    const existing = phase === 'test' ? active : stored;
    if (!existing || !window.confirm(t.confirmExit)) return;
    if (!clearDraft(accountId,course,existing.id)) {
      setSavedLocally(false);
      return;
    }
    setDraft(null);setSavedLocally(true);setPhase('intro');setRevision(v=>v+1);
  }
  function leave() { onExit(); }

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
      <p>{t.draftInfo}</p>
      <p className="mt-placement-note">{t.disclaimer}</p>
      <PlacementSyncNotice language={uiLanguage} profile={profile} onRetry={onRetry}/>
      {previous && <div className="mt-placement-last"><span>{t.last}</span><strong>{previous.recommended}</strong></div>}
      {stored?.kind === 'active' && <div className="mt-placement-draft">
        <strong>{t.draftTitle}</strong>
        <span>{t.stage} {LEVELS[stored.stage]} · {t.question} {stored.answers.length + 1} {t.of} {QUESTIONS_PER_STAGE}</span>
        <small>{t.draftPassed}: {stored.scores.length ? stored.scores[stored.scores.length-1].level : t.none}</small>
      </div>}
      {!savedLocally && <p role="alert" className="mt-placement-draft-error">{t.draftError}</p>}
      <div className="mt-placement-actions">
        {stored ? <button type="button" className="mt-placement-primary" onClick={resume}>{stored.kind === 'active' ? t.resume : t.viewSaved}</button> :
          <button type="button" className="mt-placement-primary" onClick={start}>{previous ? t.retake : t.start}</button>}
        {stored?.kind === 'active' && stored.scores.length > 0 && <button type="button" className="mt-placement-secondary mt-placement-finish" onClick={finishEarly}>{t.finishEarly}</button>}
        {stored?.kind === 'active' && <button type="button" className="mt-placement-secondary" onClick={discard}>{t.cancelDraft}</button>}
        <button type="button" className="mt-placement-secondary" onClick={leave}>{t.later}</button>
      </div>
    </>}
    {phase === 'test' && current && <>
      <div className="mt-placement-top"><span>{courses[course]} · {t.stage} {LEVELS[stage]}</span><span>{t.question} {position + 1} {t.of} {QUESTIONS_PER_STAGE}</span></div>
      <div className="mt-placement-levels" aria-label="A1 – C2">{LEVELS.map((l,i) => <span key={l} className={i < stage ? 'is-passed' : i === stage ? 'is-current' : ''}>{l}</span>)}</div>
      <progress className="mt-placement-progress" max={QUESTIONS_PER_STAGE} value={position} aria-label={t.question}/>
      <p className="mt-placement-mode">{t.skills[current.skill]}</p>
      <h2 ref={heading} tabIndex={-1} lang={course} className="mt-placement-question">{questionText}</h2>
      {readingPassage && <div className="mt-placement-reading-passage" lang={course}>{readingPassage}</div>}
      <form onSubmit={next}>
        <fieldset className="mt-placement-options" aria-labelledby="mt-placement-answer-label">
          <legend id="mt-placement-answer-label" className="mt-placement-sr">{t.question} {position + 1}</legend>
          {current.options.map((option, i) => <label key={i} lang={course} className={selected === i ? 'is-selected' : ''}>
            <input type="radio" name="placement-answer" checked={selected === i} onChange={() => select(i)}/>
            <span>{option}</span>
          </label>)}
          <label className={selected === -1 ? 'is-selected mt-placement-unsure' : 'mt-placement-unsure'}>
            <input type="radio" name="placement-answer" checked={selected === -1} onChange={() => select(-1)}/><span>{t.unsure}</span>
          </label>
        </fieldset>
        <div className="mt-placement-actions">
          <button type="submit" className="mt-placement-primary" disabled={selected === null}>{position === QUESTIONS_PER_STAGE-1 ? t.stageFinish : t.next}</button>
          <button type="button" className="mt-placement-secondary" onClick={pause}>{t.pause}</button>
          {active && active.scores.length > 0 && <button type="button" className="mt-placement-secondary mt-placement-finish" onClick={finishEarly}>{t.finishEarly}</button>}
          <button type="button" className="mt-placement-secondary mt-placement-discard" onClick={discard}>{t.cancelDraft}</button>
        </div>
        {active && active.scores.length === 0 && <p className="mt-placement-save">{t.earlyUnavailable}</p>}
        <p role="status" className={savedLocally ? 'mt-placement-save' : 'mt-placement-draft-error'}>{savedLocally ? t.draftSaved : t.draftError}</p>
      </form>
    </>}
    {phase === 'result' && result && <>
      <h1 ref={heading} tabIndex={-1}>{t.result}</h1>
      <div className="mt-placement-result">
        <span lang={course}>{courses[course]}</span>
        <strong>{result.recommended}</strong>
        <span>{t.recommended}</span>
      </div>
      <p>{result.completion === 'early' ? t.earlyNote : t.explanation}</p>
      <div className="mt-placement-summary">
        <div><span>{t.highest}</span><strong>{result.highestPassed || t.none}</strong></div>
        <div><span>{t.completed}</span><strong>{result.scores.length * QUESTIONS_PER_STAGE}</strong></div>
      </div>
      <table className="mt-placement-table"><thead><tr><th>{t.band}</th><th>{t.score}</th><th>{t.status}</th></tr></thead>
        <tbody>{result.scores.map(s => <tr key={s.level}><th scope="row">{s.level}</th><td>{s.correct}/{QUESTIONS_PER_STAGE}</td><td>{passed(s) ? t.pass : t.practice}</td></tr>)}</tbody>
      </table>
      <p className="mt-placement-note">{t.disclaimer}</p>
      <p role="status" className="mt-placement-save">{resultState(profile, result) === 'synced' ? t.saved : resultState(profile, result) === 'pending' ? t.pending : t.unsaved}</p>
      {resultStatus === 'unsaved' && <button type="button" className="mt-placement-secondary" onClick={() => onComplete(result)}>{t.retrySave}</button>}
      <PlacementSyncNotice language={uiLanguage} profile={profile} onRetry={onRetry}/>
      {!hasLevel(course,result.recommended) && <p className="mt-placement-note">{t.unavailable}</p>}
      <div className="mt-placement-actions">
        <button type="button" className="mt-placement-primary" onClick={() => onOpenCourse(course,result.recommended)}>{hasLevel(course,result.recommended)?t.open:t.browse}</button>
        <button type="button" className="mt-placement-secondary" onClick={() => {setPhase('intro');setDraft(null);setSavedLocally(true);}}>{t.retake}</button>
        <button type="button" className="mt-placement-secondary" onClick={leave}>{t.exit}</button>
      </div>
    </>}
  </section>;
}

import { getCurrentUserId, loadLessonProgress, saveLessonProgress, resetLessonProgress } from "./lib/cloudSync";
import { AccountControl, BrandGlobe, useAccountId } from "./auth/AuthGate";
import { makeUtterance } from "./audio/voiceEngine";
import AudioSettings from "./audio/AudioSettings";
import React, { lazy, useState, useEffect, useRef } from "react";
import { copy, lessons, type Lang } from "./content";
import "./style.css";
import "./platformShell.css";
import "./components/placement/placement.css";
import { languages, levels, targets, names, topics, type Course } from './courses/catalog';
import { extra } from './components/extra';
import { foundationCatalog as allFoundation, advancedCatalog as advancedLessons } from './courses/lessonCatalog';
import { foundationViews, advancedViews } from './components/lazyLessonViews';
import LazyPageBoundary from './components/LazyPageBoundary';
import { loadDraft } from './components/placement/placementDraft';
import type { Level } from './components/placement/placementBank';
import { usePlacementProfile } from './components/placement/usePlacementProfile';
import { PlacementRecommendation, PlacementSyncNotice, recommendationsCopy } from './components/placement/PlacementRecommendations';

const PlacementTest = lazy(()=>import('./components/placement/PlacementTest'));
const activeLessons = lessons.filter(
  l => l.level !== 'A1'
);

const availableLessons = [
  ...activeLessons,
  ...allFoundation,
  ...advancedLessons
];
function read<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem(key) || "null") ?? fallback;
  } catch {
    return fallback;
  }
}
function save(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* private browsing */
  }
}
function App() {
  const [lang, setLang] = useState<Lang>(() => {
    const l = read<Lang>("mt-lang", "de");
    return l === "fr" || l === "en" ? l : "de";
  });
  const accountId = useAccountId();
  const placement = usePlacementProfile(accountId);
  const pc = recommendationsCopy[lang];
  const [page, setPage] = useState("home");
  const [done, setDone] = useState<string[]>([]);
  const [syncState, setSyncState] = useState<'loading' | 'ready' | 'saving' | 'error'>('loading');
  const [reload, setReload] = useState(0);
  const owner = useRef<string | null>(null);
  const busySync = useRef(false);
  const mounted = useRef(false);
  useEffect(() => {
    mounted.current = true;
    let cancelled = false;
    owner.current = null;
    setSyncState('loading');
    setDone([]);
    void (async () => {
      try {
        const id = await getCurrentUserId();
        const ids = await loadLessonProgress(id);
        if (cancelled) return;
        owner.current = id;
        setDone(ids);
        setSyncState('ready');
      } catch {
        if (!cancelled) setSyncState('error');
      }
    })();
    return () => { cancelled = true; mounted.current = false; owner.current = null; };
  }, [reload]);
  async function changeProgress(lessonId?: string) {
    const id = owner.current;
    if (!id || busySync.current || syncState !== 'ready') return;
    busySync.current = true;
    setSyncState('saving');
    try {
      if (lessonId === undefined) await resetLessonProgress(id);
      else await saveLessonProgress(lessonId, id);
      const ids = await loadLessonProgress(id);
      if (mounted.current && owner.current === id) {
        setDone(ids);
        setSyncState('ready');
      }
    } catch {
      if (mounted.current && owner.current === id) setSyncState('error');
    } finally { busySync.current = false; }
  }
  const [selected, setSelected] = useState<number | null>(null);
  const [audio, setAudio] = useState(false);
  const t = copy[lang];
  const e = extra[lang];
  // This indicator follows only the existing lesson-progress synchronization state.
  const syncCopy = ({
    de: {
      loading: ['Lädt…', 'Lektionsfortschritt wird geladen…'],
      ready: ['Synchronisiert', 'Lektionsfortschritt synchronisiert'],
      saving: ['Speichert…', 'Lektionsfortschritt wird gespeichert…'],
      error: ['Sync-Fehler', 'Lektionsfortschritt konnte nicht synchronisiert werden. Bitte erneut laden und falls nötig die Lektion wiederholen.'],
    },
    en: {
      loading: ['Loading…', 'Loading lesson progress…'],
      ready: ['Synced', 'Lesson progress synced'],
      saving: ['Saving…', 'Saving lesson progress…'],
      error: ['Sync error', 'Lesson progress sync failed. Reload and repeat the lesson if needed.'],
    },
    fr: {
      loading: ['Chargement…', 'Chargement de la progression des leçons…'],
      ready: ['Synchronisé', 'Progression des leçons synchronisée'],
      saving: ['Enregistrement…', 'Enregistrement de la progression des leçons…'],
      error: ['Erreur sync', 'Échec de synchronisation des leçons. Rechargez et répétez la leçon si nécessaire.'],
    },
  })[lang][syncState];
  const [dark, setDark] = useState(() => read('mt-dark', false));
  const [goal, setGoal] = useState(() => read('mt-goal', 90));
  const [course, setCourse] = useState<Course>('de');
  const [filter, setFilter] = useState('all');
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light'; save('mt-dark', dark); }, [dark]);
  useEffect(() => save('mt-goal', goal), [goal]);
  const advancedLesson = advancedLessons.find(l=>l.id===page);
  const fullLesson = allFoundation.find(l=>l.id===page);
  const AdvancedView = advancedLesson ? advancedViews[advancedLesson.course] : null;
  const FoundationView = fullLesson ? foundationViews[fullLesson.source] : null;
  const lesson = lessons.find((l) => l.id === page);
  useEffect(() => {
    document.documentElement.lang = lang;
    save("mt-lang", lang);
  }, [lang]);

  function go(p: string) {
    if (busySync.current) return;
    setPage(p);
    setSelected(null);
    setAudio(false);
    window.scrollTo(0, 0);
  }
  function speak() {
    if (!lesson || !("speechSynthesis" in window)) {
      setAudio(true);
      return;
    }
    const audioCourse =
      lesson.course === "fr" ? "fr" :
      lesson.course === "en" ? "en" : "de";

    const u = makeUtterance(lesson.phrase, audioCourse);
    u.onerror = e => { if(e.error !== "canceled" && e.error !== "interrupted") setAudio(true); };
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  }
  function hasPlacementLevel(c: Course, level: Level) {
    return level === 'A1' ? allFoundation.some(l => l.course === c) : (activeLessons.some(l => l.course === c && l.level === level) || advancedLessons.some(l => l.course === c && l.level === level));
  }
  function openRecommendedCourse(c: Course, level: Level) {
    setCourse(c);
    setFilter(hasPlacementLevel(c, level) ? level : 'all');
    go('courses');
  }
  function paths() {
    return <div className="paths">{languages.map(c => {
      const items = availableLessons.filter(
         l => l.course === c
     );
      const result = placement.latest[c];
      const draft = loadDraft(accountId,c);
      const recommendedAvailable = result && hasPlacementLevel(c, result.recommended);
      return <article className="tile mt-learning-path" key={c}>
        <span className="flag">{c.toUpperCase()}</span><span className="level">A1 – C2</span>
        <h2>{names[lang][c]}</h2><p>340 · {e.planned} / {items.length} · {e.available}</p>
        <progress max={items.length} value={items.filter(l => done.includes(l.id)).length}/>
        <PlacementRecommendation language={lang} profile={placement} result={result} draft={draft} available={level => hasPlacementLevel(c,level)}/>
        <div className="mt-path-actions">
          <button className="primary" onClick={() => {
            if (result && recommendedAvailable) openRecommendedCourse(c,result.recommended);
            else {setCourse(c);setFilter('all');go('courses');}
          }}>{recommendedAvailable ? pc.open : result ? pc.browse : t.start} →</button>
          {recommendedAvailable && <button className="secondary" onClick={()=>{setCourse(c);setFilter('all');go('courses');}}>{pc.browse}</button>}
          <button className="secondary" onClick={() => {setCourse(c); go('test');}}>{draft ? (draft.kind === 'active' ? pc.resume : pc.viewResult) : result ? pc.retake : pc.test}</button>
        </div>
      </article>;
    })}</div>;
  }
  function catalog() {
    return <><div className="tabs">{languages.map(c => <button key={c} aria-pressed={course===c} onClick={()=>{setCourse(c);setFilter('all');}}>{names[lang][c]}</button>)}</div>
      <select aria-label={e.all} value={filter} onChange={ev=>setFilter(ev.target.value)}><option value="all">{e.all}</option>{levels.map(l=><option key={l}>{l}</option>)}</select>
      <div className="paths">{levels.map((level,i)=>{
        if(filter!=='all' && filter!==level) return null;
        const items = activeLessons.filter(
       l => l.course === course && l.level === level
      );
        const full=level==='A1'?allFoundation.filter(l=>l.course===course):advancedLessons.filter(l=>l.course===course&&l.level===level);
        return <article className="tile" key={level}><span className="flag">{level}</span><h2>{topics[course][i]}</h2><p>{targets[i]} · {e.planned} / {items.length+full.length} · {e.available}</p>
        <div className="lessonlist">{full.map(l=><button key={l.id} onClick={()=>go(l.id)}>{done.includes(l.id)?'✓ ':''}{l.title} →</button>)}{items.length ? items.map(l=><button key={l.id} onClick={()=>go(l.id)}>{done.includes(l.id)?'✓ ':''}{l.title} →</button>):full.length?null:<p>{e.empty}</p>}</div></article>;
      })}</div></>;
  }
  return (
    <>
      <header className="mt-main-header">
        <button type="button" className="brand mt-header-brand" onClick={() => go("home")}>
          <span className="mt-header-globe" aria-hidden="true"><BrandGlobe /></span>
          <span className="mt-header-wordmark">
            MichaelTech<small>LANGUAGE ACADEMY</small>
          </span>
        </button>
        <nav>
          {(["home", "courses", "dashboard"] as const).map((p) => (
            <button
              key={p}
              aria-current={page === p ? "page" : undefined}
              onClick={() => go(p)}
            >
              {t[p]}
            </button>
          ))}
        </nav>
        <div className="mt-header-tools">
        <div className="mt-cloud-status" data-state={syncState} role="status" aria-live="polite" title={syncCopy[1]}>
          <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 18a5 5 0 1 1 .8-9.94 6 6 0 0 1 11.37 2.17A4 4 0 0 1 19 18H7Z"/>
          </svg>
          <span className="mt-cloud-symbol" aria-hidden="true">{syncState === 'ready' ? '✓' : syncState === 'error' ? '!' : '…'}</span>
          <span className="mt-cloud-short" aria-hidden="true">{syncCopy[0]}</span>
          <span className="mt-shell-sr">{syncCopy[1]}</span>
        </div>
        <AudioSettings lang={lang} onLanguageChange={setLang} />
        <button className="secondary" aria-label={e.theme} onClick={()=>setDark(!dark)}>{dark?"☀":"☾"}</button>
        <AccountControl language={lang} onLanguageChange={setLang} dark={dark} onThemeChange={()=>setDark(v=>!v)} onLearning={()=>go("dashboard")} />
        </div>
      </header>
      <main>
        {syncState === 'error' && <div className="mt-cloud-error">
          <p>{syncCopy[1]}</p>
          <button type="button" className="secondary" onClick={()=>{setReload(v=>v+1);go('courses');}}>{({de:'Erneut laden',en:'Reload',fr:'Recharger'})[lang]}</button>
        </div>}

        {page === "home" && (
          <>
            <section className="hero">
              <div>
                <span className="kicker">{t.eyebrow}</span>
                <h1>{t.headline}</h1>
                <p>{t.intro}</p>
                <button className="primary" onClick={() => go("courses")}>
                  {t.start} →
                </button>
                <button className="secondary" onClick={()=>go("test")}>{pc.test}</button>
              </div>
              <aside>
                <span>DE / EN / FR</span>
                <strong>{goal}</strong>
                <p>{t.daily}</p>
                <div className="rule" />
                Learn. Master. Inspire.
              </aside>
            </section>
            <h2 className="sectiontitle">{t.explore}</h2>
            <PlacementSyncNotice language={lang} profile={placement} onRetry={placement.retry}/>
            {paths()}
            <section className="tile"><h2>{e.skills}</h2><p>{e.skillList}</p><p>3 · A1–C2 · 1'020 {e.planned} / {availableLessons.length} {e.available}</p></section>
          </>
        )}
        {page === "courses" && (
          <>
            <h1>{t.choose}</h1>
            {catalog()}
          </>
        )}
        {page === "dashboard" && (
          <>
            <h1>{t.progress}</h1>
            <div className="stats">
              <article>
                <strong>
                {availableLessons.filter(
                  l => done.includes(l.id)
                ).length}/{availableLessons.length}
              </strong>
                {t.completed}
              </article>
              <article>
                <strong>{goal}</strong>
                {t.daily}
              </article>
              <article>
                <strong>A1 – C2</strong>
                {t.goal}
              </article>
            </div>
            <article className="tile"><h2>{e.plan}</h2><label>{e.goal} <input type="number" min="15" max="240" step="15" value={goal} onChange={ev=>{const n=Number(ev.target.value);if(n>=15&&n<=240)setGoal(n);}}/></label><p>{e.planText}</p><h3>{e.skills}</h3><p>{e.skillList}</p></article>
            <h2 className="sectiontitle">{pc.title}</h2>
            <p>{pc.intro}</p>
            <PlacementSyncNotice language={lang} profile={placement} onRetry={placement.retry}/>
            {paths()}
            <p className="mt-placement-advisory">{pc.advisory}</p>
            <button
              className="secondary"
              onClick={() => {
                if (syncState === "ready" && window.confirm(t.confirm)) void changeProgress();
              }}
            >
              {t.reset}
            </button>
          </>
        )}
        {page === 'test' && <LazyPageBoundary key={`test:${accountId}:${course}`} language={lang} onBack={()=>go('home')}><PlacementTest
          uiLanguage={lang}
          initialCourse={course}
          accountId={accountId}
          profile={placement}
          onComplete={placement.submit}
          onRetry={placement.retry}
          hasLevel={hasPlacementLevel}
          onOpenCourse={openRecommendedCourse}
          onExit={() => go('home')}
        /></LazyPageBoundary>}
        {advancedLesson && AdvancedView && owner.current && (syncState === "ready" || syncState === "saving") &&
          <LazyPageBoundary key={`${owner.current}:${advancedLesson.id}`} language={lang} onBack={()=>go("courses")}>
            <AdvancedView userId={owner.current} lessonId={advancedLesson.id} onBack={()=>go("courses")} onComplete={()=>void changeProgress(advancedLesson.id)}/>
          </LazyPageBoundary>}
        {fullLesson && FoundationView && owner.current && (syncState === "ready" || syncState === "saving") &&
          <LazyPageBoundary key={`${owner.current}:${fullLesson.id}`} language={lang} onBack={()=>go("courses")}>
            <FoundationView userId={owner.current} lessonId={fullLesson.id} onBack={()=>go("courses")} onComplete={()=>void changeProgress(fullLesson.id)}/>
          </LazyPageBoundary>}
        {lesson && (syncState === "ready" || syncState === "saving") && (
          <article className="lesson">
            <span className="level">
              {lesson.level} · {t.lesson}
            </span>
            <h1>{lesson.title}</h1>
            <blockquote lang={lesson.course}>{lesson.phrase}</blockquote>
            <button className="secondary" onClick={speak}>
              ▶ {t.listen}
            </button>
            {audio && <p role="status">{t.audio}</p>}
            <p>{lesson.explanation}</p>
            <hr />
            <h2>{lesson.question}</h2>
            <p>{t.answer}</p>
            {lesson.options.map((o, i) => (
              <button
                key={o}
                className={
                  "option " +
                  (selected === i
                    ? i === lesson.correct
                      ? "good"
                      : "bad"
                    : "")
                }
                disabled={selected === lesson.correct || syncState !== "ready"}
                onClick={() => {
                  setSelected(i);
                  if (i === lesson.correct)
                    void changeProgress(lesson.id);
                }}
              >
                {o}
              </button>
            ))}
            <p role="status">
              {selected === null
                ? ""
                : selected === lesson.correct
                  ? t.correct
                  : t.wrong}
            </p>
            <button className="primary" onClick={() => go("courses")}>
              {t.next}
            </button>
          </article>
        )}
      </main>
      <footer className="mt-platform-footer">© 2026 MichaelTech Language Academy</footer>
    </>
  );
}
export default App;

import { AccountControl } from "./auth/AuthGate";
import { makeUtterance } from "./audio/voiceEngine";
import AudioSettings from "./audio/AudioSettings";
import React, { useState, useEffect } from "react";
import { copy, lessons, type Lang } from "./content";
import "./style.css";
import { languages, levels, targets, names, topics, type Course } from './courses/catalog';
import { extra } from './components/extra';
import { foundation } from './courses/foundation';
import { foundation2 } from './courses/foundation2';
import { foundation3 } from "./courses/foundation3";
import FoundationViewer from './components/FoundationViewer';

const allFoundation = [
  ...foundation,
  ...foundation2,
  ...foundation3
];
const activeLessons = lessons.filter(
  l => l.level !== 'A1'
);

const availableLessons = [
  ...activeLessons,
  ...allFoundation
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
  const [page, setPage] = useState("home");
  const [done, setDone] = useState<string[]>(() => {
    const d = read<unknown>("mt-done", []);
    return Array.isArray(d)
      ? d.filter(
          (x) => typeof x === "string" && [...lessons, ...allFoundation].some((l) => l.id === x),
        )
      : [];
  });
  const [selected, setSelected] = useState<number | null>(null);
  const [audio, setAudio] = useState(false);
  const t = copy[lang];
  const e = extra[lang];
  const [dark, setDark] = useState(() => read('mt-dark', false));
  const [goal, setGoal] = useState(() => read('mt-goal', 90));
  const [course, setCourse] = useState<Course>('de');
  const [filter, setFilter] = useState('all');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light'; save('mt-dark', dark); }, [dark]);
  useEffect(() => save('mt-goal', goal), [goal]);
  const fullLesson = allFoundation.find(l=>l.id===page);
  const lesson = lessons.find((l) => l.id === page);
  useEffect(() => {
    document.documentElement.lang = lang;
    save("mt-lang", lang);
  }, [lang]);
  useEffect(() => save("mt-done", done), [done]);
  function go(p: string) {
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
  function paths() {
    return <div className="paths">{languages.map(c => {
      const items = availableLessons.filter(
         l => l.course === c
     );
      return <article className="tile" key={c}>
        <span className="flag">{c.toUpperCase()}</span><span className="level">A1 – C2</span>
        <h2>{names[lang][c]}</h2><p>340 · {e.planned} / {items.length} · {e.available}</p>
        <progress max={items.length} value={items.filter(l => done.includes(l.id)).length}/>
        <button className="primary" onClick={() => {setCourse(c); setFilter('all'); go('courses');}}>{t.start} →</button>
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
        const full=level==='A1'?allFoundation.filter(l=>l.course===course):[];
        return <article className="tile" key={level}><span className="flag">{level}</span><h2>{topics[course][i]}</h2><p>{targets[i]} · {e.planned} / {items.length+full.length} · {e.available}</p>
        <div className="lessonlist">{full.map(l=><button key={l.id} onClick={()=>go(l.id)}>{done.includes(l.id)?'✓ ':''}{l.title} →</button>)}{items.length ? items.map(l=><button key={l.id} onClick={()=>go(l.id)}>{done.includes(l.id)?'✓ ':''}{l.title} →</button>):full.length?null:<p>{e.empty}</p>}</div></article>;
      })}</div></>;
  }
  return (
    <>
      <header className="mt-main-header">
        <button className="brand" onClick={() => go("home")}>
          <b className="monogram">M</b>
          <span>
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
        <AudioSettings lang={lang} onLanguageChange={setLang} />
        <button className="secondary" aria-label={e.theme} onClick={()=>setDark(!dark)}>{dark?"☀":"☾"}</button>
        <AccountControl language={lang} onLanguageChange={setLang} dark={dark} onThemeChange={()=>setDark(v=>!v)} onLearning={()=>go("dashboard")} />
        </div>
      </header>
      <main>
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
                <button className="secondary" onClick={()=>go("test")}>{e.test}</button>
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
            {paths()}
            <button
              className="secondary"
              onClick={() => {
                if (window.confirm(t.confirm)) setDone([]);
              }}
            >
              {t.reset}
            </button>
          </>
        )}
        {page === 'test' && <article className="lesson"><h1>{e.test}</h1><p>{e.testNote}</p><div className="tabs">{languages.map(c=><button key={c} aria-pressed={course===c} onClick={()=>{setCourse(c);setAnswers({});}}>{names[lang][c]}</button>)}</div>{lessons.filter(l=>l.course===course).map(l=><section key={l.id}><h3>{l.question}</h3>{l.options.map((o,i)=><button className={'option '+(answers[l.id]===i?'chosen':'')} key={o} onClick={()=>setAnswers(old=>({...old,[l.id]:i}))}>{o}</button>)}</section>)}<p role="status">{e.result}: {lessons.filter(l=>l.course===course && answers[l.id]===l.correct).length}/{lessons.filter(l=>l.course===course).length}</p><button className="secondary" onClick={()=>setAnswers({})}>{t.reset}</button></article>}
        {fullLesson && <FoundationViewer key={fullLesson.id} lesson={fullLesson} onBack={()=>go("courses")} onComplete={()=>setDone(old=>old.includes(fullLesson.id)?old:[...old,fullLesson.id])}/>}
        {lesson && (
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
                disabled={selected === lesson.correct}
                onClick={() => {
                  setSelected(i);
                  if (i === lesson.correct)
                    setDone((old) =>
                      old.includes(lesson.id) ? old : [...old, lesson.id],
                    );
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
      <footer>© 2026 MichaelTech Language Academy · {t.demo}</footer>
    </>
  );
}
export default App;

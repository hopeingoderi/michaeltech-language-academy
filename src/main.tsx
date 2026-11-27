import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { copy, lessons, type Lang } from "./content";
import "./style.css";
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
          (x) => typeof x === "string" && lessons.some((l) => l.id === x),
        )
      : [];
  });
  const [selected, setSelected] = useState<number | null>(null);
  const [audio, setAudio] = useState(false);
  const t = copy[lang];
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
    const u = new SpeechSynthesisUtterance(lesson.phrase);
    u.lang = lesson.course === "de" ? "de-DE" : "fr-FR";
    u.rate = 0.85;
    u.onerror = () => setAudio(true);
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  }
  function paths() {
    return (
      <div className="paths">
        {(["de", "fr"] as const).map((c) => (
          <article className="tile" key={c}>
            <span className="flag">{c === "de" ? "DE" : "FR"}</span>
            <span className="level">{c === "de" ? "B2 → C2" : "A1 → C1"}</span>
            <h2>{c === "de" ? t.german : t.french}</h2>
            <p>{c === "de" ? t.gd : t.fd}</p>
            <progress
              max={3}
              value={done.filter((x) => x.startsWith(c)).length}
            />
            <small>{done.filter((x) => x.startsWith(c)).length}/3</small>
            <div className="lessonlist">
              {lessons
                .filter((l) => l.course === c)
                .map((l) => (
                  <button key={l.id} onClick={() => go(l.id)}>
                    {done.includes(l.id) ? "✓ " : ""}
                    {l.title} <span>{l.level} →</span>
                  </button>
                ))}
            </div>
          </article>
        ))}
      </div>
    );
  }
  return (
    <>
      <header>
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
        <select
          aria-label="Language / Sprache / Langue"
          value={lang}
          onChange={(e) => setLang(e.target.value as Lang)}
        >
          <option value="de">DE</option>
          <option value="fr">FR</option>
          <option value="en">EN</option>
        </select>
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
              </div>
              <aside>
                <span>DE / FR</span>
                <strong>90</strong>
                <p>{t.daily}</p>
                <div className="rule" />
                Learn. Master. Inspire.
              </aside>
            </section>
            <h2 className="sectiontitle">{t.explore}</h2>
            {paths()}
          </>
        )}
        {page === "courses" && (
          <>
            <h1>{t.choose}</h1>
            {paths()}
          </>
        )}
        {page === "dashboard" && (
          <>
            <h1>{t.progress}</h1>
            <div className="stats">
              <article>
                <strong>{done.length}/6</strong>
                {t.completed}
              </article>
              <article>
                <strong>90</strong>
                {t.daily}
              </article>
              <article>
                <strong>C2 / C1</strong>
                {t.goal}
              </article>
            </div>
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
createRoot(document.getElementById("root")!).render(<App />);

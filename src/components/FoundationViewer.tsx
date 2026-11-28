import MemoryEngine from "./learning/MemoryEngine";
import { useState } from "react";
import Flashcards from "./learning/Flashcards";
import ExerciseEngine from "./learning/ExerciseEngine";
import type { FoundationLesson } from "../courses/foundation";
export default function FoundationViewer({
  lesson: l,
  onBack,
  onComplete,
}: {
  lesson: FoundationLesson;
  onBack: () => void;
  onComplete: () => void;
}) {
  const [audio, setAudio] = useState("");
  const labels = {
    de: {
      cards: "Karteikarten",
      flip: "Umdrehen",
      next: "Weiter",
      prev: "Zurück",
      audio: "Anhören",
      exercises: "Übungen",
      check: "Prüfen",
      retry: "Wiederholen",
      correct: "Richtig",
      wrong: "Noch nicht richtig",
      solution: "Lösung",
      type: "Antwort eingeben",
      result: "Ergebnis",
      best: "Bestleistung",
      pass: "Bestanden",
      fail: "Bitte wiederholen",
    },
    en: {
      cards: "Flashcards",
      flip: "Flip card",
      next: "Next",
      prev: "Previous",
      audio: "Listen",
      exercises: "Exercises",
      check: "Check",
      retry: "Retry",
      correct: "Correct",
      wrong: "Not quite",
      solution: "Solution",
      type: "Enter answer",
      result: "Result",
      best: "Best score",
      pass: "Passed",
      fail: "Please retry",
    },
    fr: {
      cards: "Cartes mémoire",
      flip: "Retourner",
      next: "Suivant",
      prev: "Précédent",
      audio: "Écouter",
      exercises: "Exercices",
      check: "Vérifier",
      retry: "Réessayer",
      correct: "Correct",
      wrong: "Pas tout à fait",
      solution: "Solution",
      type: "Saisir la réponse",
      result: "Résultat",
      best: "Meilleur score",
      pass: "Réussi",
      fail: "Réessayez",
    },
  }[l.course];
  function speak(s: string) {
    if (!("speechSynthesis" in window)) {
      setAudio("Audio unavailable");
      return;
    }
    const u = new SpeechSynthesisUtterance(s);
    u.lang = { de: "de-DE", en: "en-GB", fr: "fr-FR" }[l.course];
    u.rate = 0.8;
    u.onerror = () => setAudio("Audio unavailable");
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }
  return (
    <article className="lesson">
      <span className="level">A1 · Module 1 · {l.id.slice(-2)}</span>
      <h1>{l.title}</h1>
      <p>{l.theory}</p>
      <h2>Grammar / Grammatik / Grammaire</h2>
      {l.grammar.map((s) => (
        <p key={s}>{s}</p>
      ))}
      <h2>Vocabulary / Wortschatz / Vocabulaire</h2>
      {l.vocabulary.map(([w, t]) => (
        <p key={w}>
          <button className="secondary" onClick={() => speak(w)}>
            ▶
          </button>{" "}
          <strong>{w}</strong> — {t}
        </p>
      ))}
      <Flashcards words={l.vocabulary} speak={speak} labels={labels} />

      <MemoryEngine
        key={l.id}
        words={l.vocabulary}
        course={l.course}
        speak={speak}
      />
      <h2>Dialogue</h2>
      {l.dialogue.map((s) => (
        <p key={s}>{s}</p>
      ))}
      <button className="secondary" onClick={() => speak(l.dialogue.join(" "))}>
        ▶ Audio
      </button>
      <p role="status">{audio}</p>
      <h2>Pronunciation</h2>
      <p>{l.pronunciation}</p>
      <h2>Reading / Listening</h2>
      <button className="secondary" onClick={() => speak(l.reading)}>
        ▶ Audio
      </button>
      <p>{l.reading}</p>
      <h2>Speaking</h2>
      <p>{l.speaking}</p>
      <h2>Writing</h2>
      <p>{l.writing}</p>
      <ExerciseEngine
        questions={l.exercises}
        id={l.id}
        onComplete={onComplete}
        labels={labels}
      />
      <button className="secondary" onClick={onBack}>
        Back / Zurück / Retour
      </button>
    </article>
  );
}

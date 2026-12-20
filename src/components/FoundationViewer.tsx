import { makeUtterance } from "../audio/voiceEngine";
import ListeningMastery9 from "./ListeningMastery9";
import VocabularyMastery8 from "./VocabularyMastery8";
import SentenceBuilder6 from "./SentenceBuilder6";

import { taskContent } from "./didacticContent";
import GrammarExcellence from "./GrammarExcellence";
import MemoryEngine from "./learning/MemoryEngine";
import { useState } from "react";
import Flashcards from "./learning/Flashcards";
import ExerciseEngine from "./learning/ExerciseEngine";
import type { FoundationLesson } from "../courses/foundation";
export default function FoundationViewer({
  lesson: l,
  userId,
  onBack,
  onComplete,
}: {
  lesson: FoundationLesson;
  userId: string;
  onBack: () => void;
  onComplete: () => void;
}) {
  const [audio, setAudio] = useState("");
  const labels = {
    de: {
      grammar: "Grammatik",
      vocabulary: "Wortschatz",
      dialogue: "Dialog",
      pronunciation: "Aussprache",
      reading: "Lesen und Hören",
      speaking: "Sprechen",
      writing: "Schreiben",
      back: "Zurück zu den Kursen",
      audioError: "Audio nicht verfügbar",
      lesson: "Lektion",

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
      grammar: "Grammar",
      vocabulary: "Vocabulary",
      dialogue: "Dialogue",
      pronunciation: "Pronunciation",
      reading: "Reading and listening",
      speaking: "Speaking",
      writing: "Writing",
      back: "Back to courses",
      audioError: "Audio unavailable",
      lesson: "Lesson",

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
      grammar: "Grammaire",
      vocabulary: "Vocabulaire",
      dialogue: "Dialogue",
      pronunciation: "Prononciation",
      reading: "Lecture et écoute",
      speaking: "Expression orale",
      writing: "Expression écrite",
      back: "Retour aux cours",
      audioError: "Audio indisponible",
      lesson: "Leçon",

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
  const tasks = taskContent(l);
  const [draft, setDraft] = useState("");
  function speak(s: string) {
    if (!("speechSynthesis" in window)) {
      setAudio(labels.audioError);
      return;
    }
    setAudio("");
    const u = makeUtterance(s, l.course);
    u.onerror = (event) => {
      if (event.error !== "canceled" && event.error !== "interrupted") setAudio(labels.audioError);
    };
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }
  return (
    <article className="lesson premium-lesson" lang={l.course}>
      <span className="level">A1 · {labels.lesson} {l.id.slice(-2)}</span>
      {Number(l.id.slice(-2)) > 8 && <h1>{l.title}</h1>}
      {Number(l.id.slice(-2)) > 8 && <><p className="lesson-intro">{l.theory}</p><section className="didactic-goals"><h2>{tasks.goalTitle}</h2><ul>{tasks.goals.map(g => <li key={g}>{g}</li>)}</ul></section></>}
      <h2>{labels.grammar}</h2>
      <GrammarExcellence key={l.id} lesson={l} />
      <SentenceBuilder6 key={l.id} course={l.course} speak={speak} />
      <h2>{labels.vocabulary}</h2>
      <VocabularyMastery8 key={l.id} lesson={l} speak={speak} />
      <Flashcards words={l.vocabulary} speak={speak} labels={labels} />

      <MemoryEngine
        key={`${userId}:${l.id}`}
        userId={userId}
        words={l.vocabulary}
        course={l.course}
        speak={speak}
      />
      <h2>{labels.dialogue}</h2>
      {l.dialogue.map((s) => (
        <p key={s}>{s}</p>
      ))}
      <button className="secondary" onClick={() => speak(l.dialogue.join(" "))}>
        ▶ {labels.audio}
      </button>
      <p role="status">{audio}</p>
      <h2>{labels.pronunciation}</h2>
      <p>{l.pronunciation}</p>
      <h2>{labels.reading}</h2>
      <button className="secondary" onClick={() => speak(l.reading)}>
        ▶ {labels.audio}
      </button>
      <p>{l.reading}</p>
      <ListeningMastery9 key={l.id} lesson={l} />
      <h2>{labels.speaking}</h2>
      <p className="didactic-instruction">{tasks.speaking}</p>
      <ol>{tasks.prompts.map(q => <li key={q}>{q}</li>)}</ol>
      <details><summary>{tasks.example}</summary><p>{l.vocabulary.slice(0,3).map(v => v[0]).join(" ")}</p></details>
      <h2>{labels.writing}</h2>
      <p className="didactic-instruction">{tasks.writing}</p>
      <textarea key={l.id} className="didactic-draft" rows={5} aria-label={labels.writing} placeholder={tasks.placeholder} value={draft} onChange={e => setDraft(e.target.value)} />
      <ExerciseEngine
        key={l.id}
        userId={userId}
        questions={l.exercises}
        course={l.course}
        id={l.id}
        onComplete={onComplete}
        labels={labels}
      />
      <button className="secondary" onClick={onBack}>
        {labels.back}
      </button>
    </article>
  );
}

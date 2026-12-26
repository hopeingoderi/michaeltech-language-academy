import LessonOverview from "./LessonOverview";
import { useLessonPath, Tools, Terms } from "./LessonPath";
import { lessonLabels } from "./lessonLabels";
import { useLessonSpeech } from "../audio/useSpeechPlayback";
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
  lesson: l, onPlacement, recommendation,
  userId,
  onBack,
  onComplete,
}: {
  lesson: FoundationLesson;
  onPlacement?:()=>void;
  recommendation?:string;
  userId: string;
  onBack: () => void;
  onComplete: () => void;
}) {
  const [audio, setAudio] = useState("");
  const labels = lessonLabels(l.course);
  const tasks = taskContent(l);
  const [draft, setDraft] = useState("");
  const {step,menu,footer}=useLessonPath(l.course);
  const speak = useLessonSpeech(l.course, () => setAudio(labels.audioError), () => setAudio(""));
  return (
    <article className="lesson premium-lesson academy-path" lang={l.course}>
      <header className="ap-banner">
        <div className="ap-kicker">A1 · {labels.lesson} {l.id.slice(-2)}</div>
        <h1>{l.title}</h1>
      </header>
      {menu}
      <p role="status">{audio}</p>
      <div hidden={step!==0}>
        <LessonOverview onPlacement={onPlacement} recommendation={recommendation} lesson={l} prompts={tasks.prompts} speak={speak}/>
      </div>
      <div hidden={step!==1}>
      <Tools course={l.course} kind="grammar">
      <GrammarExcellence key={"GrammarExcellence:"+l.id} lesson={l} />
      <SentenceBuilder6 key={"SentenceBuilder6:"+l.id} course={l.course} speak={speak} />
      </Tools>
      </div>
      <div hidden={step!==2}>
      <Tools course={l.course} kind="foundation">
      <VocabularyMastery8 key={"VocabularyMastery8:"+l.id} lesson={l} speak={speak} />
      <Flashcards course={l.course} level="A1" context={[...l.dialogue,l.reading]} words={l.vocabulary} speak={speak} labels={labels} />

      <MemoryEngine
        key={`${userId}:${l.id}`}
        userId={userId}
        words={l.vocabulary}
        course={l.course}
        speak={speak}
      />
      </Tools>
      </div>
      <div hidden={step!==3}>
      <Tools course={l.course} kind="listen">
      <>
      <h2>{labels.dialogue}</h2>
      {l.dialogue.map((s) => (
        <p key={s}><Terms value={s} words={l.vocabulary}/></p>
      ))}
      <button className="secondary" onClick={() => speak(l.dialogue.join(" "))}>
        {speak.label?.(l.dialogue.join(" "), labels.audio)}
      </button>
      <h2>{labels.pronunciation}</h2>
      <p>{l.pronunciation}</p>
      </>
      <>
      <h2>{labels.reading}</h2>
      <button className="secondary" onClick={() => speak(l.reading)}>
        {speak.label?.(l.reading, labels.audio)}
      </button>
      <p><Terms value={l.reading} words={l.vocabulary}/></p>
      </>
      <ListeningMastery9 key={"ListeningMastery9:"+l.id} lesson={l} />
      </Tools>
      </div>
      <div hidden={step!==4}>
      <h2>{labels.speaking}</h2>
      <p className="didactic-instruction">{tasks.speaking}</p>
      <ol>{tasks.prompts.map(q => <li key={q}>{q}</li>)}</ol>
      <details><summary>{tasks.example}</summary><p>{l.vocabulary.slice(0,3).map(v => v[0]).join(" ")}</p></details>
      <h2>{labels.writing}</h2>
      <p className="didactic-instruction">{tasks.writing}</p>
      <textarea key={"textarea:"+l.id} className="didactic-draft" rows={5} aria-label={labels.writing} placeholder={tasks.placeholder} value={draft} onChange={e => setDraft(e.target.value)} />
    </div>
    <div hidden={step!==5}>
      <ExerciseEngine
        key={"ExerciseEngine:"+l.id}
        userId={userId}
        questions={l.exercises}
        course={l.course}
        id={l.id}
        onComplete={onComplete}
        labels={labels}
      />
      </div>
    {footer}
    <button className="secondary" onClick={onBack}>
        {labels.back}
      </button>
    </article>
  );
}

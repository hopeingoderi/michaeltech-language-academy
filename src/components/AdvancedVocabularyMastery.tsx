import { useState } from 'react';
import type { AdvancedLesson } from '../courses/advanced/types';
import type { SpeechAction } from '../audio/useSpeechPlayback';

const labels = {
  de: ['Wort aus der Lektion finden', 'Welcher Ausdruck passt?', 'Prüfen', 'Richtig!', 'Versuche es noch einmal.', 'Lösung zeigen', 'Weiter', 'Anhören', 'Von vorne'],
  en: ['Recall a lesson word', 'Which expression fits?', 'Check', 'Correct!', 'Try again.', 'Show answer', 'Next', 'Listen', 'Start again'],
  fr: ['Retrouver un mot de la leçon', 'Quelle expression convient ?', 'Vérifier', 'Bravo !', 'Essaie encore.', 'Voir la réponse', 'Suivant', 'Écouter', 'Recommencer']
};

export default function AdvancedVocabularyMastery({lesson, speak}: {
  lesson: AdvancedLesson;
  speak: SpeechAction;
}) {
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [status, setStatus] = useState<'idle'|'retry'|'correct'|'shown'>('idle');
  const { vocabulary, course } = lesson;
  const item = vocabulary[index];
  if (!item) return null;
  const [word, meaning] = item;
  const t = labels[course];
  const normalize = (value: string) => value.normalize('NFC').trim()
    .replace(/\s+/g, ' ').replace(/’/g, "'").toLocaleLowerCase(course);
  const revealed = status === 'correct' || status === 'shown';
  const last = index + 1 === vocabulary.length;

  return <details open>
    <summary>{t[0]}</summary>
    <form onSubmit={event => {
      event.preventDefault();
      if (!revealed && answer.trim())
        setStatus(normalize(answer) === normalize(word) ? 'correct' : 'retry');
    }}>
      <p aria-live="polite">{index + 1} / {vocabulary.length} · {meaning}</p>
      <label>{t[1]} <input value={answer} autoComplete="off" spellCheck={false}
        onChange={event => { setAnswer(event.target.value); setStatus('idle'); }}/>
      </label>
      <p role="status">{status === 'retry' && t[4]}{status === 'correct' && t[3]}
        {revealed && <strong> {word}</strong>}
      </p>
      <button type="submit" disabled={!answer.trim() || revealed}>{t[2]}</button>{' '}
      <button className="secondary" type="button" onClick={() => setStatus('shown')}>{t[5]}</button>{' '}
      <button className="secondary" type="button" onClick={() => speak(word)}>
        {speak.label?.(word,t[7]) ?? t[7]}
      </button>{' '}
      <button type="button" onClick={() => {
        setIndex(last ? 0 : index + 1);
        setStatus('idle');
        setAnswer('');
      }}>{last ? t[8] : t[6]}</button>
    </form>
  </details>;
}

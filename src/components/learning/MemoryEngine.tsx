
import { useEffect, useState } from 'react';
import { loadMemory, saveMemory } from './memoryStore';
import {
  scheduleReview,
  type Rating
} from './reviewScheduler';

interface Props {
  words: readonly (readonly [string, string])[];
  course: 'de' | 'en' | 'fr';
  speak: (text: string) => void;
}

const RATINGS: readonly Rating[] = [
  'again', 'hard', 'good', 'easy'
];

const labels = {
  de: {
    title: 'Intelligenter Vokabeltrainer',
    flip: 'Antwort anzeigen',
    hide: 'Antwort verbergen',
    again: 'Nicht gewusst',
    hard: 'Schwierig',
    good: 'Gut',
    easy: 'Einfach',
    done: 'Alle fälligen Vokabeln wiederholt!',
    due: 'Fällige Vokabeln',
    refresh: 'Erneut prüfen',
    error: 'Speicherung nicht möglich',
    total: 'Vokabeln insgesamt',
    learned: 'Bereits bewertet',
    progress: 'Lernfortschritt',
    practice: 'Alle Vokabeln erneut üben',
    practiceMode: 'Freiwillige Übungsrunde',
    practiceInfo: 'Dein Wiederholungsplan bleibt unverändert.',
    next: 'Weiter',
    stop: 'Übungsrunde beenden',
    practiceDone: 'Übungsrunde abgeschlossen!',
    nextReview: 'Nächste Wiederholung',
    checked: 'Zuletzt geprüft',
    noDue: 'Aktuell sind keine neuen Vokabeln fällig.',
    found: 'Fällige Vokabeln verfügbar',
    audio: 'Anhören'
  },

  en: {
    title: 'Smart Vocabulary Trainer',
    flip: 'Show answer',
    hide: 'Hide answer',
    again: 'Again',
    hard: 'Hard',
    good: 'Good',
    easy: 'Easy',
    done: 'All due words reviewed!',
    due: 'Words due',
    refresh: 'Check again',
    error: 'Unable to save progress',
    total: 'Total words',
    learned: 'Words rated',
    progress: 'Learning progress',
    practice: 'Practise all words again',
    practiceMode: 'Optional practice session',
    practiceInfo: 'Your review schedule remains unchanged.',
    next: 'Next',
    stop: 'End practice',
    practiceDone: 'Practice completed!',
    nextReview: 'Next review',
    checked: 'Last checked',
    noDue: 'No new words are due right now.',
    found: 'Words available for review',
    audio: 'Listen'
  },

  fr: {
    title: 'Entraîneur de vocabulaire',
    flip: 'Afficher la réponse',
    hide: 'Masquer la réponse',
    again: 'À revoir',
    hard: 'Difficile',
    good: 'Bien',
    easy: 'Facile',
    done: 'Toutes les cartes dues sont révisées !',
    due: 'Mots à réviser',
    refresh: 'Vérifier à nouveau',
    error: 'Enregistrement impossible',
    total: 'Nombre total de mots',
    learned: 'Mots évalués',
    progress: 'Progression',
    practice: 'Réviser tous les mots',
    practiceMode: 'Révision libre',
    practiceInfo: 'Votre calendrier de révision reste inchangé.',
    next: 'Suivant',
    stop: 'Terminer la révision',
    practiceDone: 'Révision terminée !',
    nextReview: 'Prochaine révision',
    checked: 'Dernière vérification',
    noDue: 'Aucun nouveau mot à réviser pour le moment.',
    found: 'Mots disponibles pour la révision',
    audio: 'Écouter'
  }
};

export default function MemoryEngine({
  words,
  course,
  speak
}: Props) {

  const [memory, setMemory] = useState(loadMemory);
  const [flipped, setFlipped] = useState(false);
  const [error, setError] = useState('');
  const [now, setNow] = useState(Date.now);

  const [lastChecked, setLastChecked] =
    useState<number | null>(null);

  const [message, setMessage] = useState('');
  const [practiceMode, setPracticeMode] = useState(false);
  const [practiceIndex, setPracticeIndex] = useState(0);

  const t = labels[course];

  const locale = {
    de: 'de-CH',
    en: 'en-GB',
    fr: 'fr-CH'
  }[course];

  // Preserve existing storage keys.
  function cardKey(word: readonly [string, string]) {
    return JSON.stringify([course, ...word]);
  }

  // Update due words automatically every 30 seconds.
  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(Date.now());
    }, 30000);

    return () => window.clearInterval(timer);
  }, []);

  const due = words.filter(word => {
    const record = memory[cardKey(word)];

    return !record || record.nextReview <= now;
  });

  const learned = words.filter(word =>
    Boolean(memory[cardKey(word)])
  ).length;

  const progress = words.length
    ? Math.round((learned / words.length) * 100)
    : 0;

  const futureReviews = words
    .map(word => memory[cardKey(word)]?.nextReview)
    .filter(
      (value): value is number =>
        typeof value === 'number' && value > now
    );

  const nextReview = futureReviews.length
    ? Math.min(...futureReviews)
    : null;

  const current = practiceMode
    ? words[practiceIndex]
    : due[0];

  const currentKey = current ? cardKey(current) : '';

  // Hide the answer whenever the active card changes.
  useEffect(() => {
    setFlipped(false);
  }, [currentKey, practiceMode]);

  function refresh() {
    const timestamp = Date.now();
    const latestMemory = loadMemory();

    const count = words.filter(word => {
      const record = latestMemory[cardKey(word)];

      return !record || record.nextReview <= timestamp;
    }).length;

    setMemory(latestMemory);
    setNow(timestamp);
    setLastChecked(timestamp);
    setFlipped(false);

    setMessage(
      count === 0
        ? t.noDue
        : `${t.found}: ${count}`
    );
  }

  function rate(rating: Rating) {
    if (!current || !flipped || practiceMode) return;

    const key = cardKey(current);
    const latestMemory = loadMemory();

    const updated = {
      ...latestMemory,
      [key]: scheduleReview(
        latestMemory[key],
        rating
      )
    };

    if (!saveMemory(updated)) {
      setError(t.error);
      return;
    }

    setMemory(updated);
    setFlipped(false);
    setError('');
    setMessage('');
    setNow(Date.now());
  }

  function startPractice() {
    if (!words.length) return;

    setPracticeIndex(0);
    setFlipped(false);
    setMessage('');
    setPracticeMode(true);
  }

  function nextPractice() {
    setFlipped(false);

    if (practiceIndex + 1 >= words.length) {
      setPracticeMode(false);
      setPracticeIndex(0);
      setMessage(t.practiceDone);
      setNow(Date.now());
      return;
    }

    setPracticeIndex(index => index + 1);
  }

  function stopPractice() {
    setPracticeMode(false);
    setPracticeIndex(0);
    setFlipped(false);
    setMessage('');
    setNow(Date.now());
  }

  return (
    <section className="lesson">

      <h2>{t.title}</h2>

      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '20px',
        marginBottom: '16px'
      }}>
        <div>
          <small>{t.total}</small>
          <h2>{words.length}</h2>
        </div>

        <div>
          <small>{t.learned}</small>
          <h2>{learned}</h2>
        </div>

        <div>
          <small>{t.due}</small>
          <h2>{due.length}</h2>
        </div>
      </div>

      <p>{t.progress}: {progress}%</p>

      <div
        role="progressbar"
        aria-label={t.progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
        style={{
          background: '#e5e7eb',
          borderRadius: '10px',
          height: '10px',
          overflow: 'hidden',
          marginBottom: '20px'
        }}
      >
        <div style={{
          width: `${progress}%`,
          height: '100%',
          background: '#16a34a',
          transition: 'width 0.3s ease'
        }} />
      </div>

      {practiceMode && (
        <>
          <h3>{t.practiceMode}</h3>

          <p>
            {practiceIndex + 1} / {words.length}
          </p>

          <small>{t.practiceInfo}</small>
        </>
      )}

      {current ? (
        <>
          <h2>{current[0]}</h2>

          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px'
          }}>

            <button
              type="button"
              className="secondary"
              onClick={() => speak(current[0])}
            >
              ▶ {t.audio}
            </button>

            <button
              type="button"
              className="secondary"
              onClick={() => setFlipped(value => !value)}
            >
              {flipped ? t.hide : t.flip}
            </button>

          </div>

          {flipped && (
            <>
              <h3>{current[1]}</h3>

              {practiceMode ? (
                <button
                  type="button"
                  className="secondary"
                  onClick={nextPractice}
                >
                  {t.next}
                </button>
              ) : (
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '8px'
                }}>
                  {RATINGS.map(rating => (
                    <button
                      type="button"
                      key={rating}
                      className="secondary"
                      onClick={() => rate(rating)}
                    >
                      {t[rating]}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </>
      ) : (
        <p style={{
          color: '#16a34a',
          fontWeight: 600
        }}>
          ✓ {t.done}
        </p>
      )}

      {!practiceMode && nextReview !== null && (
        <p>
          <strong>{t.nextReview}:</strong>
          {' '}
          {new Date(nextReview).toLocaleString(locale)}
        </p>
      )}

      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '8px',
        marginTop: '16px'
      }}>

        {practiceMode ? (
          <button
            type="button"
            className="secondary"
            onClick={stopPractice}
          >
            {t.stop}
          </button>
        ) : (
          <>
            <button
              type="button"
              className="secondary"
              onClick={refresh}
            >
              ↻ {t.refresh}
            </button>

            <button
              type="button"
              className="secondary"
              disabled={!words.length}
              onClick={startPractice}
            >
              {t.practice}
            </button>
          </>
        )}

      </div>

      {lastChecked !== null && (
        <small>
          {t.checked}: {' '}
          {new Date(lastChecked).toLocaleTimeString(locale)}
        </small>
      )}

      <p role="status" style={{ color: '#16a34a' }}>
        {message}
      </p>

      {error && (
        <p role="alert" style={{ color: '#dc2626' }}>
          {error}
        </p>
      )}

    </section>
  );
}

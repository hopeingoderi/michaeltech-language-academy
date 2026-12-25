import type { SpeechAction } from '../../audio/useSpeechPlayback';
import { useCallback, useEffect, useRef, useState } from 'react';
import { type MemoryData } from './memoryStore';
import { readMemorySnapshot, recordMemoryReview, synchronizeMemory } from './memorySync';
import type { Rating } from './reviewScheduler';

interface Props {
  userId: string;
  words: readonly (readonly [string, string])[];
  course: 'de' | 'en' | 'fr';
  speak: SpeechAction;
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
    audio: 'Anhören',
    syncLoading: 'Vokabelstand wird geladen …',
    syncWorking: 'Vokabelstand wird synchronisiert …',
    syncReady: 'Vokabelstand synchronisiert',
    syncPending: 'Lokal gespeichert – Cloud-Synchronisierung ausstehend',
    syncError: 'Cloud-Abgleich nicht verfügbar – erneutes Prüfen möglich'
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
    audio: 'Listen',
    syncLoading: 'Loading vocabulary progress …',
    syncWorking: 'Syncing vocabulary progress …',
    syncReady: 'Vocabulary progress synced',
    syncPending: 'Saved locally – cloud sync pending',
    syncError: 'Cloud sync unavailable – check again to retry'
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
    audio: 'Écouter',
    syncLoading: 'Chargement de la progression …',
    syncWorking: 'Synchronisation de la progression …',
    syncReady: 'Progression synchronisée',
    syncPending: 'Enregistré localement – synchronisation en attente',
    syncError: 'Synchronisation indisponible – réessayez'
  }
};

export default function MemoryEngine({
  userId,
  words,
  course,
  speak
}: Props) {

  const [memory, setMemory] = useState<MemoryData>(() => {
    try { return readMemorySnapshot(userId).records; }
    catch { return Object.create(null); }
  });
  const [syncState, setSyncState] = useState<
    'loading' | 'working' | 'ready' | 'pending' | 'error'
  >('loading');
  const generation = useRef(0);
  const request = useRef(0);
  const ratingLock = useRef(false);
  const [now, setNow] = useState(Date.now);

  const syncNow = useCallback(async () => {
    const live = generation.current;
    const sequence = ++request.current;
    const isCurrent = () =>
      generation.current === live && request.current === sequence;
    let completed = false;
    setSyncState(state => state === 'loading' ? 'loading' : 'working');
    try {
      await synchronizeMemory(userId);
      completed = true;
    } catch {
      // The persisted queue is retained for manual or automatic retry.
    }
    if (!isCurrent()) return;
    try {
      const snapshot = readMemorySnapshot(userId);
      setMemory(snapshot.records);
      setNow(Date.now());
      setSyncState(Object.keys(snapshot.pending).length
        ? 'pending'
        : completed ? 'ready' : 'error');
      return snapshot.records;
    } catch {
      setSyncState('error');
    }
  }, [userId]);

  useEffect(() => {
    generation.current += 1;
    void syncNow();
    const retry = () => { void syncNow(); };
    const timer = window.setInterval(retry, 60000);
    window.addEventListener('online', retry);
    window.addEventListener('focus', retry);
    return () => {
      generation.current += 1;
      window.clearInterval(timer);
      window.removeEventListener('online', retry);
      window.removeEventListener('focus', retry);
    };
  }, [syncNow]);
  const [flipped, setFlipped] = useState(false);
  const [error, setError] = useState('');

  const [lastChecked, setLastChecked] =
    useState<number | null>(null);

  const [message, setMessage] = useState('');
  const [practiceMode, setPracticeMode] = useState(false);
  const [practiceIndex, setPracticeIndex] = useState(0);

  const t = labels[course];
  const syncMessage = {
    loading: t.syncLoading,
    working: t.syncWorking,
    ready: t.syncReady,
    pending: t.syncPending,
    error: t.syncError
  }[syncState];

  const locale = {
    de: 'de-CH',
    en: 'en-GB',
    fr: 'fr-CH'
  }[course];

  // Preserve existing card identifiers across devices.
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

  async function refresh() {
    const live = generation.current;
    const latestMemory = await syncNow();
    if (!latestMemory || generation.current !== live) return;
    const timestamp = Date.now();
    const count = words.filter(word => {
      const record = latestMemory[cardKey(word)];
      return !record || record.nextReview <= timestamp;
    }).length;
    setNow(timestamp);
    setLastChecked(timestamp);
    setFlipped(false);
    setMessage(count === 0 ? t.noDue : `${t.found}: ${count}`);
  }

  function rate(rating: Rating) {
    if (!current || !flipped || practiceMode ||
        syncState === 'loading' || ratingLock.current) return;
    ratingLock.current = true;
    try {
      const snapshot = recordMemoryReview(userId, cardKey(current), rating);
      setMemory(snapshot.records);
      setFlipped(false);
      setError('');
      setMessage('');
      setNow(Date.now());
      setSyncState('pending');
      void syncNow();
    } catch {
      setError(t.error);
    } finally {
      // Prevent duplicate clicks before React commits the next card.
      window.setTimeout(() => { ratingLock.current = false; }, 0);
    }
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
      <p role="status" style={{ fontSize: '0.875rem' }}>{syncMessage}</p>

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

      {syncState === 'loading' && !practiceMode ? null : current ? (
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
              {speak.label?.(current[0],t.audio) ?? ("▶ " + t.audio)}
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
                      disabled={syncState === 'loading'}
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
              disabled={syncState === 'loading' || syncState === 'working'}
              onClick={() => void refresh()}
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

// One browser speech queue is shared by all lesson, workshop and preview controls.
export type PlaybackStatus = 'idle' | 'playing' | 'paused';
export type PlaybackSnapshot = { status: PlaybackStatus; owner: symbol | null; key: string };
type Synth = Pick<SpeechSynthesis, 'speak' | 'cancel' | 'pause' | 'resume' | 'paused'>;
const idle: PlaybackSnapshot = { status: 'idle', owner: null, key: '' };

export function createSpeechPlayback(getSynth: () => Synth | undefined) {
  let state = idle;
  let generation = 0;
  let pending: SpeechSynthesisUtterance[] = [];
  let reportError: (() => void) | undefined;
  const listeners = new Set<() => void>();
  function publish(next: PlaybackSnapshot) {
    state = next;
    for (const listener of listeners) listener();
  }
  function clear(cancel: boolean) {
    generation++;
    pending = [];
    reportError = undefined;
    publish(idle);
    if (cancel) {
      const synth = getSynth();
      try { synth?.cancel(); } catch { /* unavailable browser engine */ }
      // cancel() does not necessarily clear the browser's paused flag.
      try { if (synth?.paused) synth.resume(); } catch { /* unavailable browser engine */ }
    }
  }
  function stop(owner?: symbol) {
    if (state.status !== 'idle' && (owner === undefined || owner === state.owner)) clear(true);
  }
  function pauseOrResume() {
    if (state.status === 'idle') return;
    try {
      const synth = getSynth();
      if (!synth) throw new Error('Speech unavailable');
      const current = generation;
      if (state.status === 'playing') {
        synth.pause();
        if (current === generation) publish({ ...state, status: 'paused' });
      } else {
        synth.resume();
        if (current === generation) publish({ ...state, status: 'playing' });
      }
    } catch {
      const error = reportError;
      clear(true);
      error?.();
    }
  }
  function toggle(owner: symbol, key: string, build: () => SpeechSynthesisUtterance[], onError?: () => void) {
    if (state.owner === owner && state.key === key && state.status !== 'idle') {
      pauseOrResume();
      return;
    }
    try {
      const synth = getSynth();
      if (!synth) throw new Error('Speech unavailable');
      clear(true);
      const utterances = build();
      if (!utterances.length) return;
      const current = generation;
      pending = utterances;
      reportError = onError;
      publish({ status: 'playing', owner, key });
      utterances.forEach((utterance, index) => {
        utterance.onend = () => {
          if (current === generation && index === utterances.length - 1) clear(false);
        };
        utterance.onerror = event => {
          if (current !== generation) return;
          clear(true);
          if (event.error !== 'canceled' && event.error !== 'interrupted') onError?.();
        };
      });
      // Retain utterances until the queue ends; stale events cannot reset newer audio.
      for (const utterance of pending) {
        if (current !== generation) break;
        synth.speak(utterance);
      }
    } catch {
      clear(true);
      onError?.();
    }
  }
  return {
    getSnapshot: () => state,
    subscribe(listener: () => void) { listeners.add(listener); return () => { listeners.delete(listener); }; },
    toggle, pauseOrResume, stop
  };
}

export const speechPlayback = createSpeechPlayback(() =>
  typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : undefined
);

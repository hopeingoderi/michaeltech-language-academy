import { useEffect, useState, useSyncExternalStore } from 'react';
import { speechPlayback } from './speechPlayback';
import { makeUtterance, type AudioCourse } from './voiceEngine';

export const playbackCopy = {
  de: { pause: 'Pause', resume: 'Fortsetzen', stop: 'Stopp', playing: 'Audio läuft', paused: 'Audio pausiert' },
  en: { pause: 'Pause', resume: 'Resume', stop: 'Stop', playing: 'Audio playing', paused: 'Audio paused' },
  fr: { pause: 'Pause', resume: 'Reprendre', stop: 'Arrêter', playing: 'Audio en cours', paused: 'Audio en pause' }
};

export type SpeechAction = ((text: string) => void) & {
  label?: (text: string, listen: string) => string;
  symbol?: (text: string) => string;
};

export function usePlayback(language: AudioCourse) {
  const [owner] = useState(() => Symbol('speech owner'));
  const snapshot = useSyncExternalStore(speechPlayback.subscribe, speechPlayback.getSnapshot);
  const t = playbackCopy[language];
  useEffect(() => () => speechPlayback.stop(owner), [owner]);
  function status(key: string) {
    return snapshot.owner === owner && snapshot.key === key ? snapshot.status : 'idle';
  }
  function label(key: string, listen: string) {
    const current = status(key);
    return current === 'playing' ? 'Ⅱ ' + t.pause : current === 'paused' ? '▶ ' + t.resume : '▶ ' + listen;
  }
  function symbol(key: string) {
    return status(key) === 'playing' ? 'Ⅱ' : '▶';
  }
  return {
    toggle: (key: string, build: () => SpeechSynthesisUtterance[], onError?: () => void) => speechPlayback.toggle(owner, key, build, onError),
    stop: () => speechPlayback.stop(owner),
    label, symbol
  };
}

export function useLessonSpeech(course: AudioCourse, onError: () => void, clearError?: () => void, interfaceLanguage: AudioCourse = course): SpeechAction {
  const audio = usePlayback(interfaceLanguage);
  const speak: SpeechAction = text => {
    clearError?.();
    audio.toggle(text, () => [makeUtterance(text, course)], onError);
  };
  speak.label = audio.label;
  speak.symbol = audio.symbol;
  return speak;
}

import { useSyncExternalStore } from 'react';
import { speechPlayback } from './speechPlayback';
import { playbackCopy } from './useSpeechPlayback';
import type { AudioCourse } from './voiceEngine';
import './playback-controls.css';

export default function PlaybackControls({ language }: { language: AudioCourse }) {
  const { status } = useSyncExternalStore(speechPlayback.subscribe, speechPlayback.getSnapshot);
  if (status === 'idle') return null;
  const t = playbackCopy[language];
  return <aside className="mt-playback-controls" aria-label={status === 'paused' ? t.paused : t.playing}>
    <span role="status">{status === 'paused' ? t.paused : t.playing}</span>
    <button type="button" className="secondary" onClick={speechPlayback.pauseOrResume}>{status === 'playing' ? 'Ⅱ ' + t.pause : '▶ ' + t.resume}</button>
    <button type="button" className="secondary" onClick={() => speechPlayback.stop()}>■ {t.stop}</button>
  </aside>;
}

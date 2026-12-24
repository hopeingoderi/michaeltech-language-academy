import assert from 'node:assert/strict';
import { createSpeechPlayback } from '../src/audio/speechPlayback.ts';
import { readFileSync } from 'node:fs';

function browser() {
  const calls = [], queued = [];
  const synth = {
    paused: false,
    speak(u) { calls.push('speak'); queued.push(u); },
    cancel() { calls.push('cancel'); queued.length = 0; },
    pause() { calls.push('pause'); this.paused = true; },
    resume() { calls.push('resume'); this.paused = false; }
  };
  return { synth, calls, queued };
}
const { synth, calls, queued } = browser();
const player = createSpeechPlayback(() => synth);
const lesson = Symbol('lesson'), workshop = Symbol('workshop');
const status = () => player.getSnapshot().status;
const utterance = text => ({ text });
let errors = 0, builds = 0, updates = 0;
const unsub = player.subscribe(() => updates++);
const play = (owner, key, ...texts) => player.toggle(owner, key, () => {
  builds++; return texts.map(utterance);
}, () => errors++);
assert.equal(status(), 'idle');
play(lesson, 'reading', 'long reading');
const first = queued[0];
assert.equal(status(), 'playing');
play(lesson, 'reading', 'long reading');
assert.equal(status(), 'paused');
assert.equal(synth.paused, true);
assert.equal(queued[0], first);
play(lesson, 'reading', 'long reading');
assert.equal(status(), 'playing');
assert.equal(synth.paused, false);
assert.equal(builds, 1);
assert.equal(calls.filter(c => c === 'speak').length, 1);
assert.equal(updates, 4); // reset + playing + paused + playing
console.log('PASS: Repeated clicks pause and resume the original utterance, without rebuilding or restarting it');

player.pauseOrResume();
play(workshop, 'dialogue', 'Speaker A', 'Speaker B');
assert.equal(status(), 'playing');
assert.equal(synth.paused, false);
assert.equal(queued.length, 2);
assert.equal(player.getSnapshot().owner, workshop);
first.onend();
first.onerror({ error: 'interrupted' });
assert.equal(status(), 'playing');
assert.equal(errors, 0);
player.stop(lesson);
assert.equal(status(), 'playing');
queued[0].onend();
assert.equal(status(), 'playing');
queued[1].onend();
assert.equal(status(), 'idle');
assert.equal(errors, 0);
console.log('PASS: Switching sources clears paused state; stale callbacks and other owners cannot stop active dialogue; multi-part audio ends correctly');

play(lesson, 'word', 'bonjour');
const old = queued[0];
player.pauseOrResume();
player.stop();
assert.equal(status(), 'idle');
assert.equal(synth.paused, false);
assert.equal(queued.length, 0);
play(lesson, 'word', 'bonjour');
assert.notEqual(queued[0], old);
old.onerror({error:'canceled'});
assert.equal(status(), 'playing');
queued[0].onerror({error:'network'});
assert.equal(status(), 'idle');
assert.equal(errors, 1);
play(lesson, 'next', 'hello');
queued[0].onerror({error:'interrupted'});
assert.equal(status(), 'idle');
assert.equal(errors, 1);
console.log('PASS: Explicit stop, replay, current playback errors and normal cancellation');

play(lesson, 'cleanup', 'cleanup');
player.stop(lesson);
assert.equal(status(), 'idle');
play(lesson, 'pause error', 'hello');
synth.pause=()=>{throw Error('engine');};
player.pauseOrResume();
assert.equal(status(), 'idle');
assert.equal(errors, 2);
const missing = createSpeechPlayback(()=>undefined);
missing.toggle(lesson, 'no device', ()=>{throw Error('not called');}, ()=>errors++);
assert.equal(missing.getSnapshot().status, 'idle');
assert.equal(errors, 3);
unsub();
const before = updates;
play(lesson, 'unsubscribe', 'test');
assert.equal(updates, before);
player.stop();
console.log('PASS: Owner cleanup, unavailable audio, browser exception and subscription cleanup');

for (const path of [
  'src/App.tsx','src/audio/AudioSettings.tsx','src/components/AdvancedLessonViewer.tsx',
  'src/components/FoundationViewer.tsx','src/components/ListeningMastery9.tsx'
]) {
  const source = readFileSync(new URL('../'+path,import.meta.url),'utf8');
  assert.match(source,/useLessonSpeech|usePlayback/);
  assert.doesNotMatch(source,/speechSynthesis\.(?:speak|cancel|pause|resume)\s*\(/);
}
for (const path of [
  'src/components/learning/Flashcards.tsx','src/components/learning/MemoryEngine.tsx',
  'src/components/SentenceBuilder6.tsx','src/components/VocabularyMastery7.tsx','src/components/VocabularyMastery8.tsx'
]) {
  const source = readFileSync(new URL('../'+path,import.meta.url),'utf8');
  assert.match(source,/speak\.label\?\./);
}
console.log('PASS: All updated lesson and preview routes use shared playback and vocabulary buttons show the action');
console.log('ALL AUDIO PLAYBACK TESTS PASSED');

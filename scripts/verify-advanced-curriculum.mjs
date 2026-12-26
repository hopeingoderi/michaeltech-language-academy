import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { germanAdvanced } from '../src/courses/advanced/de.ts';
import { englishAdvanced } from '../src/courses/advanced/en.ts';
import { frenchAdvanced } from '../src/courses/advanced/fr.ts';
import { makeExerciseOptions } from '../src/components/learning/exerciseChoices.ts';

const lessons = [...germanAdvanced, ...englishAdvanced, ...frenchAdvanced];
const levels = ['B1','B2','C1','C2'];
const ranges = { B1:[80,110], B2:[160,200], C1:[200,250], C2:[260,320] };
const normalized = s => s.normalize('NFC').trim().toLocaleLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ').replace(/[.!?]+$/,'').trim();
const words = s => s.trim().split(/\s+/).length;
assert.equal(lessons.length,13);
assert.equal(new Set(lessons.map(l=>l.id)).size,13);
let questions=0, trials=0;
const vocabSeen = new Set();
for (const course of ['de','en','fr']) {
  for(const level of levels) {
    const matches=lessons.filter(l=>l.course===course&&l.level===level);
    assert.equal(matches.length,course==='de'&&level==='B1'?2:1,`${course} ${level}`);
    for (const [index,l] of matches.entries()) {
    assert.equal(l.id,`advanced-${level.toLowerCase()}-${course}-${String(index+1).padStart(2,'0')}`);
    for(const key of ['title','theory','pronunciation','reading','speaking','writing','modelResponse']) assert.ok(l[key].trim(),l.id+' '+key);
    const debate=l.id==='advanced-b2-de-01';
    const career=l.id==='advanced-b1-de-02';
    for(const [key,length] of [['objectives',3],['grammar',4],['vocabulary',debate?35:career?30:6],['dialogue',(career||debate)?12:4],['checklist',3],['exercises',12]]) assert.equal(l[key].length,length,l.id+' '+key);
    assert.deepEqual(l.dialogue.map(s=>s.slice(0,2)),Array.from({length:(career||debate)?12:4},(_,i)=>i%2?'B:':'A:'));
    assert.ok(words(l.reading)>=100,l.id+' reading length');
    const [lo,hi]=ranges[level];
    assert.ok(words(l.modelResponse)>=lo && words(l.modelResponse)<=hi,l.id+' model length');
    for(const [word,definition] of l.vocabulary) {
      assert.ok(word.trim()&&definition.trim());
      const key=course+':'+normalized(word);
      assert.ok(!vocabSeen.has(key),key);
      vocabSeen.add(key);
    }
    const prompts=new Set();
    for(const q of l.exercises) {
      assert.equal(q.length,5);
      assert.ok(q.every(s=>typeof s==='string'&&s.trim()));
      assert.ok(!q[0].includes('___'),'Advanced graded questions are multiple choice');
      assert.ok(!prompts.has(normalized(q[0])),l.id+' duplicate prompt');
      prompts.add(normalized(q[0]));
      assert.equal(new Set(q.slice(1).map(normalized)).size,4,l.id+' duplicate choice');
    }
    questions+=l.exercises.length;
    const snapshot=JSON.stringify(l.exercises);
    const positions=l.exercises.map(()=>new Set());
    let seed=0x12345678;
    const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
    for(let k=0;k<150;k++) {
      const rendered=makeExerciseOptions(l.exercises,l.id,true,random);
      for(let i=0;i<rendered.length;i++) {
        const q=l.exercises[i], opts=rendered[i];
        assert.deepEqual([...opts].sort(),q.slice(1).sort());
        positions[i].add(opts.indexOf(q[1]));
      }
      trials++;
    }
    assert.ok(positions.every(p=>p.size===4),l.id+' all answer positions sampled');
    assert.equal(JSON.stringify(l.exercises),snapshot,'question bank mutated');
    assert.equal(Math.ceil(l.exercises.length*.8),10);
  }
}
}
assert.equal(questions,156);
assert.equal(vocabSeen.size,131);
assert.equal(trials,1950);
// Default ordering of legacy two-choice exercises must be unchanged.
const legacy=[['First','correct1','other1'],['Second','correct2','other2']];
assert.deepEqual(makeExerciseOptions(legacy,'a1-de-01',false),[['other1','correct1'],['correct2','other2']]);
assert.deepEqual(makeExerciseOptions(legacy,'a1-en-02',false),[['correct1','other1'],['other2','correct2']]);
const app=readFileSync(new URL('../src/App.tsx',import.meta.url),'utf8');
const viewer=readFileSync(new URL('../src/components/AdvancedLessonViewer.tsx',import.meta.url),'utf8');
const engine=readFileSync(new URL('../src/components/learning/ExerciseEngine.tsx',import.meta.url),'utf8');
assert.match(app,/\.\.\.advancedLessons/);
assert.match(app,/advancedLessons\.find\(l=>l\.id===page\)/);
assert.match(app,/advancedLessons\.some\(l => l\.course === c && l\.level === level\)/);
assert.match(app,/\.\.\.advancedLessons,\.\.\.units\]\.filter\(l=>l\.course===course\)/);
const picker=readFileSync(new URL('../src/components/LevelMenu.tsx',import.meta.url),'utf8');
assert.match(picker,/lessons\.filter\(row=>row\.level===l\)/);
assert.match(picker,/open\(row\.id\)/);
assert.match(app,/changeProgress\(advancedLesson\.id\)/);
assert.match(app,/changeProgress\(fullLesson\.id\)/);
assert.match(viewer,/level=\{l\.level\}/);
assert.match(viewer,/questions=\{l\.exercises\}/);
assert.match(viewer,/shuffleChoices/);
assert.match(engine,/shuffleChoices=false/);
assert.match(engine,/Math\.ceil\(questions\.length\*\.8\)/);
assert.match(engine,/setOptionOrder\(makeExerciseOptions/);
// Structural verification is not a substitute for running the React application.
console.log('PASS: 13 B1–C2 lessons across DE/EN/FR; 156 questions, 131 vocabulary cards, 39 objectives');
console.log('PASS: 13 original reading passages, 13 complete model responses within the stated word ranges');
console.log('PASS: 1,950 seeded shuffle trials; every correct answer position reached; no duplicate choices or mutation');
console.log('PASS: legacy choice order unchanged; advanced completion threshold 10/12');
console.log('PASS: catalogue, recommendation, viewer and progress source integration checks');
console.log('ALL ADVANCED CURRICULUM STRUCTURAL TESTS PASSED');

import {Mistake} from './Mistakes';
import {TeachingText, ColorKey} from './TeachingText';
import {basics} from '../courses/grammar/basics';
import {situations} from '../courses/grammar/situations';
import {useState} from 'react';
import type {Course} from '../courses/catalog';
import type {Stage} from '../courses/pathways/catalog';
import de from '../courses/grammar/de';
import en from '../courses/grammar/en';
import fr from '../courses/grammar/fr';
import {practice} from '../courses/grammar/practice';
import {workshops} from '../courses/grammar/workshops';
import {useLessonSpeech} from '../audio/useSpeechPlayback';
import {speechPlayback} from '../audio/speechPlayback';
import Flashcards from './learning/Flashcards';
import {lessonLabels} from './lessonLabels';
import './grammarPath.css';

const ui={
 de:['Dein Grammatikplan','Grammatik','Personen','Dialog','Wörter','Üben','Wähle eine Person. Achte auf die Verbform.','Welche Form fehlt?','Lösung zeigen','Weiter','Ein Beispiel aus dem Alltag','Zurück','Die Übungen hier dienen der Vorbereitung. Dein Ergebnis zählt erst im Lektionstest.'],
 en:['Your grammar plan','Grammar','Pronouns','Dialogue','Words','Practice','Choose a person and listen for the verb form.','What goes in the gap?','Show answer','Next','An everyday example','Back','These activities are for practice. Only the lesson test counts towards completion.'],
 fr:['Ton parcours de grammaire','Grammaire','Pronoms','Dialogue','Mots','Exercices','Choisis une personne et écoute la forme du verbe.','Quelle forme manque ?','Voir la réponse','Suite','Un exemple du quotidien','Retour','Ces exercices servent à te préparer. Seul le test de la leçon compte pour ta progression.']
};
export default function GrammarPath({course,level}:{course:Course;level:Stage|'A1'}){
 const [tab,change]=useState(0),[index,select]=useState(0),[who,choose]=useState(0);
 const [show,reveal]=useState(false),[error,fail]=useState(false),[guess,write]=useState('');
 const t=ui[course],labels=lessonLabels(course);
 const speak=useLessonSpeech(course,()=>fail(true),()=>fail(false));
 const topics=level==='A1'?basics[course].topics:{de,en,fr}[course][level];
 const [name,rule,example]=topics[index].split('|');
 const stage=['A2','B1','B2','C1','C2','A1'].indexOf(level);
 const [start,focus,end]=(tab===4?level==='A1'?basics[course].tasks[index]:practice[course][stage][index]:example).split(/\[([^\]]+)\]/);
 const [scene,people,forms,tail,conversation,lexicon]=level==='A1'?basics[course].lab:workshops[course][stage];
 const subjects=people.split('|'),verb=forms.split('|')[who],subject=subjects[who].split(' (')[0];
 const prefix=subject+(subject.endsWith('’')?'':' ');
 const words=lexicon.split('|').map(s=>s.split('=') as [string,string]);
 const lines=conversation.split('|');
 function move(i:number,n=index){speechPlayback.stop();change(i);select(n);write('');reveal(false);fail(false)}
 function listen(text:string){
   return <button className="secondary" aria-label={labels.audio+' · '+text} onClick={()=>speak(text)}>{speak.label?.(text,labels.audio)}</button>;
 }
 const norm=(s:string)=>s.trim().toLowerCase().replace(/’/g,"'").replace(/\s+/g,' ');
 return <section className="grammar-path" lang={course}>
   <h3>{t[0]} · {level}</h3>
   <div className="gp-nav">{t.slice(1,6).map((s,i)=><button key={s} aria-pressed={tab===i} onClick={()=>move(i)}>{i+1} · {s}</button>)}</div>
   {error && <p role="alert">{labels.audioError}</p>}
   {(tab===0 || tab===4) && <>
     <label>{t[1]} · {index+1} / {topics.length}
       <select value={index} onChange={e=>move(tab,Number(e.target.value))}>
         {topics.map((row,i)=><option key={i} value={i}>{i+1}. {row.split('|')[0]}</option>)}
       </select>
     </label>
     <div aria-live="polite">
       {tab===0 ? <>
         <ColorKey course={course}/>{rule.split(/(?<=[.!?])\s+/).map(s=><p key={s}><TeachingText course={course} text={s}/></p>)}
         <h4>{t[10]}</h4>
       </> : <><h4>{t[7]}</h4><small>{focus.replace(/[\p{L}\p{N}]+/gu,w=>w[0]+'·'.repeat(w.length-1))}</small></>}
       <p className="gp-example"><TeachingText course={course} text={start} example/><mark>{tab===0||show?focus:'___'}</mark><TeachingText course={course} text={end} example/></p>
       {tab===4 && <>
         <input autoComplete="off" aria-label={t[7]} value={guess} disabled={show} onChange={e=>write(e.target.value)} onKeyDown={e=>{if(e.key==='Enter')reveal(true)}}/>
         {!show?<button className="secondary" onClick={()=>reveal(true)}>{t[8]}</button>:<>
           <p>{guess.trim()?(norm(focus)===norm(guess)?labels.correct:t[10]+' · '+focus):name}</p>
           <p><TeachingText course={course} text={rule}/></p></>}
       </>}
       {(tab===0||show) && listen(start+focus+end)}
       {tab===0 && situations[course][stage][index].split('|').map(line=>{
         const [a,b,c]=line.split(/\[([^\]]+)\]/);
         return <div key={line}><p className="gp-example"><TeachingText course={course} text={a} example/><mark>{b}</mark><TeachingText course={course} text={c} example/></p>{listen(a+b+c)}</div>;
       })}
     </div>
     <div className="gp-nav">
       {index>0 && <button onClick={()=>move(tab,index-1)}>← {t[11]}</button>}
       <button onClick={()=>move(tab===0?4:0)}>{tab===0?t[5]:t[1]}</button>
       {index+1<topics.length && <button onClick={()=>move(tab,index+1)}>{t[9]} →</button>}
     </div>
     {tab===4 && <small>{t[12]}</small>}
   </>}
   {tab===0 && <Mistake course={course} level={level}/>}
   {tab>0 && tab<4 && <h4>{scene} · {topics[0].split('|')[0]}</h4>}
   {tab===1 && <>
     <p>{t[6]}</p>
     <div className="gp-nav">{subjects.map((s,i)=><button key={s} aria-pressed={who===i} onClick={()=>{speechPlayback.stop();choose(i)}}>{s}</button>)}</div>
     <p className="gp-example" aria-live="polite"><b>{prefix}</b><mark>{verb}</mark> {tail}</p>
     {listen(prefix+verb+' '+tail)}
   </>}
   {tab===2 && <>
     {lines.map((line,i)=><div key={i} className="gp-line"><b>{i%2?'B':'A'}</b><span>{line}</span>{listen(line)}</div>)}
     {listen(lines.join(' '))}
   </>}
   {tab===3 && <>
     {words.map(([word,meaning])=><div className="gp-line" key={word}><b>{word}</b><span>{meaning}</span>{listen(word)}</div>)}
     <Flashcards course={course} level={level} words={words} speak={speak} labels={labels}/>
   </>}
 </section>;
}

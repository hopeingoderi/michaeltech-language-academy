import {useState} from 'react';
import type {SpeechAction} from '../../audio/useSpeechPlayback';
import {speechPlayback} from '../../audio/speechPlayback';
import type {Course} from '../../courses/catalog';
import {makeDeck,type phrases} from '../../courses/levelWords';
import './cards.css';
const ui={
 de:['Mischen','Richtung wechseln','Schwierig','Nur schwierige','Alle Karten','Im Satz','Lektion','Niveau'],
 en:['Shuffle','Reverse','Difficult','Difficult only','All cards','In context','Lesson','Level'],
 fr:['Mélanger','Inverser','Difficile','Difficiles seulement','Toutes les cartes','En contexte','Leçon','Niveau']
};
export default function Flashcards({words,speak,labels,course,level,context=[]}:{
 words:[string,string][];speak:SpeechAction;course:Course;level:keyof typeof phrases;context?:string[];
 labels:{cards:string;flip:string;next:string;prev:string;audio:string}
}){
 const [guess,type]=useState(''),[checked,check]=useState(false);
 const test={de:['Wort aus dem Gedächtnis schreiben','Prüfen','Richtig','Lösung'],en:['Type the term from memory','Check','Correct','Answer'],fr:['Écris le mot de mémoire','Vérifier','Correct','Solution']}[course];
 const norm=(v:string)=>v.normalize('NFC').trim().toLowerCase().replace(/’/g,"'").replace(/\s+/g,' ').replace(/[.!?]+$/,'');
 const [deck]=useState(()=>makeDeck(words,course,level));
 const [order,sort]=useState(()=>deck.map((_,i)=>i));
 const [index,setIndex]=useState(0),[flipped,flip]=useState(false),[reverse,swap]=useState(false);
 const [hard,mark]=useState<number[]>([]),[review,filter]=useState(false);
 const active=review?order.filter(n=>hard.includes(n)):order;
 const at=Math.min(index,active.length-1),id=active[at];
 const [word,translation]=deck[id],t=ui[course],flag=hard.includes(id);
 const line=context.flatMap(s=>s.replace(/^[AB]:\s*/,'').split(/(?<=[.!?])\s+/)).find(s=>s.toLowerCase().includes(word.toLowerCase()));
 function move(n:number){speechPlayback.stop();setIndex(n);flip(false)}
 function shuffle(){
   const a=[...order];
   for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
   sort(a);move(0);
 }
 function difficult(){
   mark(flag?hard.filter(n=>n!==id):[...hard,id]);
   if(review){if(hard.length===1)filter(false);move(Math.max(0,Math.min(at,hard.length-2)))}
 }
 return <section className="deck">
   <h2>{labels.cards} · {level}</h2>
   <div className="deck-controls">
    <button className="secondary" onClick={shuffle}>{t[0]}</button>
    <button className="secondary" aria-pressed={reverse} onClick={()=>{swap(!reverse);move(at)}}>{t[1]}</button>
    <button className="secondary" disabled={!hard.length} onClick={()=>{filter(!review);move(0)}}>{review?t[4]:t[3]} ({hard.length})</button>
   </div>
   <progress value={at+1} max={active.length}/>
   <button className="deck-face" aria-pressed={flipped} onClick={()=>flip(!flipped)}>
    <small>{words.some(w=>w[0]===word)?t[6]:t[7]+' '+level} · {at+1} / {active.length}</small>
    <strong aria-live="polite">{flipped!==reverse?translation:word}</strong>
    <small>↻ {labels.flip}</small>
   </button>
   <div className="deck-controls">
    <button className="secondary" disabled={!at} onClick={()=>move(at-1)}>← {labels.prev}</button>
    <button className="secondary" onClick={()=>speak(word)}>{speak.label?.(word,labels.audio)??labels.audio}</button>
    <button className="secondary" aria-pressed={flag} onClick={difficult}>☆ {t[2]}</button>
    <button className="secondary" disabled={at===active.length-1} onClick={()=>move(at+1)}>{labels.next} →</button>
   </div>
   {reverse && <div className="deck-quiz">
     <label>{test[0]}<input autoComplete="off" value={guess} onChange={e=>{type(e.target.value);check(false)}} onKeyDown={e=>{if(e.key==='Enter' && guess.trim())check(true)}}/></label>
     <button className="secondary" disabled={!guess.trim()} onClick={()=>check(true)}>{test[1]}</button>
     <p role="status">{checked && (norm(guess)===norm(word)?test[2]:test[3]+' · '+word)}</p>
   </div>}
   {line && <details key={id}><summary>{t[5]}</summary><p>{line}</p><button className="secondary" onClick={()=>speak(line)}>{speak.label?.(line,labels.audio)??labels.audio}</button></details>}
 </section>;
}

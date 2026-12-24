import {useState, useEffect, useRef} from 'react';
import {loadExerciseResults, saveExerciseResult} from '../../lib/cloudSync';
import { makeExerciseOptions, type ExerciseQuestion } from './exerciseChoices';
import { exerciseInstruction } from '../didacticContent';
export const normalize=(s:string)=>s.normalize('NFC').trim().toLocaleLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ').replace(/[.!?]+$/,'').trim();
export default function ExerciseEngine({questions,id,onComplete,labels,course,userId,shuffleChoices=false}:{userId:string;questions:ExerciseQuestion[];shuffleChoices?:boolean;course?:'de'|'en'|'fr';id:string;onComplete:()=>void;labels:{exercises:string;check:string;retry:string;correct:string;wrong:string;solution:string;type:string;result:string;best:string;pass:string;fail:string}}){
 const [answers,setAnswers]=useState<Record<number,string>>({});const [checked,setChecked]=useState<Record<number,boolean>>({});
 const [optionOrder,setOptionOrder]=useState(()=>makeExerciseOptions(questions,id,shuffleChoices));
 const [best,setBest]=useState<number|null>(null);
 const [status,setStatus]=useState<'loading'|'ready'|'saving'|'error'>('loading');
 const [pending,setPending]=useState<number|null>(null);
 const [reload,setReload]=useState(0);
 const live=useRef(false);
 const busy=useRef(false);
 const messages={
  de:{loading:'Cloud: Bestleistung wird geladen…',ready:'Cloud: Bestleistung synchronisiert',saving:'Cloud: Ergebnis wird gespeichert…',error:'Cloud: Synchronisation fehlgeschlagen.',retry:'Cloud erneut versuchen'},
  en:{loading:'Cloud: loading best score…',ready:'Cloud: best score synced',saving:'Cloud: saving result…',error:'Cloud: sync failed.',retry:'Retry cloud sync'},
  fr:{loading:'Cloud : chargement du score…',ready:'Cloud : score synchronisé',saving:'Cloud : enregistrement…',error:'Cloud : échec de synchronisation.',retry:'Réessayer la synchronisation'}
 }[course??'de'];
 useEffect(()=>{
  live.current=true;
  let cancelled=false;
  setStatus('loading');
  void loadExerciseResults(userId).then(results=>{
   if(!cancelled){setBest(results[id]??0);setStatus('ready');}
  }).catch(()=>{if(!cancelled)setStatus('error');});
  return ()=>{cancelled=true;live.current=false;};
 },[userId,id,reload]);
 async function persist(total:number){
  if(busy.current)return;
  busy.current=true;setPending(total);setStatus('saving');
  try{
   await saveExerciseResult(id,total,userId);
   const results=await loadExerciseResults(userId);
   if(live.current){setBest(results[id]??total);setPending(null);setStatus('ready');}
  }catch{if(live.current)setStatus('error');}
  finally{busy.current=false;}
 }
 const count=Object.keys(checked).length; const score=questions.filter((q,i)=>checked[i]&&normalize(answers[i]||'')===normalize(q[1])).length;
 function check(i:number){if(status!=='ready'||busy.current||checked[i]||!answers[i]?.trim())return;const next={...checked,[i]:true};setChecked(next);if(Object.keys(next).length===questions.length){const total=questions.filter((q,j)=>normalize(answers[j]||'')===normalize(q[1])).length;void persist(total);if(total>=Math.ceil(questions.length*.8))onComplete();}}
 return <section><h2>{labels.exercises} ({questions.length})</h2><progress max={questions.length} value={count}/><p>{count}/{questions.length} · {labels.best}: {best===null?'—':best}/{questions.length}</p><p role="status">{messages[status]}</p>{status==='error'&&<button className="secondary" onClick={()=>{if(pending!==null)void persist(pending);else setReload(v=>v+1);}}>{messages.retry}</button>}{questions.map((q,i)=>{const typed=q[0].includes('___');const correct=normalize(answers[i]||'')===normalize(q[1]);return <section key={i}><p className="didactic-instruction">{exerciseInstruction(id,i,course,typed)}</p><h3>{i+1}. {q[0]}</h3>{typed?<input className="secondary" style={{width:'100%',font:'inherit'}} aria-label={`${labels.type} ${i+1}`} placeholder={labels.type} disabled={checked[i]} value={answers[i]||''} onChange={e=>setAnswers(a=>({...a,[i]:e.target.value}))} onKeyDown={e=>{if(e.key==='Enter')check(i);}}/>:optionOrder[i].map(o=><button key={o} aria-pressed={answers[i]===o} className={'option '+(answers[i]===o?'chosen':'')} disabled={checked[i]} onClick={()=>setAnswers(a=>({...a,[i]:o}))}>{o}</button>)}{checked[i]?<p role="status" className={'option '+(correct?'good':'bad')}>{correct?labels.correct:labels.wrong} · {labels.solution}: {q[0].includes('___')?q[0].replace('___',q[1]):q[1]}</p>:<button className="primary" disabled={status!=='ready'||!answers[i]?.trim()} onClick={()=>check(i)}>{labels.check}</button>}</section>;})}{count===questions.length&&<div role="status"><h2>{labels.result}: {score}/{questions.length}</h2><p>{score>=Math.ceil(questions.length*.8)?labels.pass:labels.fail}</p><button className="primary" disabled={status!=='ready'} onClick={()=>{setAnswers({});setChecked({});setOptionOrder(makeExerciseOptions(questions,id,shuffleChoices));}}>{labels.retry}</button></div>}</section>;
}

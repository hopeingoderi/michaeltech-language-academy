import './choice-group.css';
import {useState, useEffect, useRef} from 'react';
import {loadExerciseResults, saveExerciseResult} from '../../lib/cloudSync';
import { makeExerciseOptions, type ExerciseQuestion } from './exerciseChoices';
import { exerciseInstruction } from '../didacticContent';
export const normalize=(s:string)=>s.normalize('NFC').trim().toLocaleLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ').replace(/[.!?]+$/,'').trim();
export default function ExerciseEngine({hints,review,questions,id,onComplete,labels,course,userId,shuffleChoices=false}:{hints?:string[];review?:(missed:number[])=>React.ReactNode;userId:string;questions:ExerciseQuestion[];shuffleChoices?:boolean;course?:'de'|'en'|'fr';id:string;onComplete:()=>void;labels:{exercises:string;check:string;retry:string;correct:string;wrong:string;solution:string;type:string;result:string;best:string;pass:string;fail:string}}){
 const [answers,setAnswers]=useState<Record<number,string>>({});const [checked,setChecked]=useState<Record<number,boolean>>({});
 const [optionOrder,setOptionOrder]=useState(()=>makeExerciseOptions(questions,id,shuffleChoices));
 const [best,setBest]=useState<number|null>(null);
 const [status,setStatus]=useState<'loading'|'ready'|'saving'|'error'>('loading');
 const [pending,setPending]=useState<number|null>(null);
 const [reload,setReload]=useState(0);
 const live=useRef(false);
 const busy=useRef(false);
 const graded=useRef<Record<number,boolean>>({});
 const latestAnswers=useRef<Record<number,string>>({});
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
 function check(i:number,value=latestAnswers.current[i]){
  if(status!=='ready'||busy.current||graded.current[i]||!value?.trim())return;
  const nextAnswers={...latestAnswers.current,[i]:value};
  const next={...graded.current,[i]:true};
  latestAnswers.current=nextAnswers;graded.current=next;
  setAnswers(nextAnswers);setChecked(next);
  if(Object.keys(next).length===questions.length){
   const total=questions.filter((q,j)=>normalize(nextAnswers[j]||'')===normalize(q[1])).length;
   void persist(total);if(total>=Math.ceil(questions.length*.8))onComplete();
  }
 }

 return <section className="mt-exercise-engine"><h2>{labels.exercises} ({questions.length})</h2><progress max={questions.length} value={count}/><p>{count}/{questions.length} · {labels.best}: {best===null?'—':best}/{questions.length}</p><p role="status">{messages[status]}</p>{status==='error'&&<button className="secondary" onClick={()=>{if(pending!==null)void persist(pending);else setReload(v=>v+1);}}>{messages.retry}</button>}{questions.map((q,i)=>{const typed=q[0].includes('___');const correct=normalize(answers[i]||'')===normalize(q[1]);return <section className="mt-exercise-question" key={i}><p className="didactic-instruction">{exerciseInstruction(id,i,course,typed)}</p><h3>{i+1}. {q[0]}</h3>{typed?<input className="secondary" style={{width:'100%',font:'inherit'}} aria-label={`${labels.type} ${i+1}`} placeholder={labels.type} disabled={checked[i]} value={answers[i]||''} onChange={e=>{latestAnswers.current={...latestAnswers.current,[i]:e.target.value};setAnswers(latestAnswers.current);}} onKeyDown={e=>{if(e.key==='Enter')check(i);}}/>:<div className="mt-choice-group" role="group" aria-label={q[0]}>{optionOrder[i].map((o,j)=><button key={o} aria-pressed={answers[i]===o} className={'option '+(checked[i]?(normalize(o)===normalize(q[1])?'good':answers[i]===o?'bad':''):'')} disabled={checked[i]||status!=='ready'} onClick={()=>check(i,o)}><span className="mt-choice-letter" aria-hidden="true">{String.fromCharCode(65+j)}</span><span>{o}</span><span className="mt-choice-mark" aria-hidden="true">{checked[i]&&normalize(o)===normalize(q[1])?'✓':checked[i]&&answers[i]===o?'×':answers[i]===o?'●':'○'}</span></button>)}</div>}{checked[i]?<p role="status" className={'option '+(correct?'good':'bad')}>{correct?labels.correct:labels.wrong} · {labels.solution}: {q[0].includes('___')?q[0].replace('___',q[1]):q[1]}</p>:typed?<button className="primary" disabled={status!=='ready'||!answers[i]?.trim()} onClick={()=>check(i)}>{labels.check}</button>:null}{checked[i]&&hints?.[i]&&<p className="ap-note">{hints[i]}</p>}</section>;})}{count===questions.length&&<div role="status"><h2>{labels.result}: {score}/{questions.length}</h2><p>{score>=Math.ceil(questions.length*.8)?labels.pass:labels.fail}</p>{review?.(questions.flatMap((q,i)=>normalize(answers[i]||"")===normalize(q[1])?[]:[i]))}<button className="primary" disabled={status!=='ready'} onClick={()=>{latestAnswers.current={};graded.current={};setAnswers({});setChecked({});setOptionOrder(makeExerciseOptions(questions,id,shuffleChoices));}}>{labels.retry}</button></div>}</section>;
}

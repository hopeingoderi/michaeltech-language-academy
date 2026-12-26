import { Children, useRef, useState, type ReactNode } from 'react';
import { speechPlayback } from '../audio/speechPlayback';
import { lessonLabels } from './lessonLabels';
import type { FoundationLanguage as Course } from '../courses/foundation';
import './a2Practice.css';
import './lessonPath.css';

const copy={
  de:{path:'Lernweg', activities:'Aktivitäten',steps:['Überblick','Grammatik','Wortschatz','Hören','Anwenden','Test'],
    listen:['Dialog','Lesen','Hörtraining'],grammar:['Erklärung','Satzbau'],extra:['Lücken','Wörter','Karten','Wiederholen','Abrufen']},
  en:{path:'Lesson steps', activities:'Activities',steps:['Overview','Grammar','Vocabulary','Listening','Your turn','Test'],
    listen:['Dialogue','Reading','Listening practice'],grammar:['Explanation','Sentence builder'],extra:['Fill the gap','Words','Cards','Review','Recall']},
  fr:{path:'Étapes de la leçon', activities:'Activités',steps:['Aperçu','Grammaire','Vocabulaire','Écoute','À toi','Test'],
    listen:['Dialogue','Lecture','Entraînement'],grammar:['Explication','Construction'],extra:['À compléter','Mots','Cartes','Révision','Rappel']}
};

export function useLessonPath(course:Course,names=copy[course].steps){
  const [step,setStep]=useState(0);
  const heading=useRef<HTMLHeadingElement>(null);
  function go(n:number){
    speechPlayback.stop();
    setStep(n);
    requestAnimationFrame(()=>{
      heading.current?.focus({preventScroll:true});
      heading.current?.scrollIntoView({block:'start'});
    });
  }
  const menu=<><div role="group" aria-label={copy[course].path} className="ap-path">
    {names.map((name,n)=><button key={name} type="button" aria-current={step===n?'step':undefined}
      onClick={()=>go(n)}><small>0{n+1}</small>{name}</button>)}
    </div>
    <h2 ref={heading} tabIndex={-1} className="ap-heading">{names[step]} <small>{step+1} / {names.length}</small></h2></>;
  const footer=<div className="ap-footer">
    {step>0 && <button className="secondary" onClick={()=>go(step-1)}>← {lessonLabels(course).prev}</button>}
    {step<names.length-1 && <button className="primary" onClick={()=>go(step+1)}>{names[step+1]} →</button>}
  </div>;
  return {menu,step,footer};
}

export function Tools({course,kind='grammar',names,children}:{
  course:Course; kind?:'listen'|'grammar'|'words'|'foundation'|'advanced'; names?:string[]; children:ReactNode
}){
  const [open,setOpen]=useState(0);
  const t=copy[course];
  const top=useRef<HTMLButtonElement>(null);
  const labels=names??(kind==='words'?t.extra.slice(0,4):kind==='foundation'?t.extra.slice(1,4):
    kind==='advanced'?[t.extra[4],...t.extra.slice(1,4)]:t[kind]);
  return <div className="lp-tools">
    <div className="lp-options" role="group" aria-label={t.activities}>
      {labels.map((label,i)=><button ref={i===1?top:undefined} key={label} type="button" aria-pressed={open===i}
        onClick={()=>{speechPlayback.stop();setOpen(i)}}>{label}</button>)}
    </div>
    {Children.toArray(children).map((part,i)=><div key={i} hidden={i!==open}>{part}</div>)}
    {kind==='grammar' && !names && open===0 && <button type="button" className="primary ov-builder" onClick={()=>{
      speechPlayback.stop();setOpen(1);
      top.current?.focus({preventScroll:true});top.current?.scrollIntoView({block:'center'});
    }}>{({de:'Zur Satzbau-Werkstatt',en:'Open sentence builder',fr:'Atelier de construction'})[course]} →</button>}
  </div>;
}

export function Terms({value,words}:{value:string;words:[string,string][]}){
  const terms=words.map(([word])=>word.trim()).filter(word=>word.length>2)
    .sort((a,b)=>b.length-a.length).map(word=>word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));
  if(!terms.length) return <>{value}</>;
  const pattern=new RegExp('(?<![\\p{L}\\p{N}])('+terms.join('|')+')(?![\\p{L}\\p{N}])','giu');
  return <>{value.split(pattern).map((chunk,i)=>i%2?<mark key={i}>{chunk}</mark>:chunk)}</>;
}

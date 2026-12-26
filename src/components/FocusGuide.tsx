import {TeachingText} from './TeachingText';
import { useState } from 'react';
import type { SpeechAction } from '../audio/useSpeechPlayback';
import type { a2Catalog } from '../courses/a2Catalog';
import { guides } from '../courses/a2Guides';
import { speechPlayback } from '../audio/speechPlayback';
import { lessonLabels } from './lessonLabels';

const labels={
  de:['Schlüsselbegriffe','Beispiel','Vergleiche','Merke dir','Nächster Begriff'],
  en:['Key terms','Example','Compare','Remember','Next term'],
  fr:['Notions clés','Exemple','Compare','À retenir','Notion suivante']
};

export default function FocusGuide({lesson,speak}:{lesson:typeof a2Catalog[number];speak:SpeechAction}){
  const [index,set]=useState(0);
  const list=guides[lesson.id], [title,first,rule,second,tip]=list[index];
  const t=labels[lesson.course];
  function select(i:number){speechPlayback.stop();set(i)}
  function sample(value:string,n:number){
    const plain=value.replace(/[\[\]]/g,'');
    return <div className={'lp-example lp-tone'+n}>
      <small>{t[n]}</small>
      <p>{value.split(/[\[\]]/).map((chunk,i)=>i%2?<mark key={i}>{chunk}</mark>:chunk)}</p>
      <button className="secondary" onClick={()=>speak(plain)}>{speak.label?.(plain,lessonLabels(lesson.course).audio)}</button>
    </div>;
  }
  return <div className="lp-guide">
    <div className="lp-index" role="group" aria-label={t[0]}>
      {list.map(([term],i)=><button key={term} aria-pressed={index===i} onClick={()=>select(i)}>0{i+1} · {term}</button>)}
    </div>
    <h3 aria-live="polite">{title}</h3>
    <p><TeachingText course={lesson.course} text={rule}/></p>
    <div className="lp-pair">{sample(first,1)}{sample(second,2)}</div>
    <p className="lp-tip"><b>{t[3]}</b><TeachingText course={lesson.course} text={tip}/></p>
    {index<list.length-1 && <button className="secondary" onClick={()=>select(index+1)}>{t[4]} →</button>}
  </div>;
}

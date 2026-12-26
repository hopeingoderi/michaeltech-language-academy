import { useState } from 'react';
import type { A2Lesson } from '../courses/a2';
import type { SpeechAction } from '../audio/useSpeechPlayback';
import { lessonLabels } from './lessonLabels';

const titles={
  de:['Welches Wort passt?', 'Tipp anzeigen', 'Alle Wörter im Kontext gelöst.'],
  en:['Which word fits?', 'Show hint', 'You completed every sentence.'],
  fr:['Quel mot convient ?', 'Afficher un indice', 'Toutes les phrases sont complètes.']
};

function shuffled(items:number[]){
  const copy=items.slice();
  for(let n=copy.length-1;n>0;n--){
    const k=Math.floor(Math.random()*(n+1));
    [copy[k],copy[n]]=[copy[n],copy[k]];
  }
  return copy;
}

export default function A2Recall({lesson:l,speak}:{lesson:A2Lesson;speak:SpeechAction}){
  const labels=lessonLabels(l.course);
  const [title,hint,done]=titles[l.course];
  const words=l.vocabulary;
  const indexes=words.map((_,i)=>i);
  function round(){
    return shuffled(indexes).map(id=>({
      id, options:shuffled([id,...shuffled(indexes.filter(n=>n!==id)).slice(0,3)])
    }));
  }
  const [cards,setCards]=useState(round);
  const [position,move]=useState(0);
  const [selection,select]=useState(-1);
  const [help,show]=useState(false);
  const [missed,remember]=useState<number[]>([]);
  const card=cards[position];
  const [word,meaning]=words[card.id];
  const lines=[...l.dialogue.map(line=>line.slice(3)),l.reading].flatMap(line=>line.split(/(?<=[.!?])\s+/));
  const sentence=lines.find(s=>s.toLowerCase().includes(word.toLowerCase())) ?? word;
  const start=sentence.toLowerCase().indexOf(word.toLowerCase());
  const correct=selection===card.id;
  const last=position===cards.length-1;
  function reset(){
    select(-1);show(false);
  }
  function restart(review:boolean){
    const next=round();
    setCards(review?next.filter(c=>missed.includes(c.id)):next);
    move(0);remember([]);reset();
  }
  return <section className="ap-recall">
    <div className="ap-line"><h3>{title}</h3><b>{position+1} / {cards.length}</b></div>
    <progress max={cards.length} value={position+Number(correct)} aria-label={title}/>
    <p aria-live="polite">{correct?sentence:sentence.slice(0,start)+' ___ '+sentence.slice(start+word.length)}</p>
    <div role="group" aria-label={title} className="ap-grid">
      {card.options.map(i=><button type="button" key={i} disabled={correct}
        aria-pressed={selection===i} className={selection===i?(correct?'good':'bad'):'secondary'}
        onClick={()=>{
          select(i);
          if(i!==card.id) show(true);
          if(i!==card.id && !missed.includes(card.id)) remember([...missed,card.id]);
        }}>{words[i][0]}</button>)}
    </div>
    <p role="status">{correct ? (last?done:labels.correct) : selection>=0 ? labels.wrong : ''}</p>
    <div className="ap-tools">
      {!correct && <button onClick={()=>show(!help)} aria-expanded={help}>{help?({de:'Tipp ausblenden',en:'Hide hint',fr:'Masquer l’indice'}[l.course]):hint}</button>}
      {(help||correct) && <strong>{meaning}</strong>}
      {correct && <button onClick={()=>speak(sentence)}>{speak.label?.(sentence,labels.audio)}</button>}
      {correct && !last && <button onClick={()=>{move(position+1);reset()}}>{labels.next} →</button>}
      {correct && last && <>
        {missed.length>0 && <button onClick={()=>restart(true)}>{labels.retry} · {missed.length}/{cards.length}</button>}
        <button onClick={()=>restart(false)}>{labels.retry} · {words.length}</button>
      </>}
    </div>
  </section>;
}

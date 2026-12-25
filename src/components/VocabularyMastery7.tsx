import './learning/choice-group.css';
import type { SpeechAction } from '../audio/useSpeechPlayback';
import { useState } from 'react';
import type { FoundationLesson } from '../courses/foundation';
import './vocabulary-mastery7.css';
const labels = {
 de: {title:'Wortschatz-Werkstatt', learn:'Entdecken', quiz:'Trainieren', listen:'Anhören', reveal:'Übersetzung anzeigen', hide:'Übersetzung verbergen', prev:'Zurück', next:'Weiter', prompt:'Welche Übersetzung passt?', check:'Prüfen', correct:'Richtig!', wrong:'Die richtige Antwort lautet:', restart:'Neu beginnen', all:'Alle Wörter', context:'Beispiele aus der Lektion', score:'Richtige Antworten', empty:'Keine Wörter verfügbar.', noQuiz:'Für diese Übung sind mindestens zwei verschiedene Übersetzungen nötig.'},
 en: {title:'Vocabulary workshop', learn:'Discover', quiz:'Practise', listen:'Listen', reveal:'Show translation', hide:'Hide translation', prev:'Previous', next:'Next', prompt:'Which translation matches?', check:'Check', correct:'Correct!', wrong:'The correct answer is:', restart:'Start again', all:'All words', context:'Examples from the lesson', score:'Correct answers', empty:'No words available.', noQuiz:'This exercise needs at least two different translations.'},
 fr: {title:'Atelier de vocabulaire', learn:'Découvrir', quiz:'S’entraîner', listen:'Écouter', reveal:'Afficher la traduction', hide:'Masquer la traduction', prev:'Précédent', next:'Suivant', prompt:'Quelle traduction correspond ?', check:'Vérifier', correct:'Correct !', wrong:'La bonne réponse est :', restart:'Recommencer', all:'Tous les mots', context:'Exemples de la leçon', score:'Bonnes réponses', empty:'Aucun mot disponible.', noQuiz:'Cet exercice nécessite au moins deux traductions différentes.'}
};

const contextLabels = {
 de: {dialogue:'Dialog', reading:'Lesetext', example:'Beispiel', speaker:'Person', empty:'Für dieses Wort gibt es noch kein Beispiel in der Lektion.'},
 en: {dialogue:'Dialogue', reading:'Reading', example:'Example', speaker:'Speaker', empty:'No lesson example is available for this word yet.'},
 fr: {dialogue:'Dialogue', reading:'Lecture', example:'Exemple', speaker:'Personne', empty:'Aucun exemple de la leçon pour ce mot pour le moment.'}
};
function highlight(text:string, word:string) {
 const needle=word.toLocaleLowerCase();
 if (!needle) return text;
 const parts=[]; let start=0; let pos=text.toLocaleLowerCase().indexOf(needle);
 while(pos>=0){
  parts.push(text.slice(start,pos));
  parts.push(<mark key={pos}>{text.slice(pos,pos+word.length)}</mark>);
  start=pos+word.length;
  pos=text.toLocaleLowerCase().indexOf(needle,start);
 }
 parts.push(text.slice(start)); return parts;
}

export default function VocabularyMastery7({lesson, speak}:{lesson:FoundationLesson; speak: SpeechAction}) {
 return <VocabularySession key={JSON.stringify([lesson.course,lesson.vocabulary,lesson.dialogue,lesson.reading])} lesson={lesson} speak={speak}/>;
}
function VocabularySession({lesson, speak}:{lesson:FoundationLesson; speak: SpeechAction}) {
 const t=labels[lesson.course];
 const c=contextLabels[lesson.course];
 const words=lesson.vocabulary;
 const [index,setIndex]=useState(0);
 const [mode,setMode]=useState<'learn'|'quiz'>('learn');
 const [revealed,setRevealed]=useState(false);
 const [choice,setChoice]=useState('');
 const [results,setResults]=useState<Record<number,boolean>>({});
 const [checked,setChecked]=useState(false);
 if (!words.length) return <p>{t.empty}</p>;
 const [word,translation]=words[index];
 const alternatives=Array.from(new Set(words.map(w=>w[1]))).filter(v=>v!==translation).slice(0,2);
 const options=[...alternatives]; options.splice(index%(options.length+1),0,translation);
 const matches=(s:string)=>s.toLocaleLowerCase().includes(word.toLocaleLowerCase());
 const dialogue=lesson.dialogue.map(s=>{const m=s.match(/^([A-Za-zÀ-ÿ][A-Za-zÀ-ÿ .-]{0,30}):\s*(.+)$/s);return {speaker:m?.[1],text:m?.[2]??s};});
 const reading=lesson.reading.match(/[^.!?]+[.!?]+[»”"']*|[^.!?]+$/g)?.map(s=>s.trim()).filter(Boolean)??[];
 const examples=Array.from(new Set([...dialogue.map(d=>d.text),...reading].filter(matches)));
 const showDialogue=dialogue.some(d=>matches(d.text));
 function move(i:number){setIndex(i);setRevealed(false);setChoice('');setChecked(false);}
 function restart(){setResults({});move(0);}

 return <section className="vm7" aria-label={t.title}>
 <header className="vm7-head"><small>VOCABULARY MASTERY 7.1</small><h3>{t.title}</h3></header>
 <div className="vm7-actions"><button type="button" aria-pressed={mode==='learn'} onClick={()=>{setMode('learn');move(index);}}>{t.learn}</button><button type="button" aria-pressed={mode==='quiz'} onClick={()=>{setMode('quiz');move(index);}}>{t.quiz}</button></div>
 <div className="vm7-meta"><span>{index+1} / {words.length}</span><span>{t.score}: {Object.values(results).filter(Boolean).length} / {words.length}</span></div>
 <progress value={index+1} max={words.length} aria-label={`${index+1} / ${words.length}`}/>
 <div className="vm7-word"><h3>{word}</h3><button type="button" className="secondary" onClick={()=>speak(word)}>{speak.label?.(word,t.listen) ?? ("▶ " + t.listen)}</button>
 {mode==='learn' ? <><button type="button" className="secondary" aria-expanded={revealed} onClick={()=>setRevealed(v=>!v)}>{revealed?t.hide:t.reveal}</button>{revealed&&<p className="vm7-translation">{translation}</p>}<div className="vm71-context">
 <h4>{t.context}</h4>
 {examples.length ? examples.map((s,i)=><article className="vm71-example" key={i}>
 <div className="vm71-example-head"><span>{c.example} {String(i+1).padStart(2,'0')}</span><button type="button" onClick={()=>speak(s)}>{speak.label?.(s,t.listen) ?? ("▶ " + t.listen)}</button></div>
 <p>{highlight(s,word)}</p></article>) : <p>{c.empty}</p>}
 {showDialogue&&<div className="vm71-dialogue"><h4>{c.dialogue}</h4>{dialogue.map((d,i)=><div className="vm71-turn" key={i}><span className="vm71-avatar">{d.speaker?.slice(0,1)??String(i+1)}</span><div className="vm71-bubble"><small>{d.speaker??`${c.speaker} ${i+1}`}</small><p>{highlight(d.text,word)}</p><button type="button" onClick={()=>speak(d.text)}>{speak.label?.(d.text,t.listen) ?? ("▶ " + t.listen)}</button></div></div>)}</div>}
 </div></> : alternatives.length ? <><p>{t.prompt}</p><div className="mt-choice-group" role="group" aria-label={t.prompt}>{options.map((o,j)=><button type="button" key={o} className={checked&&o===translation?"option good":checked&&choice===o?"option bad":"option"} disabled={checked} aria-pressed={choice===o} onClick={()=>{setChoice(o);setChecked(true);setResults(old=>({...old,[index]:o===translation}));}}><span className="mt-choice-letter">{String.fromCharCode(65+j)}</span><span>{o}</span><span className="mt-choice-mark" aria-hidden="true">{checked&&o===translation?"✓":checked&&choice===o?"×":"○"}</span></button>)}</div>{checked&&<p role="status" className={choice===translation?'vm7-good':'vm7-wrong'}>{choice===translation?t.correct:`${t.wrong} ${translation}`}</p>}</>:<p>{t.noQuiz}</p>}
 </div><div className="vm7-actions"><button type="button" className="secondary" disabled={index===0} onClick={()=>move(index-1)}>{t.prev}</button><button type="button" className="secondary" disabled={index===words.length-1} onClick={()=>move(index+1)}>{t.next}</button><button type="button" className="secondary" onClick={restart}>{t.restart}</button></div>
 {mode==='learn'&&<details><summary>{t.all}</summary><ul>{words.map(([w,tr],i)=><li key={i}><button type="button" className="secondary" aria-label={(speak.label?.(w,t.listen) ?? t.listen)+": "+w} onClick={()=>speak(w)}>{speak.symbol?.(w) ?? "▶"}</button> <strong>{w}</strong> — {tr}</li>)}</ul></details>}
 </section>;
}

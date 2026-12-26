import './learning/choice-group.css';
import { makeUtterance, preferredVoice, audioSettings } from "../audio/voiceEngine";
import { useEffect, useState } from 'react';
import { usePlayback } from "../audio/useSpeechPlayback";
import type { FoundationLesson } from '../courses/foundation';
import './listening-mastery9.css';
import { deepScenarios } from './listeningDeep';
import { scenarios } from './listeningScenarios';
const labels = {
 de: ['Hörverständnis-Werkstatt','Hören','Verstehen','Analysieren','Trainieren','Dialog','Lesetext','Anhören','Stopp','Transkript anzeigen','Transkript verbergen','Höre zuerst ohne Text. Achte auf Schlüsselwörter und die Situation.','Welche Formulierung hast du gehört?','Prüfen','Richtig!','Noch nicht richtig. Höre erneut zu.','Diktat: Schreibe den gehörten Satz.','Lösung anzeigen','Audio nicht verfügbar','Aussprache','Grammatik','Nächster Satz','Vorheriger Satz','Neu beginnen','Ergebnis','Wiedergabegeschwindigkeit'],
 en: ['Listening workshop','Listen','Understand','Analyse','Practise','Dialogue','Reading passage','Listen','Stop','Show transcript','Hide transcript','Listen without the text first. Focus on key words and the situation.','Which expression did you hear?','Check','Correct!','Not quite. Listen again.','Dictation: Write the sentence you hear.','Show answer','Audio unavailable','Pronunciation','Grammar','Next sentence','Previous sentence','Restart','Score','Playback speed'],
 fr: ['Atelier de compréhension orale','Écouter','Comprendre','Analyser','S’entraîner','Dialogue','Texte','Écouter','Arrêter','Afficher la transcription','Masquer la transcription','Écoute d’abord sans le texte. Repère les mots clés et la situation.','Quelle expression as-tu entendue ?','Vérifier','Correct !','Pas tout à fait. Écoute encore.','Dictée : écris la phrase entendue.','Afficher la réponse','Audio indisponible','Prononciation','Grammaire','Phrase suivante','Phrase précédente','Recommencer','Résultat','Vitesse de lecture']
} as const;
const clean = (s:string) => s.replace(/^\s*[AB]:\s*/i,'').trim();
const normalize = (s:string) => s.normalize('NFC').toLocaleLowerCase().replace(/[.!?,;:«»“”]/g,'').replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim();
export default function ListeningMastery9({lesson:l,level='A1'}:{lesson:FoundationLesson;level?:'A1'|'A2'|'B1'|'B2'|'C1'|'C2'}) {
 const t=labels[l.course];
 const [deepChoices,setDeepChoices]=useState<Record<string,number>>({});
 const [source,setSource]=useState(0), [tab,setTab]=useState(0), [rate,setRate]=useState<number|undefined>(undefined), [index,setIndex]=useState(0), [reveal,setReveal]=useState(false), [choice,setChoice]=useState(''), [draft,setDraft]=useState(''), [checked,setChecked]=useState(false), [dictChecked,setDictChecked]=useState(false), [solution,setSolution]=useState(false), [error,setError]=useState(false), [scores,setScores]=useState<Record<string,boolean>>({});
 const extra=[...(deepScenarios[l.id]||[]),...(scenarios[l.id]||[]).filter(x=>!(deepScenarios[l.id]||[]).some(y=>y.title===x.title))];
 const deep=source>=2?deepScenarios[l.id]?.find(x=>x.title===extra[source-2]?.title):undefined;
 const ui={de:['Situation','Audio-Einstellungen','Stimme A','Stimme B','Automatisch','Weiter','Zurück'],en:['Situation','Audio settings','Voice A','Voice B','Automatic','Continue','Back'],fr:['Situation','Réglages audio','Voix A','Voix B','Automatique','Continuer','Retour']}[l.course];
 const [voices,setVoices]=useState<SpeechSynthesisVoice[]>([]),[voiceA,setVoiceA]=useState(''),[voiceB,setVoiceB]=useState('');
 const audio=usePlayback(l.course);
 const raw=source===0?l.dialogue:source===1?(l.reading.match(/[^.!?]+[.!?]*/g)||[l.reading]):extra[source-2]?.lines||l.dialogue;
 const lines=raw.map(clean).filter(Boolean);
 useEffect(()=>{if(!('speechSynthesis' in window))return;const synth=window.speechSynthesis;const update=()=>setVoices(synth.getVoices());update();synth.addEventListener('voiceschanged',update);return()=>synth.removeEventListener('voiceschanged',update);},[]);
 const available=voices.filter(v=>v.lang.toLowerCase().startsWith(l.course));
 const preferred=preferredVoice(l.course,voices,audioSettings().voices[l.course]);
 const sentence=lines[index]||'';
 const alternatives=Array.from(new Set([...lines,...l.vocabulary.map(v=>v[0])])).filter(s=>normalize(s)!==normalize(sentence)).slice(0,2);
 const options=[...alternatives]; options.splice(index%(options.length+1),0,sentence);
 function stop(){audio.stop();}
 function clipKey(s:string, full=false, speaker?:number){return JSON.stringify([source,full,s,speaker??null]);}
 function play(s:string, full=false, speaker?:number){
   setError(false);
   audio.toggle(clipKey(s,full,speaker),()=> (full?raw:[s]).map(part=>{
     const second=speaker===undefined?/^\s*B:/i.test(part):/^\s*B:/i.test(raw[speaker]||'');
     return makeUtterance(clean(part),l.course,rate,second?voiceB:voiceA);
   }),()=>setError(true));
 }
 function reset(i:number){stop();setIndex(i);setChoice('');setDraft('');setChecked(false);setDictChecked(false);setSolution(false);setReveal(false);}
 const key=`${source}-${index}`;
 return <section className="lm9" aria-label={t[0]}><header><small>LISTENING MASTERY 9.2 · {level}</small><h2>{t[0]}</h2></header><p className="lm9-topic">{l.title}</p>
 <label className="lm9-field">{ui[0]}<select value={source} onChange={e=>{setSource(Number(e.target.value));setTab(0);reset(0);}}>{[t[5],t[6],...extra.map(x=>x.title)].map((name,i)=><option key={i} value={i}>{name}</option>)}</select></label>
 <div className="lm9-steps"><span>{tab+1} / 4 · {t[tab+1]}</span><progress max={4} value={tab+1}/></div>
 {tab!==3&&<div className="lm9-player"><button className="lm9-play" onClick={()=>play('',true)}>{audio.label(clipKey('',true),t[7])}</button><span>{rate??audioSettings().rate}×</span><details><summary>{ui[1]}</summary><label className="lm9-field">{t[25]}<select value={rate??audioSettings().rate} onChange={e=>{stop();setRate(Number(e.target.value));}}>{[.75,.9,1,1.25].map(r=><option key={r} value={r}>{r}×</option>)}</select></label>{[[ui[2],voiceA,setVoiceA],[ui[3],voiceB,setVoiceB]].map(([name,value,setter])=><label className="lm9-field" key={String(name)}>{String(name)}<select value={String(value)||preferred?.voiceURI||''} onChange={e=>{stop();(setter as (v:string)=>void)(e.target.value);}}><option value="">{ui[4]}</option>{available.map(v=><option key={v.voiceURI} value={v.voiceURI}>{v.name} ({v.lang})</option>)}</select></label>)}</details></div>}{error&&<p role="alert">{t[18]}</p>}
 {tab===0&&<><p>{t[11]}</p><button onClick={()=>setReveal(!reveal)} aria-expanded={reveal}>{reveal?t[10]:t[9]}</button>{reveal&&<div className="lm9-panel">{lines.map((s,i)=><p key={i}>{s} <button onClick={()=>play(s)}>{audio.label(clipKey(s),t[7])}</button></p>)}</div>}</>}
 {tab===1&&<div className="lm9-panel lm92-chat">{deep&&<p>{deep.context}</p>}{lines.map((s,i)=><div className={'lm92-turn '+(/^\s*B:/i.test(raw[i])?'lm92-b':'')} key={i}><strong>{deep?.speakers[/^\s*B:/i.test(raw[i])?1:0]||(/^\s*B:/i.test(raw[i])?'B':'A')}</strong><div className="lm92-bubble">{s}<button aria-label={audio.label(clipKey(s,false,i),t[7])+': '+s} onClick={()=>play(s,false,i)}>{audio.symbol(clipKey(s,false,i))}</button></div></div>)}</div>}
 {tab===2&&<div className="lm9-panel">{deep&&deep.notes.map(n=><article className="lm92-note" key={n.sentence}><h3>{n.sentence}</h3><p>{n.explanation}</p><div className="lm92-parts">{n.parts.map(([k,v])=><div key={k}><small>{k}</small><strong>{v}</strong></div>)}</div><p>{n.example}</p></article>)}<h3>{t[19]}</h3><p>{l.pronunciation}</p><h3>{t[20]}</h3>{l.grammar.map((s,i)=><p key={i}>{s}</p>)}</div>}
 {tab===3&&deep&&<div className="lm9-panel"><h3>Listening Challenge</h3><button onClick={()=>play('',true)}>{audio.label(clipKey('',true),t[7])}</button>{deep.questions.map((q,i)=><fieldset key={source+'-'+i} className="lm92-question"><legend>{q.prompt}</legend><div className="mt-choice-group" role="group" aria-label={q.prompt}>{q.options.map((o,j)=><button type="button" key={j} className={deepChoices[source+'-'+i]===undefined?'option':j===q.correct?'option good':deepChoices[source+'-'+i]===j?'option bad':'option'} disabled={deepChoices[source+'-'+i]!==undefined} aria-pressed={deepChoices[source+'-'+i]===j} onClick={()=>{setDeepChoices(p=>({...p,[source+'-'+i]:j}));setScores(p=>({...p,['q-'+source+'-'+i]:j===q.correct}));}}><span className="mt-choice-letter">{String.fromCharCode(65+j)}</span><span>{o}</span><span className="mt-choice-mark" aria-hidden="true">{deepChoices[source+'-'+i]!==undefined&&j===q.correct?'✓':deepChoices[source+'-'+i]===j?'×':'○'}</span></button>)}</div>{scores['q-'+source+'-'+i]!==undefined&&<p role="status" className={scores['q-'+source+'-'+i]?'lm9-good':'lm9-bad'}>{scores['q-'+source+'-'+i]?q.feedback:t[15]+" · "+q.options[q.correct]+" · "+q.feedback}</p>}</fieldset>)}</div>}
 {tab===3&&<div className="lm9-panel"><div className="lm9-row"><strong>{index+1} / {lines.length}</strong><span>{t[24]}: {lines.filter((_,i)=>scores[`${source}-${i}`]).length} / {lines.length}</span></div><progress max={lines.length||1} value={lines.filter((_,i)=>scores[`${source}-${i}`]).length}/><button onClick={()=>play(sentence)}>{audio.label(clipKey(sentence),t[7])}</button><h3>{t[12]}</h3><div className="mt-choice-group" role="group" aria-label={t[12]}>{options.map((s,j)=><button type="button" className={checked&&s===sentence?'option good':checked&&choice===s?'option bad':'option'} key={s} disabled={checked} aria-pressed={choice===s} onClick={()=>{setChoice(s);setChecked(true);if(s===sentence)setScores(p=>({...p,[key]:true}));}}><span className="mt-choice-letter">{String.fromCharCode(65+j)}</span><span>{s}</span><span className="mt-choice-mark" aria-hidden="true">{checked&&s===sentence?'✓':checked&&choice===s?'×':'○'}</span></button>)}</div>{checked&&<p role="status" className={choice===sentence?'lm9-good':'lm9-bad'}>{choice===sentence?t[14]:t[15]+" · "+sentence}</p>}<h3>{t[16]}</h3><textarea rows={3} value={draft} aria-label={t[16]} onChange={e=>{setDraft(e.target.value);setDictChecked(false);}}/><div className="lm9-row"><button disabled={!draft.trim()} onClick={()=>setDictChecked(true)}>{t[13]}</button><button onClick={()=>setSolution(!solution)}>{t[17]}</button></div>{dictChecked&&<p role="status" className={normalize(draft)===normalize(sentence)?'lm9-good':'lm9-bad'}>{normalize(draft)===normalize(sentence)?t[14]:t[15]}</p>}{solution&&<p>{sentence}</p>}<div className="lm9-row"><button disabled={index===0} onClick={()=>reset(index-1)}>{t[22]}</button><button disabled={index>=lines.length-1} onClick={()=>reset(index+1)}>{t[21]}</button><button onClick={()=>{setScores({});setDeepChoices({});reset(0);}}>{t[23]}</button></div></div>}
 <div className="lm9-row lm9-footer"><button disabled={tab===0} onClick={()=>{stop();setTab(tab-1);}}>{ui[6]}</button>{tab<3&&<button onClick={()=>{stop();setTab(tab+1);}}>{ui[5]} · {t[tab+2]} →</button>}</div>
 </section>;
}

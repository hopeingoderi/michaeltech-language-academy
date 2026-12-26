import {useRef,useState} from 'react';
import {languages,levels,names,type Course} from '../courses/catalog';
import {words} from '../courses/wordLibrary';
import {useLessonSpeech} from '../audio/useSpeechPlayback';
import {speechPlayback} from '../audio/speechPlayback';
import './wordLibrary.css';

const labels={
 de:['Lernsprache','Alle','In drei Sprachen suchen','Übersetzungen verdecken','Aufdecken','Anhören','Zurück','Weiter','Keine Treffer','Suche löschen','Audio nicht verfügbar','Wörter und Wendungen · Niveaus der Academy'],
 en:['Study language','All','Search in all three languages','Hide translations','Reveal','Listen','Previous','Next','No matches','Clear search','Audio unavailable','Words and phrases · Academy levels'],
 fr:['Langue étudiée','Tous','Rechercher dans les trois langues','Masquer les traductions','Afficher','Écouter','Précédent','Suivant','Aucun résultat','Effacer la recherche','Audio indisponible','Mots et expressions · Niveaux de l’Academy']
};
const norm=(s:string)=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/œ/g,'oe').replace(/ß/g,'ss').replace(/[’']/g,"'");
const entries=levels.flatMap(level=>words[level].map(row=>({level,row,key:norm(row.join('|'))})));
export default function WordLibrary({lang,course}:{lang:Course;course:Course}){
 const list=useRef<HTMLUListElement>(null);
 const [target,setTarget]=useState(course),[level,setLevel]=useState('A1'),[q,search]=useState('');
 const [page,go]=useState(0),[hide,cover]=useState(false),[shown,reveal]=useState<string[]>([]);
 const [error,warn]=useState(false);
 const speak=useLessonSpeech(target,()=>warn(true),()=>warn(false),lang);
 const t=labels[lang],col=languages.indexOf(target);
 const query=norm(q.trim());
 const hits=entries.filter(x=>(!level||level===x.level)&&x.key.includes(query));
 const start=page*10;
 function reset(n=0){list.current?.scrollTo(0,0);speechPlayback.stop();go(n);reveal([]);warn(false)}
 return <div className="word-library">
  <div className="wl-controls">
   <label>{t[0]}<select value={target} onChange={e=>{reset();setTarget(e.target.value as Course)}}>
    {languages.map(c=><option key={c} value={c}>{names[lang][c]}</option>)}
   </select></label>
   <label>{t[2]}<input type="search" value={q} onChange={e=>{reset();search(e.target.value)}}/></label>
  </div>
  <div className="wl-levels">{['',...levels].map(l=><button key={l} aria-pressed={l===level} onClick={()=>{reset();setLevel(l)}}>
   {l||t[1]} <small>{l?words[l].length:entries.length}</small>
  </button>)}</div>
  <div className="wl-bar">
   <label><input type="checkbox" checked={hide} onChange={()=>{cover(!hide);reveal([])}}/> {t[3]}</label>
   <span role="status">{hits.length? (start+1)+'–'+Math.min(start+10,hits.length)+' / '+hits.length:t[8]}</span>
  </div>
  {error&&<p role="alert">{t[10]}</p>}
  {!hits.length&&<button onClick={()=>{reset();search('')}}>{t[9]}</button>}
  <ul ref={list}>{hits.slice(start,start+10).map(({row,level:l})=>{
   const word=row[col],say=word.replace(/\s*\(.*?\)/g,'');
   return <li key={word}>
    <div><small>{l}</small> <strong lang={target}>{word}</strong>
     {hide&&!shown.includes(word)?<button onClick={()=>reveal([...shown,word])}>{t[4]}</button>:
     <div className="wl-meanings">{languages.map((c,i)=>c!==target&&<span key={c} lang={c}><small>{c.toUpperCase()}</small> {row[i]}</span>)}</div>}
    </div>
    <button aria-label={speak.label?.(say,t[5])+' '+word} onClick={()=>speak(say)}>{speak.label?.(say,t[5])}</button>
   </li>
  })}</ul>
  <div className="wl-bar"><button disabled={!page} onClick={()=>reset(page-1)}>← {t[6]}</button>
   <button disabled={start+10>=hits.length} onClick={()=>reset(page+1)}>{t[7]} →</button></div>
  <small>{t[11]}</small>
 </div>;
}

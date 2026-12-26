import {lazy,Suspense,useState,useEffect} from 'react';
import {levels,type Course} from '../courses/catalog';
import {speechPlayback} from '../audio/speechPlayback';
import './levelMenu.css';
const GrammarPath=lazy(()=>import('./GrammarPath'));
const ui={
 de:['Niveau','Alle','Lektionen','Grammatik','Lektion oder Thema suchen','Erledigt','Noch offen','Keine Treffer','Zurück','Weiter','Alle anzeigen'],
 en:['Level','All','Lessons','Grammar','Search lessons or topics','Completed','Unfinished','No results','Previous','Next','Show all'],
 fr:['Niveau','Tout','Leçons','Grammaire','Rechercher une leçon ou un thème','Terminées','À terminer','Aucun résultat','Retour','Suite','Tout afficher']
};
type Row={id:string;title:string;level:string};
const fold=(v:string)=>v.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().trim();
export default function LevelMenu({memory,lang,course,filter,select,lessons,done,open}:{
 memory:{key:string;page:number;query:string;pending:boolean};lang:Course;course:Course;filter:string;select:(s:string)=>void;lessons:Row[];done:string[];open:(id:string)=>void
}){
 const key=course+filter,restore=memory.key===key;
 const [query,search]=useState(restore?memory.query:''),[page,turn]=useState(restore?memory.page:0),[pending,limit]=useState(restore?memory.pending:false),[grammar,study]=useState(false);
 useEffect(()=>{Object.assign(memory,{key,page,query,pending})},[key,page,query,pending,memory]);
 const t=ui[lang],level=levels.find(x=>x===filter),completed=new Set(done);
 const rows=levels.flatMap(l=>lessons.filter(row=>row.level===l).map((row,i)=>({...row,n:i+1})));
 const list=rows.filter(row=>!level||row.level===level);
 const results=list.filter(row=>(!pending||!completed.has(row.id))&&fold(row.level+' '+row.title).includes(fold(query)));
 const pages=Math.max(1,Math.ceil(results.length/8)),current=Math.min(pages-1,page);
 function reset(){search('');limit(false);turn(0)}
 function mode(value:boolean){speechPlayback.stop();study(value)}
 return <section className="level-menu">
   <div className="level-switch" role="group" aria-label={t[0]}>
    {['overview',...levels].map(l=><button key={l} aria-pressed={l===filter} onClick={()=>{mode(false);reset();select(l)}}>{l==='overview'?t[1]:l}</button>)}
   </div>
   <div className="picker-panel">
    <div className="picker-head">
     <div>{level?<><button aria-pressed={!grammar} onClick={()=>mode(false)}>{t[2]}</button> <button aria-pressed={grammar} onClick={()=>mode(true)}>{t[3]}</button></>:<strong>{t[2]}</strong>}</div>
     <small>{t[5]} · {list.filter(l=>completed.has(l.id)).length} / {list.length}</small>
    </div>
    {grammar&&level?<Suspense fallback={<progress/>}><GrammarPath key={course+level} course={course} level={level}/></Suspense>:<>
     <div className="picker-find"><input type="search" placeholder={t[4]} aria-label={t[4]} value={query} onChange={e=>{search(e.target.value);turn(0)}}/>
      <button aria-pressed={pending} onClick={()=>{limit(!pending);turn(0)}}>{t[6]}</button></div>
     <div className="picker-list">
      {results.slice(current*8,current*8+8).map(row=><button key={row.id} onClick={()=>open(row.id)}>
       <small>{row.level} · {String(row.n).padStart(2,'0')}</small><span lang={course}>{row.title}</span>
       {completed.has(row.id)?<b aria-label={t[5]}>✓</b>:<b aria-hidden="true">→</b>}
      </button>)}
      {!results.length && <p role="status">{t[7]} <button onClick={reset}>{t[10]}</button></p>}
     </div>
     <div className="picker-pager"><button disabled={!current} onClick={()=>turn(current-1)}>← {t[8]}</button>
      <span aria-live="polite">{current+1} / {pages}</span><button disabled={current+1===pages} onClick={()=>turn(current+1)}>{t[9]} →</button></div>
    </>}
   </div>
 </section>;
}

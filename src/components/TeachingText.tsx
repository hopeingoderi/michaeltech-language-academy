import {useState} from 'react';
import type {Course} from '../courses/catalog';
import './teaching.css';

const groups={
 de:[
 'Subjekt|Personalpronomen|Pronomen|Person|ich|du|wir|er|sie|ihr|es',
 'Verb|Verben|Verbform|Verbformen|Hilfsverb|Modalverb|Konjugation|Infinitiv|Partizip II|sein|haben|werden|bin|bist|ist|sind|seid|habe|hast|hat|habt|müssen|dürfen|können|könnten|lernen|wachsen|wohnen|lese|gehe|komme|nehme|bleibe|arbeite',
 'Präpositionen|Präposition|Konnektor|mit|bei|von|in|weil|obwohl|wenn|dass|sofern|damit|trotz|während|auf|unter|zwischen|nach|aus|für',
 'Zustand|Handlung|ein Buch|Vorgang|Objekt|Prädikativ|müde|Akkusativ|Dativ|Genitiv|Nominativ|Präsens|Perfekt|Präteritum|Plusquamperfekt|Konjunktiv I|Konjunktiv II|Satzende|Nebensatz|Hauptsatz|Adjektiv|Zeitpunkt|Ort|Ziel|Grund'
 ],
 en:[
 'subject|personal pronoun|pronoun|I|you|he|she|we|they',
 'verb|verbs|verb form|auxiliary|conjugation|past participle|infinitive|base form|base verb|to be|am|is|are|was|were|have|has|had|should|must|might|would|learn|grow|read|be',
 'preposition|prepositions|in|on|at|with|although|despite|because|whether|if|since|during|between|under|before|after',
 'object|a book|subject complement|state|action|process|tired|adjective|past simple|present perfect|past perfect|present simple|past continuous|passive|condition|clause|result|experience'
 ],
 fr:[
 'sujet|pronom personnel|pronom|je|tu|il|elle|nous|vous|ils|elles',
 'verbe|verbes|forme du verbe|auxiliaire|conjugaison|conjuguer|infinitif|participe passé|être|avoir|suis|es|est|sommes|êtes|sont|ai|as|avons|avez|ont|apprendre|grandir|lis',
 'préposition|prépositions|avec|dans|à|parce que|bien que|si|quand|depuis|pendant|chez|sur|sous|devant|avant|après',
 'attribut du sujet|complément d’objet|un livre|complément direct|complément indirect|état|action|calme|adjectif|imparfait|passé composé|plus-que-parfait|conditionnel|subjonctif|présent|futur|accord|conséquence'
 ]
};
const keys={
 de:['Person / Subjekt','Verb / Form','Präposition / Verbindung','Begriff / Bedeutung'],
 en:['Person / subject','Verb / form','Preposition / link','Term / meaning'],
 fr:['Personne / sujet','Verbe / forme','Préposition / liaison','Notion / sens']
};
function dictionary(c:Course){
 const terms=new Map<string,number>();
 groups[c].forEach((line,n)=>line.split('|').forEach(s=>terms.set(s.toLowerCase(),n)));
 const match=new RegExp('(?<![\\p{L}\\p{N}])('+[...terms.keys()].sort((a,b)=>b.length-a.length).join('|')+')(?![\\p{L}\\p{N}])','giu');
 return {terms,match};
}
const lookup={de:dictionary('de'),en:dictionary('en'),fr:dictionary('fr')};
export function TeachingText({course:c,text,example=false}:{course:Course;text:string;example?:boolean}){
 const {terms,match}=lookup[c];
 return <>{text.split(match).map((part,i)=>{
   if(i%2===0)return part;
   const n=terms.get(part.toLowerCase())!;
   if(!example && /^(mit|bei|von|in|on|at|with|avec|dans|à|ist|sind|is|are|est|sont|es|er|sie|ihr|we|you|he|she|they|il|elle|tu|nous|vous|wir|du|je|auf|nach|für|aus|sur|avant|après|before|after)$/i.test(part))return part;
   return <mark key={i} className={'teach teach-'+n} title={keys[c][n]}>{part}</mark>;
 })}</>;
}
export function ColorKey({course}:{course:Course}){
 const [enabled,setEnabled]=useState(false);
 const label={de:'Farbhilfen',en:'Colour hints',fr:'Repères de couleur'}[course];
 return <div className="teach-options">
   <button type="button" role="switch" aria-checked={enabled} onClick={()=>setEnabled(v=>!v)}>{label}</button>
   {enabled && <div className="teach-key">{keys[course].map((s,i)=><span key={s} className={'teach teach-'+i}>{s}</span>)}</div>}
 </div>;
}

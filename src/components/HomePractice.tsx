import {useState} from 'react';
import {languages,names,type Course} from '../courses/catalog';
import {speechPlayback} from '../audio/speechPlayback';
import {useLessonSpeech} from '../audio/useSpeechPlayback';

const phrases={
 de:['Könnten Sie das bitte wiederholen?','Darf ich mich hier hinsetzen?','Welche Haltestelle kommt als Nächstes?'],
 en:['Could you repeat that, please?','May I sit here?','What’s the next stop?'],
 fr:['Pourriez-vous répéter, s’il vous plaît ?','Est-ce que je peux m’asseoir ici ?','Quel est le prochain arrêt ?']
};
const copy={
 de:['Sag es selbst','Anhören','Nächster Satz','Keine Stimme verfügbar','Höre zu und sprich den Satz nach.'],
 en:['Try saying it','Listen','Next phrase','Voice unavailable','Listen once, then say it out loud.'],
 fr:['À toi de parler','Écouter','Phrase suivante','Voix indisponible','Écoute, puis répète à voix haute.']
};
export default function HomePractice({lang,initial}:{lang:Course;initial:Course}){
 const [course,choose]=useState(initial),[n,select]=useState(0),[error,report]=useState(false);
 const t=copy[lang],line=phrases[course][n];
 const speak=useLessonSpeech(course,()=>report(true),()=>report(false),lang);
 return <aside className="home-practice">
  <h2>{t[0]}</h2>
  <div>{languages.map(c=><button type="button" key={c} aria-label={names[lang][c]} aria-pressed={course===c} onClick={()=>{speechPlayback.stop();report(false);choose(c)}}>{c.toUpperCase()}</button>)}</div>
  <blockquote lang={course} aria-live="polite">{line}</blockquote>
  <p>{course===lang?t[4]:phrases[lang][n]}</p>
  <div><button onClick={()=>speak(line)}>{speak.label?.(line,t[1])??t[1]}</button>
   <button onClick={()=>{speechPlayback.stop();report(false);select((n+1)%3)}}>{t[2]} →</button></div>
  {error&&<p role="alert">{t[3]}</p>}
 </aside>;
}

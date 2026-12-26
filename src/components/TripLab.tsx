import {useState} from 'react';
import type {SpeechAction} from '../audio/useSpeechPlayback';
import {speechPlayback} from '../audio/speechPlayback';
import {ColorKey,TeachingText} from './TeachingText';

const people=[
 ['Ich','bin','habe'],['Du','bist','hast'],['Er','ist','hat'],['Sie (eine Person)','ist','hat'],
 ['Es','ist','hat'],['Wir','sind','haben'],['Ihr','seid','habt'],['Sie (mehrere)','sind','haben'],['Sie (höflich)','sind','haben']
];
const scenes=[
 ['Unterwegs','nach Bern gefahren','den Anschluss verpasst'],
 ['Zu Hause','früh aufgestanden','Kaffee gekocht'],
 ['Bei der Arbeit','ins Büro gegangen','eine Kollegin angerufen'],
 ['Beim Einkaufen','zum Markt gelaufen','Brot gekauft'],
 ['In der Freizeit','zum See gewandert','ein Foto gemacht'],
 ['Am Abend','zu Hause geblieben','einen Film gesehen']
];
export function TripLab({speak}:{speak:SpeechAction}){
 const [page,setPage]=useState(0);
 const steps=['Perfekt','Hilfsverb','Personen','Satzstellung'];
 function go(n:number){speechPlayback.stop();setPage(n)}
 const [person,pick]=useState(0),[scene,change]=useState(0);
 const [who,sein,haben]=people[person];
 const [_,a,b]=scenes[scene];
 const subject=who.split(' ')[0];
 const samples=subject==='Es'?['Es ist spät geworden.','Es hat geregnet.']:[subject+' '+sein+' '+a+'.',subject+' '+haben+' '+b+'.'];
 return <section className="trip-lab">
  <h3>Ein Ausflug in zwei Sätzen</h3>
  <ColorKey course="de"/>
  <div className="lp-index" role="group" aria-label="Grammatikschritte">
   {steps.map((name,i)=><button key={name} aria-pressed={i===page} onClick={()=>go(i)}>{i+1} · {name}</button>)}
  </div>
  <div hidden={page!==0}>
  <p>Was hast du gestern gemacht?</p>
  <p>Erzähle zuerst, wohin du gefahren bist.</p>
  <p>Ergänze dann, was du dort gemacht hast.</p>
  <div className="ap-note">
   <p><TeachingText course="de" text="Ich bin nach Bern gefahren." example/></p>
   <p><TeachingText course="de" text="Dort habe ich meine Schwester besucht." example/></p>
  </div>
  <h3>1 · So entsteht das Perfekt</h3>
  <p>Das Hilfsverb zeigt die Person an.</p>
  <p>Das Partizip II nennt die Handlung und steht hier am Ende.</p>
  <p>Aus «Ich kaufe Brot» wird «Ich <strong>habe</strong> Brot <strong>gekauft</strong>».</p>
  <details><summary>Wie bilde ich das Partizip II?</summary>
   <p>Regelmässig · kaufen → gekauft, machen → gemacht</p>
   <p>Bei «warten» brauchst du ein zusätzliches e → gewartet.</p>
   <p>Unregelmässig · fahren → gefahren, gehen → gegangen</p>
   <p>Bei «einsteigen» kommt ge zwischen die Teile → eingestiegen.</p>
   <p>Verben mit be- oder ver- bekommen kein zusätzliches ge → besucht, verpasst.</p>
   <p>Auch bei Verben auf -ieren entfällt ge → telefoniert.</p>
  </details>
  </div>
  <div hidden={page!==1}>
  <h3>2 · Haben oder sein?</h3>
  <p>Für viele Tätigkeiten brauchst du «haben», etwa beim Kaufen oder Warten.</p>
  <p>Bei einem Ortswechsel wie «nach Bern fahren» verwendest du «sein».</p>
  <p>Auch eine Veränderung wie «einschlafen» braucht «sein».</p>
  <p>Lerne «ist geblieben» als Ausnahme gleich mit.</p>
  </div>
  <div hidden={page!==2}>
  <h3>3 · Wechsle die Person</h3>
  <p>Wähle zuerst «Ich», dann «Wir».</p>
  <p>Hör genau hin.</p>
  <p>Welcher Teil bleibt gleich?</p>
  <div className="ap-line">
   <label>Person <select value={person} onChange={e=>{speechPlayback.stop();pick(+e.target.value)}}>{people.map(([s],i)=><option key={s} value={i}>{s}</option>)}</select></label>
   {subject!=='Es'&&<label>Situation <select value={scene} onChange={e=>{speechPlayback.stop();change(+e.target.value)}}>{scenes.map(([s],i)=><option key={s} value={i}>{s}</option>)}</select></label>}
  </div>
  <div className="ap-note" aria-live="polite">
   {samples.map((s,i)=><div key={s} className="ap-line"><span>{subject} <strong>{i?haben:sein}</strong> {s.split(' ').slice(2).join(' ')}</span>
   <button className="secondary" onClick={()=>speak(s)}>{speak.label?.(s,'Anhören')??'Anhören'}</button></div>)}
  </div>
  <details><summary>Alle Personen vergleichen</summary>
   {people.map(([s,x,y])=><p key={s}>{s} · {x} / {y}</p>)}
  </details>
  </div>
  <div hidden={page!==3}>
  <h3>4 · Beginne mit der Zeit</h3>
  <p>Ich bin gestern nach Bern gefahren.</p>
  <p>Gestern <strong>bin ich</strong> nach Bern gefahren.</p>
  <p>«Gestern» steht jetzt auf Platz eins.</p>
  <p>Das Hilfsverb bleibt auf Platz zwei.</p>
  <details><summary>Drei typische Fehler finden</summary>
   <p>Ich habe nach Bern gefahren. → Ich <strong>bin</strong> nach Bern gefahren.</p>
   <p>Der Ortswechsel braucht hier «sein».</p>
   <p>Gestern ich bin gefahren. → Gestern <strong>bin ich</strong> gefahren.</p>
   <p>Das Hilfsverb steht direkt nach «Gestern».</p>
   <p>Ich habe sie gebesucht. → Ich habe sie <strong>besucht</strong>.</p>
   <p>Die Vorsilbe be- steht schon am Anfang.</p>
  </details>
  <p>Öffne «Satzanalyse» und höre jeden Satzteil einzeln an.</p>
  </div>
  <div className="ap-line">
   <span aria-live="polite">Schritt {page+1} von 4 · {steps[page]}</span>
   {page<3&&<button className="secondary" onClick={()=>go(page+1)}>Weiter zu {steps[page+1]} →</button>}
  </div>
 </section>;
}
export const tripHints=[
 'Der Zug kommt später als geplant. Das nennt man Verspätung.',
 'Die Anzeigetafel zeigt Zeit, Ziel und Gleis.',
 'Der Anschluss ist der Zug, mit dem du weiterfahren möchtest.',
 'Eine Fahrkarte ist dein Ticket für die Fahrt.',
 'Im Dialog hörst du «schon zu Hause».',
 'Die Antwort lautet «Nur zehn Minuten». Die Stunde gehört zu Noras Reise.',
 'Die Schwester hat die Person in Thun abgeholt.',
 'Auf die Frage nach der Rückkehr folgt «Um acht».',
 'Nora fährt nach Luzern. Im Dialog geht es um Thun.',
 'Die Stunde beschreibt die Fahrt nach Luzern.',
 'Nora macht am See ein Foto. Erst danach kauft sie Brot.',
 'Hin fährt sie mit dem Zug, zurück mit dem Bus.',
 'Nach «Gestern» steht «bin». Das passt zu «ich» und «gefahren».',
 'Kaufen bildet das Perfekt mit haben. Zu «ich» passt «habe».',
 'Gehen braucht sein. Zu «wir» passt «sind».',
 'Warten braucht haben. Zu «ihr» passt «habt».',
 'Ankommen braucht sein. In der Frage steht «bist» vor «du».',
 'Aussteigen ist trennbar. Setze ge zwischen aus und stiegen.',
 'Bei besuchen brauchst du vor be- kein ge.',
 'Danach besetzt Platz eins. Das Hilfsverb steht auf Platz zwei.'
];
export function TripReview({missed}:{missed:number[]}){
 const topics=['Wortschatz → Karten · Wiederhole die Wörter rund um den Bahnhof.','Hören → Dialog · Höre noch einmal auf Zeiten und Personen.','Hören → Lesen · Vergleiche Hin- und Rückfahrt.','Grammatik → Erklärung · Wechsle zwischen «ich», «wir» und «ihr».','Grammatik → Erklärung · Übe die Partizipien und die Satzstellung.'];
 return <div className="ap-note"><h3>Dein nächster Schritt</h3>
 {missed.length===0?<p>Erzähle die Geschichte jetzt aus der Sicht deiner Schwester.</p>:topics.map((line,i)=>missed.some(n=>Math.floor(n/4)===i)&&<p key={i}>{line}</p>)}
 </div>;
}

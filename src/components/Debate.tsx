import {useState} from 'react';
import type {SpeechAction} from '../audio/useSpeechPlayback';
import {speechPlayback} from '../audio/speechPlayback';
import {ColorKey,TeachingText} from './TeachingText';

const topics=[
 ['Vorschläge','Wie öffnest du die Diskussion?','Mit dem Konjunktiv II lässt du Raum für andere Ideen.','Wir könnten den Dienstplan früher veröffentlichen.','«Wir müssen» nennt eine Pflicht. «Wir könnten» lädt zur Diskussion ein.','Bitte um einen Versuch, ohne ihn anzuordnen.','Wäre ein Versuch für Sie denkbar?','Sie werden das jetzt testen.','«Wäre» ist die Konjunktiv-II-Form von «sein».'],
 ['Bedingungen','Was ist möglich, was ist nur gedacht?','«Sofern» nennt eine Voraussetzung. Für eine gedachte Situation kannst du «wenn» mit dem Konjunktiv II verbinden.','Sofern alle erreichbar sind, können wir mobil arbeiten.','Wenn wir mehr Personal hätten, könnten wir den Empfang länger besetzen.','Welche Form beschreibt eine gedachte Möglichkeit?','Wenn wir mehr Zeit hätten, könnten wir alle befragen.','Wenn wir mehr Zeit hätten, wir könnten alle befragen.','Der wenn-Satz steht auf Platz eins. Danach kommt «könnten» vor «wir».'],
 ['Rückblick','Was hätte anders laufen können?','Für eine verpasste Möglichkeit brauchst du «hätte» oder «wäre» und das Partizip II.','Wenn wir früher geplant hätten, wäre der Engpass ausgeblieben.','Tatsächlich haben wir zu spät geplant. Der Engpass ist eingetreten.','Ergänze die verpasste Gelegenheit.','Wir hätten früher reagieren können.','Wir hätten früher reagiert können.','Mit einem Modalverb stehen hier zwei Infinitive am Ende. Es heisst «reagieren können».'],
 ['Einwände','Wie widersprichst du diplomatisch?','Mit «zwar … aber» erkennst du zuerst einen Vorteil an. Dann nennst du eine Grenze.','Zwar sparen wir Fahrtzeit, aber die Abstimmung dauert länger.','Auch «dennoch» zeigt einen Gegensatz. Danach folgt das konjugierte Verb.','Welche Antwort nimmt die Sorge ernst?','Das verstehe ich. Dennoch sollten wir die Zahlen prüfen.','Das verstehe ich. Dennoch wir sollten die Zahlen prüfen.','«Dennoch» besetzt die erste Position. Das Verb «sollten» steht auf Platz zwei.'],
 ['Passiv','Wer handelt und was geschieht?','Im Aktiv nennst du die handelnde Person. Im Passiv kannst du den Vorgang betonen.','Die Leitung muss den Plan prüfen. Der Plan muss geprüft werden.','Bei «sich lassen» betonst du die Möglichkeit. Der Plan lässt sich ändern.','Welche Alternative bedeutet «Die Daten können verglichen werden»?','Die Daten lassen sich vergleichen.','Die Daten müssen verglichen werden.','«Lassen sich» drückt hier eine Möglichkeit aus. «Müssen» bezeichnet eine Pflicht.'],
 ['Folgen','Was zeigen die Zahlen?','«Sodass» leitet eine Folge ein. «Damit» beschreibt hier eine Absicht.','Wir haben die Schichten getauscht, sodass der Empfang besetzt war.','Wir tauschen die Schichten, damit der Empfang besetzt bleibt.','Wie formulierst du vorsichtig, wenn die Ursache unklar ist?','Die zusätzlichen Anfragen könnten die Wartezeit erklären.','Die längere Wartezeit beweist, dass Homeoffice schuld ist.','Gleichzeitige Veränderungen belegen noch keine Ursache. «Könnten» kennzeichnet eine Vermutung.']
];
function Check({data,flip=false}:{data:string[];flip?:boolean}){
 const [choice,set]=useState('');
 const [prompt,yes,no,hint]=data;
 return <div><h3>{prompt}</h3><div className="mt-choice-group" role="group" aria-label={prompt}>
 {(flip?[no,yes]:[yes,no]).map((v,j)=><button key={v} className={'option '+(choice===v?(v===yes?'good':'bad'):'')} aria-pressed={choice===v} onClick={()=>set(v)}>
 <span className="mt-choice-letter">{j?'B':'A'}</span><span>{v}</span><span className="mt-choice-mark" aria-hidden="true">{choice===v?(v===yes?'✓':'×'):'○'}</span></button>)}
 </div><p role="status">{choice&&<><b>{choice===yes?'Richtig.':'Versuche es noch einmal.'}</b> {hint}</>}</p></div>;
}
export function DebateGrammar({speak}:{speak:SpeechAction}){
 const [at,set]=useState(0);
 function move(n:number){speechPlayback.stop();set(n)}
 return <div className="career-grammar debate-lab"><ColorKey course="de"/>
 <div className="lp-index">{topics.map(([name],n)=><button key={name} aria-pressed={at===n} onClick={()=>move(n)}>{name}</button>)}</div>
 {topics.map(([name,title,rule,sample,contrast,...task],n)=><div key={name} hidden={at!==n}>
 <h3>{title}</h3>{rule.split(/(?<=\.) /).map(x=><p key={x}>{x}</p>)}
 <div className="ov-rule"><p><TeachingText course="de" text={sample} example/></p><button className="secondary" onClick={()=>speak(sample)}>{speak.label?.(sample,'Anhören')}</button></div>
 <p><TeachingText course="de" text={contrast} example/></p>
 <Check data={task} flip={n%2===0}/>
 {n<5&&<button className="secondary" onClick={()=>move(n+1)}>Weiter zu {topics[n+1][0]} →</button>}
 </div>)}</div>
}
export function Meeting({lines,speak}:{lines:string[];speak:SpeechAction}){
 const all=lines.map(s=>s.slice(3)).join(' ');
 return <section><h3>Teamsitzung · Wer übernimmt den Montag?</h3>
 <p>Höre zuerst ohne Text. Welche Sorge äussert David und wie reagiert Nora?</p>
 <button className="primary" onClick={()=>speak(all)}>{speak.label?.(all,'Sitzung anhören')}</button>
 <details><summary>Transkript und einzelne Beiträge</summary>{lines.map((s,i)=><p key={i}><strong>{i%2?'David':'Nora'}</strong> · {s.slice(3)} <button className="secondary" onClick={()=>speak(s.slice(3))}>{speak.label?.(s.slice(3),'Anhören')}</button></p>)}</details>
 <Check data={['Was stört David am ersten Vorschlag?','Er befürchtet, jeden Montag im Büro sein zu müssen.','Er möchte die Kernzeit ganz abschaffen.','David sagt «Das fände ich auf Dauer unfair». Ihm geht es um die Verteilung.']}/>
 <Check flip data={['Was bekommen Mitarbeitende für den Montag im Büro?','Vorrang bei der Wahl des zweiten mobilen Tages.','Einen dritten mobilen Tag.','Die Zahl der mobilen Tage bleibt gleich. Nur die Reihenfolge bei der Wahl ändert sich.']}/>
 <Check data={['Was bleibt offen?','Ob die Regel nach vier Wochen weiter gilt.','Wann die Kernzeit beginnt.','«Vorerst» zeigt, dass der Beschluss noch nicht endgültig ist.']}/>
 </section>
}
const rounds=[
 ['David sagt «Die Kunden warten jetzt länger. Das Homeoffice muss weg.»','Ich teile Ihre Sorge. Können wir zuerst prüfen, wie viele Anfragen eingegangen sind?','Ihre Schlussfolgerung ist völlig falsch.','Greife die Sorge auf und frage nach weiteren Daten.'],
 ['David möchte nicht jeden Montag im Büro sein.','Wir könnten die Montage abwechselnd übernehmen und den Plan früh veröffentlichen.','Dann müssen Sie Ihre privaten Pläne eben ändern.','Ein Kompromiss löst das Problem der Besetzung und berücksichtigt die Belastung.'],
 ['Die Teamleitung fragt «Wann entscheiden wir endgültig?»','Nach vier Wochen vergleichen wir Wartezeit und Zufriedenheit mit unseren Zielen.','Wenn irgendwann alle zufrieden sind.','Nenne einen Zeitpunkt und überprüfbare Kriterien.']
];
export function Negotiate(){
 const [n,set]=useState(0);
 return <details><summary>Rollenspiel · Verhandle in drei Schritten</summary>
 <p>Antworte zuerst laut. Vergleiche dann die beiden Möglichkeiten.</p>
 {rounds.map((r,i)=><div key={i} hidden={n!==i}><Check data={r} flip={i===1}/></div>)}
 <button className="secondary" disabled={!n} onClick={()=>set(n-1)}>Zurück</button> {n+1} / 3 <button className="secondary" disabled={n===2} onClick={()=>set(n+1)}>Weiter</button>
 </details>
}
export function Evidence(){
 return <details><summary>Fallbeispiel · Zahlen vergleichen</summary>
 <p>Vorher → während des Versuchs</p>
 {['Anfragen pro Monat · 800 → 960','Wartezeit bis zur ersten Antwort · 10 → 12 Minuten','Bearbeitungszeit nach der Antwort · 25 → 25 Minuten','Zufriedenheit · 3,4 → 4,1 von 5 Punkten'].map(x=><p key={x}>{x}</p>)}
 <Check flip data={['Welche Aussage ist durch die Daten gedeckt?','Die Wartezeit stieg um 20 Prozent.','Jede Anfrage dauerte 20 Prozent länger.','Zwei Minuten mehr bei zehn Minuten Ausgangswert ergeben 20 Prozent. Der Durchschnitt sagt nichts über jeden einzelnen Fall aus.']}/>
 </details>
}
export const debateHints=[
 '«Sofern» verlangt hier «sind» am Ende des Nebensatzes. Der Hauptsatz beginnt mit «kann».',
 'Im Passiv mit Modalverb stehen Partizip und «werden» am Ende.',
 '«Zwar» räumt den Vorteil ein. «Doch» nennt den Einwand.',
 '«Sodass» nennt die Folge. Eine Absicht würdest du mit «damit» ausdrücken.',
 'Mindestens zwei bedeutet zwei oder mehr. Drei am Montag ist der neue Vorschlag.',
 '«Wäre» kennzeichnet eine Möglichkeit und lässt Raum für eine Antwort.',
 'Nachvollziehbar ist eine Entscheidung, wenn andere die Gründe verstehen können.',
 '«Allerdings» führt eine Einschränkung ein. «Könnte» lässt die Frage offen.',
 'Die vorgeschlagene Rotation verteilt die Montage auf verschiedene Personen.',
 '«Sofern» leitet Davids Bedingung ein. Zwei Wochen Vorlauf geben Planungssicherheit.',
 'Beide Werte stiegen um 20 Prozent. Daraus folgt kein Beweis für eine bestimmte Ursache.',
 'Die Aussage gilt für das untersuchte Supportteam. Andere Abteilungen können andere Aufgaben haben.'
];
export function DebateReview({missed}:{missed:number[]}){
 const tips=['Grammatik · Formuliere eine Bedingung und setze einen Satz ins Passiv.','Grammatik · Verbinde einen Vorteil und einen Einwand mit «zwar … aber».','Wortschatz · Erkläre «Mindestbesetzung» und «nachvollziehbar» in eigenen Worten.','Anwenden · Reagiere mit «Ich verstehe Ihren Einwand. Wir könnten …».','Hören · Achte in der Sitzung auf die Wörter «abwechseln» und «sofern».','Lesen · Trenne die Zahlen von möglichen Erklärungen.'];
 return <div className="ov-rule"><h3>Dein nächster Schritt</h3>{missed.length?tips.map((s,i)=>missed.some(n=>[0,0,1,1,2,3,2,3,4,4,5,5][n]===i)&&<p key={i}>{s}</p>):<p>Wechsle die Seite und verteidige die Gegenposition mit zwei Belegen.</p>}</div>
}

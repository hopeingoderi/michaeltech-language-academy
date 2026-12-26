import {useState} from 'react';
import {speechPlayback} from '../audio/speechPlayback';
import type {SpeechAction} from '../audio/useSpeechPlayback';
import {TeachingText,ColorKey} from './TeachingText';

const topics=[
 ['Zeiten','Wann ist was passiert?','Im Gespräch nutzt du oft das Perfekt für abgeschlossene Handlungen.','Von 2019 bis 2022 habe ich im Verkauf gearbeitet.','Bei sein, haben und Modalverben ist das Präteritum auch im Gespräch üblich.','Ich war neu und musste oft nachfragen.','Du arbeitest dort noch.','Seit Mai arbeite ich hier.','Bis Mai habe ich hier gearbeitet.','«Seit» verbindet den Beginn mit der Gegenwart.'],
 ['Vorzeitigkeit','Was war zuerst?','Mit dem Plusquamperfekt zeigst du, was vor einem anderen Ereignis in der Vergangenheit passiert ist.','Nachdem ich die Weiterbildung abgeschlossen hatte, erstellte ich die Liste.','Bilde die frühere Handlung mit hatte oder war und dem Partizip II.','Nachdem ich angekommen war, begann die Übergabe.','Zuerst kam die Lieferung an. Dann prüften wir sie.','Nachdem sie angekommen war, prüften wir sie.','Nachdem sie angekommen hatte, prüften wir sie.','Ankommen bildet das Perfekt mit sein. Im Plusquamperfekt wird aus ist die Form war.'],
 ['weil','Warum hast du nachgefragt?','Mit «weil» erklärst du den Grund.','Ich fragte nach, weil mir die Lieferzeit fehlte.','Im Nebensatz steht das konjugierte Verb am Ende.','Wir haben angerufen, weil der Kunde gewartet hat.','Welcher Satz erklärt den Grund für den Anruf?','Ich rief an, weil die Adresse fehlte.','Ich rief an, weil fehlte die Adresse.','Im Hauptsatz heisst es «Die Adresse fehlte». Nach «weil» steht «fehlte» am Ende.'],
 ['dass','Was hat das Team gesagt?','Mit «dass» gibst du den Inhalt einer Aussage wieder.','Meine Kollegin sagt, dass die Liste ihr hilft.','Ein trennbares Verb bleibt im Nebensatz zusammen.','Ich weiss, dass Lea heute anruft.','Lea sagt «Ich arbeite morgen». Welche Form passt?','Lea sagt, dass sie morgen arbeitet.','Lea sagt, das sie morgen arbeitet.','«Dass» verbindet hier die Sätze. «Das» steht zum Beispiel vor einem Nomen wie «das Team».'],
 ['als','Wann war das?','Nutze «als» für ein einmaliges Ereignis oder eine bestimmte Phase in der Vergangenheit.','Als ich anfing, zeigte mir Lea das Büro.','Bei wiederholten Situationen passt «immer wenn».','Immer wenn eine Bestellung fehlte, rief ich im Lager an.','Du beschreibst deinen ersten Arbeitstag.','Als ich zum ersten Mal kam, war ich nervös.','Immer wenn ich zum ersten Mal kam, war ich nervös.','Dieser erste Tag war einmalig. Steht der Nebensatz vorne, folgt nach dem Komma direkt das Hauptsatzverb.'],
 ['obwohl','Was überrascht dich?','«Obwohl» zeigt einen Gegensatz zu dem, was man erwartet.','Obwohl wir wenig Zeit hatten, halfen wir der Kollegin.','Mit «trotzdem» beginnst du einen neuen Hauptsatz.','Wir hatten wenig Zeit. Trotzdem halfen wir der Kollegin.','Der Zug hatte Verspätung. Du warst trotzdem pünktlich.','Obwohl der Zug Verspätung hatte, war ich pünktlich.','Obwohl der Zug Verspätung hatte, ich war pünktlich.','Der ganze Nebensatz besetzt Platz eins. Danach kommt «war», dann «ich».']
];
export function CareerGrammar({speak}:{speak:SpeechAction}){
 const [n,set]=useState(0),[answers,save]=useState<Record<number,string>>({});
 const [,title,rule,a,tip,b,prompt,yes,no,why]=topics[n];
 const selected=answers[n];
 function move(i:number){speechPlayback.stop();set(i)}
 return <div className="career-grammar">
  <ColorKey course="de"/>
  <div className="lp-index">{topics.map(([name],i)=><button key={name} aria-pressed={n===i} onClick={()=>move(i)}>{name}</button>)}</div>
  <h3 aria-live="polite">{title}</h3>
  {[[rule,a],[tip,b]].map(([line,s])=><div key={line}>
   <p><TeachingText course="de" text={line}/></p>
   <div className="ov-rule"><p><TeachingText course="de" text={s} example/></p><button className="secondary" onClick={()=>speak(s)}>{speak.label?.(s,'Anhören')}</button></div>
  </div>)}
  <h3>{prompt}</h3>
  <div className="mt-choice-group">{(n%2?[no,yes]:[yes,no]).map((x,j)=><button key={x} className={'option '+(selected===x?(x===yes?'good':'bad'):'')} aria-pressed={selected===x} onClick={()=>save({...answers,[n]:x})}><span className="mt-choice-letter">{j?"B":"A"}</span><span>{x}</span><span className="mt-choice-mark" aria-hidden="true">{selected===x?(x===yes?"✓":"×"):"○"}</span></button>)}</div>
  <p role="status">{selected&&<><b>{selected===yes?'Richtig.':'Versuche es noch einmal.'}</b> {why}</>}</p>
  {n<5&&<button className="secondary" onClick={()=>move(n+1)}>Weiter zu {topics[n+1][0]} →</button>}
 </div>
}
const shift=[
 'A: Lea, kannst du kurz die Übergabe machen?',
 'B: Ja. Herr Berger wartet noch auf seine Bestellung.',
 'A: Was hat das Lager gesagt?',
 'B: Die Ware kommt erst am Freitag, weil der Lieferwagen ausgefallen ist.',
 'A: Weiss Herr Berger schon Bescheid?',
 'B: Noch nicht. Ich habe ihm versprochen, dass wir ihn vor zwölf Uhr anrufen.',
 'A: Ich übernehme den Anruf. Wo finde ich die Nummer?',
 'B: In der Kundenakte. Bitte notiere danach, was ihr vereinbart habt.'
];
const tasks=[
 ['Warum musste Lea am Anfang nachfragen?','Die Lieferzeiten waren je nach Geschäft anders.','Alle Lieferungen kamen zu spät.','Achte auf den Grund nach «weil».'],
 ['Was war die erste Reaktion auf die Liste?','Einige waren skeptisch.','Alle waren sofort begeistert.','Skeptisch bedeutet, dass man noch Zweifel hat.'],
 ['Wann kommt die Ware?','Am Freitag.','Vor zwölf Uhr.','Die Uhrzeit gehört zum Rückruf, der Tag zur Lieferung.'],
 ['Was soll die Person nach dem Anruf tun?','Die Vereinbarung festhalten.','Das Lager anrufen.','Lea bittet darum, das Ergebnis zu notieren.']
];
export function CareerAudio({lines,speak,office=false}:{lines:string[];speak:SpeechAction;office?:boolean}){
 const [answers,save]=useState<Record<string,string>>({});
 const text=office?shift:lines, all=text.map(x=>x.slice(3)).join(' ');
 return <section><h3>{office?'Schichtwechsel im Kundendienst':'Lea im Vorstellungsgespräch'}</h3>
  <p>{office?'Höre auf den Liefertermin und den nächsten Schritt.':'Achte auf das Problem und die Reaktion des Teams.'}</p>
  <button className="primary" onClick={()=>speak(all)}>{speak.label?.(all,'Gespräch anhören')}</button>
  <details><summary>Transkript und einzelne Sätze</summary>{text.map((s,i)=><p key={i}>
   <b>{(office?['Sam','Lea']:['Frau Keller','Lea'])[i%2]}</b> · {s.slice(3)} <button className="secondary" onClick={()=>speak(s.slice(3))}>{speak.label?.(s.slice(3),'Anhören')}</button>
  </p>)}</details>
  {tasks.slice(office?2:0,office?4:2).map(([q,y,x,h],i)=><div key={q}><h3>{q}</h3>
   <div className="mt-choice-group">{(i?[y,x]:[x,y]).map((v,j)=><button key={v} className={'option '+(answers[q]===v?(v===y?'good':'bad'):'')} aria-pressed={answers[q]===v} onClick={()=>save({...answers,[q]:v})}><span className="mt-choice-letter">{j?"B":"A"}</span><span>{v}</span><span className="mt-choice-mark" aria-hidden="true">{answers[q]===v?(v===y?"✓":"×"):"○"}</span></button>)}</div>
   <p role="status">{answers[q]&&((answers[q]===y?'Richtig. ':'Höre noch einmal hin. ')+h)}</p></div>)}
  <p>{office?'Du bist Sam. Ruf Herrn Berger an und erkläre die Verzögerung.':'Übernimm Leas Rolle und antworte mit einem eigenen Beispiel.'}</p>
 </section>
}
export const careerHints=[
 'Seit 2022 dauert die Tätigkeit an. Deshalb steht hier das Präsens.',
 'Von und bis markieren den Beginn und das Ende.',
 'Nach «zuständig für» folgt der Akkusativ. Bei «die Beratung» bleibt der Artikel gleich.',
 'Die Ausbildung kam zuerst. «Abgeschlossen hatte» zeigt die frühere Handlung.',
 '«Weil» leitet den Grund ein. Das Verb «waren» steht am Ende.',
 'Die Konjunktion «dass» leitet die Aussage ein. «Arbeitet» steht am Ende.',
 'Für einen einmaligen Wechsel in der Vergangenheit passt «als».',
 '«Obwohl» zeigt den Gegensatz. Direkt nach dem Komma folgt «testeten».',
 'Vor dem Kundendienst arbeitete Lea im Verkauf in einem kleinen Geschäft.',
 'Nach der Weiterbildung schlug Lea vor, häufige Fragen zu sammeln.',
 'Im Interview nennt Lea für die Testphase zwei Wochen.',
 '«Gerne» und die Höflichkeitsform «Ihnen» passen zur beruflichen E-Mail.'
];
export function CareerReview({missed}:{missed:number[]}){
 const tips=['Zeiten und Fälle · Vergleiche «seit» mit «von … bis» und übe «für» mit Akkusativ.','Nebensätze · Prüfe zuerst die Bedeutung, dann die Position des Verbs.','Lesen · Markiere die Stationen in Leas Werdegang.','Interview · Höre noch einmal auf die Dauer des Tests.','Schreiben · Vergleiche dein Angebot mit dem letzten Satz der Muster-E-Mail.'];
 return <div className="ov-rule"><h3>Dein nächster Schritt</h3>{!missed.length?<p>Erzähle deinen Werdegang ohne Notizen und nenne einen konkreten Erfolg.</p>:tips.map((tip,i)=>missed.some(n=>(n<4?0:n<8?1:n<10?2:n-7)===i)&&<p key={i}>{tip}</p>)}</div>;
}

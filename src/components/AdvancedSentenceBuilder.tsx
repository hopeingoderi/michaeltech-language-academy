import { useState } from 'react';
import './advanced-sentence-builder.css';

type Role = 'nom'|'akk'|'dat'|'gen'|'verb'|'other';
type Part = [string, Role];
type Task = {parts: Part[]; orders: number[][]; hint: string; explanation: string};
const labels: Record<Role,string> = {nom:'Nominativ',akk:'Akkusativ',dat:'Dativ',gen:'Genitiv',verb:'Verb',other:'Satzteil'};
const tasks: Task[] = [
 {parts:[['dem Kollegen','dat'],['Die Chefin','nom'],['den Plan','akk'],['erklärt','verb']],orders:[[1,3,0,2],[1,3,2,0]],hint:'Beginne mit dem Subjekt. Das finite Verb folgt.',explanation:'Erklären kann ein Dativobjekt und ein Akkusativobjekt haben. Beide gezeigten Objektfolgen sind grammatisch möglich.'},
 {parts:[['des Chefs','gen'],['Ich','nom'],['den Computer','akk'],['repariere','verb']],orders:[[1,3,2,0]],hint:'Wessen Computer? Der Genitiv folgt dem Bezugsnomen.',explanation:'Den Computer ist das Akkusativobjekt; des Chefs ist ein Genitivattribut.'},
 {parts:[['ich','nom'],['Seit drei Jahren','other'],['im Betrieb','other'],['arbeite','verb']],orders:[[1,3,0,2]],hint:'Beginne mit der Zeitangabe.',explanation:'Die Zeitangabe besetzt die erste Position. Das finite Verb steht an zweiter Stelle, danach folgt das Subjekt.'},
 {parts:[['eine Weiterbildung','akk'],['habe','verb'],['abgeschlossen','verb'],['Ich','nom']],orders:[[3,1,0,2]],hint:'Beginne mit Ich. Bilde die Satzklammer im Perfekt.',explanation:'Das Hilfsverb steht an zweiter Stelle, das Partizip am Ende.'},
 {parts:[['gesammelt habe','verb'],['weil','other'],['wertvolle Erfahrungen','akk'],['ich','nom']],orders:[[1,3,2,0]],hint:'Beginne mit weil. Ordne den Nebensatz.',explanation:'Weil leitet einen Nebensatz ein. Das finite Verb habe steht am Ende.'},
 {parts:[['ich','nom'],['Obwohl','other'],['wenig Zeit','akk'],['habe','verb']],orders:[[1,0,2,3]],hint:'Beginne mit Obwohl.',explanation:'Obwohl leitet einen konzessiven Nebensatz ein: Obwohl ich wenig Zeit habe, lerne ich weiter.'},
 {parts:[['ich','nom'],['des Teams','gen'],['unterstütze','verb'],['die Mitglieder','akk'],['Deshalb','other']],orders:[[4,2,0,3,1]],hint:'Beginne mit Deshalb. Beachte die Verbposition.',explanation:'Deshalb besetzt das Vorfeld. Das finite Verb folgt direkt. Des Teams gehört zu die Mitglieder.'},
 {parts:[['dem Kunden','dat'],['zu erklären','verb'],['Ich versuche','other'],['den Ablauf','akk']],orders:[[2,0,3,1],[2,3,0,1]],hint:'Beginne mit Ich versuche. Der zu-Infinitiv steht am Ende.',explanation:'Die Infinitivgruppe enthält ein Dativ- und ein Akkusativobjekt. Beide Objektfolgen sind möglich.'},
 {parts:[['der','nom'],['mir','dat'],['geholfen hat','verb'],['gestern','other']],orders:[[0,1,3,2],[0,3,1,2]],hint:'Beginne mit dem Relativpronomen der.',explanation:'Der ist das Subjekt des Relativsatzes, mir das Dativobjekt. Beispiel: Das ist der Kollege, der mir gestern geholfen hat.'},
 {parts:[['die Unterlagen','akk'],['Wenn','other'],['ich','nom'],['geprüft habe','verb']],orders:[[1,2,0,3]],hint:'Beginne mit Wenn. Bilde den Nebensatz im Perfekt.',explanation:'Wenn leitet einen temporalen oder konditionalen Nebensatz ein. Das finite Hilfsverb steht am Ende.'},
 {parts:[['dem Team','dat'],['wurde','verb'],['Der Plan','nom'],['erklärt','verb']],orders:[[2,1,0,3]],hint:'Beginne mit Der Plan. Verwende das Passiv.',explanation:'Im Vorgangspassiv wird das frühere Akkusativobjekt zum Subjekt. Das Dativobjekt bleibt im Dativ.'},
 {parts:[['des Unternehmens','gen'],['Ich möchte','other'],['kennenlernen','verb'],['die Abläufe','akk']],orders:[[1,3,0,2]],hint:'Beginne mit Ich möchte. Der Infinitiv steht am Ende.',explanation:'Das Modalverb bildet eine Satzklammer mit dem Infinitiv. Das Genitivattribut beschreibt die Abläufe.'}
];
export default function AdvancedSentenceBuilder(){
 const [index,setIndex]=useState(0);
 const [order,setOrder]=useState<number[]>([]);
 const [checked,setChecked]=useState(false);
 const [results,setResults]=useState<boolean[]>([]);
 const [hint,setHint]=useState(false);
 const done=index===tasks.length;
 const task=tasks[index];
 const correct=!!task&&task.orders.some(o=>o.join(',')===order.join(','));
 const reset=()=>{setOrder([]);setChecked(false);setHint(false);};
 const next=()=>{setResults(p=>[...p,correct]);setIndex(i=>i+1);reset();};
 return <section className="mt-asb" aria-label="Satzbau-Masterclass">
 <header><p className="mt-asb-kicker">DEUTSCH · B1.02 · PRAXIS</p><h2>Sentence Builder · Satzbau meistern</h2><p>Verbinde dein Kasuswissen mit dem Satzbau. Wähle die Satzteile in der richtigen Reihenfolge. Die Farben entsprechen der Kasus-Masterclass.</p></header>
 <div className="mt-asb-legend">{(['nom','akk','dat','gen','verb','other'] as Role[]).map(r=><span key={r} data-role={r}>{labels[r]}</span>)}</div>
 <p>Freiwilliges Training. Das Ergebnis wird nicht gespeichert und beeinflusst die Lektionsbewertung nicht.</p>
 {done?<div className="mt-asb-panel" aria-live="polite"><h3>Dein Ergebnis: {results.filter(Boolean).length} / {tasks.length}</h3><p>Wiederhole das Training, um die Satzstrukturen zu festigen.</p><button type="button" onClick={()=>{setIndex(0);setResults([]);reset();}}>Training wiederholen</button></div>:<div className="mt-asb-panel">
 <div className="mt-asb-top"><strong>Aufgabe {index+1} von {tasks.length}</strong><span>{index<2?'Kasus':index<4?'Hauptsatz':index<6?'Nebensatz':index<10?'Satzverbindungen':'Satztransformation'}</span></div>
 <progress value={index} max={tasks.length} aria-label="Abgeschlossene Aufgaben"/>
 <p><strong>{task.hint}</strong></p>
 <div className="mt-asb-work" aria-label="Dein Satz">{order.length===0?<p>Wähle unten die Satzteile.</p>:order.map(i=><button type="button" key={i} data-role={task.parts[i][1]} disabled={checked} onClick={()=>setOrder(p=>p.filter(x=>x!==i))}>{task.parts[i][0]}<small>{labels[task.parts[i][1]]}</small></button>)}</div>
 <div className="mt-asb-bank" aria-label="Verfügbare Satzteile">{task.parts.map(([text,role],i)=><button type="button" key={i} data-role={role} disabled={checked||order.includes(i)} onClick={()=>setOrder(p=>p.includes(i)?p:[...p,i])}>{text}<small>{labels[role]}</small></button>)}</div>
 <div className="mt-asb-actions"><button type="button" disabled={checked||order.length!==task.parts.length} onClick={()=>setChecked(true)}>Satz überprüfen</button><button type="button" className="secondary" disabled={checked} onClick={reset}>Zurücksetzen</button><button type="button" className="secondary" onClick={()=>setHint(v=>!v)} aria-expanded={hint}> {hint?'Tipp verbergen':'Tipp anzeigen'}</button></div>
 {hint&&<p>Erster Satzteil: <strong>{task.parts[task.orders[0][0]][0]}</strong></p>}
 {checked&&<div className="mt-asb-feedback" data-correct={correct} aria-live="polite"><h3>{correct?'Richtig!':'Noch nicht richtig.'}</h3><p><strong>Musterlösung:</strong> {task.orders[0].map(i=>task.parts[i][0]).join(' ')}</p><p>{task.explanation}</p><button type="button" onClick={next}>{index===tasks.length-1?'Ergebnis anzeigen':'Weiter'}</button></div>}
 </div>}
 </section>;
}

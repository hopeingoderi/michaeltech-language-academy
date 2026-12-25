import { useState } from 'react';
import './advanced-grammar-excellence.css';

const cases = [
 {name:'Nominativ', question:'Wer oder was?', rule:'Das Subjekt steht im Nominativ. Auch nach sein, werden und bleiben kann ein Gleichsetzungsnominativ stehen.', articles:['der','die','das','die'], example:'Der Mitarbeiter arbeitet. Er ist ein Experte.'},
 {name:'Akkusativ', question:'Wen oder was?', rule:'Viele Verben wie besuchen, brauchen und kennen verlangen ein Akkusativobjekt. Auch für, durch, gegen, ohne und um verlangen den Akkusativ.', articles:['den','die','das','die'], example:'Ich besuche den Kollegen. Das Geschenk ist für ihn.'},
 {name:'Dativ', question:'Wem?', rule:'Verben wie helfen, danken und folgen verlangen den Dativ. Auch mit, nach, bei, seit, von, zu und aus verlangen den Dativ. Im Dativ Plural erhalten viele Nomen ein zusätzliches n.', articles:['dem','der','dem','den'], example:'Ich helfe dem Kollegen. Ich spreche mit den Mitarbeitern.'},
 {name:'Genitiv', question:'Wessen?', rule:'Der Genitiv bezeichnet unter anderem Zugehörigkeit. Maskuline und neutrale Nomen erhalten häufig -s oder -es. Während und trotz stehen in der Standardsprache meist mit dem Genitiv.', articles:['des','der','des','der'], example:'Das ist der Computer des Chefs. Während der Ausbildung lernte ich viel.'}
];
const tables = [
 {title:'Unbestimmte Artikel', rows:[['ein','eine','ein','—'],['einen','eine','ein','—'],['einem','einer','einem','—'],['eines','einer','eines','—']]},
 {title:'Possessivartikel: mein', rows:[['mein','meine','mein','meine'],['meinen','meine','mein','meine'],['meinem','meiner','meinem','meinen'],['meines','meiner','meines','meiner']]},
 {title:'Negativartikel: kein', rows:[['kein','keine','kein','keine'],['keinen','keine','kein','keine'],['keinem','keiner','keinem','keinen'],['keines','keiner','keines','keiner']]},
 {title:'Adjektive nach bestimmtem Artikel', rows:[['der neue','die neue','das neue','die neuen'],['den neuen','die neue','das neue','die neuen'],['dem neuen','der neuen','dem neuen','den neuen'],['des neuen','der neuen','des neuen','der neuen']]},
 {title:'Adjektive nach ein / mein', rows:[['ein neuer','eine neue','ein neues','meine neuen'],['einen neuen','eine neue','ein neues','meine neuen'],['einem neuen','einer neuen','einem neuen','meinen neuen'],['eines neuen','einer neuen','eines neuen','meiner neuen']]},
 {title:'Adjektive ohne Artikel', rows:[['neuer','neue','neues','neue'],['neuen','neue','neues','neue'],['neuem','neuer','neuem','neuen'],['neuen','neuer','neuen','neuer']]}
];
const pronouns = [ ['ich','du','er','sie','es','wir','ihr','sie / Sie'], ['mich','dich','ihn','sie','es','uns','euch','sie / Sie'], ['mir','dir','ihm','ihr','ihm','uns','euch','ihnen / Ihnen'], ['meiner','deiner','seiner','ihrer','seiner','unser','euer','ihrer / Ihrer'] ];
const questions = [
 {prompt:'___ Mitarbeiter arbeitet heute.', options:['Der','Den','Dem','Des'], answer:0, reason:'Das Subjekt steht im Nominativ.'},
 {prompt:'Ich besuche ___ Kollegen.', options:['der','den','dem','des'], answer:1, reason:'Besuchen verlangt den Akkusativ.'},
 {prompt:'Ich helfe ___ neuen Mitarbeiter.', options:['der','den','dem','des'], answer:2, reason:'Helfen verlangt den Dativ.'},
 {prompt:'Das ist der Computer ___ Chefs.', options:['der','den','dem','des'], answer:3, reason:'Der Genitiv zeigt hier Zugehörigkeit.'},
 {prompt:'Ich fahre mit ___ Bus zur Arbeit.', options:['der','den','dem','des'], answer:2, reason:'Mit verlangt den Dativ.'},
 {prompt:'Wir kaufen ein Geschenk für ___ Lehrer.', options:['der','den','dem','des'], answer:1, reason:'Für verlangt den Akkusativ.'},
 {prompt:'Während ___ Gesprächs mache ich Notizen.', options:['der','den','dem','des'], answer:3, reason:'Während steht hier mit dem Genitiv.'},
 {prompt:'___ neue Kollegin kommt morgen.', options:['Die','Der','Den','Dem'], answer:0, reason:'Die Kollegin ist das Subjekt im Nominativ.'},
 {prompt:'Ich danke ___ Kollegin.', options:['die','der','den','das'], answer:1, reason:'Danken verlangt den Dativ.'},
 {prompt:'Wir brauchen ___ neuen Drucker.', options:['ein','einem','eines','einen'], answer:3, reason:'Brauchen verlangt Akkusativ; Drucker ist maskulin.'},
 {prompt:'Das Büro ___ neuen Chefin ist hell.', options:['der','die','den','dem'], answer:0, reason:'Die feminine Genitivform lautet der.'},
 {prompt:'___ neuer Kollege ist sehr freundlich.', options:['Meinen','Meinem','Mein','Meines'], answer:2, reason:'Das Subjekt steht im Nominativ.'},
 {prompt:'Ich lege die Akte auf ___ Tisch.', options:['dem','den','des','der'], answer:1, reason:'Das Ziel des Legens verlangt hier Akkusativ.'},
 {prompt:'Die Akte liegt auf ___ Tisch.', options:['den','des','der','dem'], answer:3, reason:'Die Ortsangabe verlangt hier Dativ.'},
 {prompt:'Wir sprechen mit den ___.', options:['Mitarbeitern','Mitarbeiter','Mitarbeiters','Mitarbeiteres'], answer:0, reason:'Dativ Plural erhält hier ein zusätzliches n.'},
 {prompt:'Ich sehe den neuen ___.', options:['Kunde','Kundes','Kunden','Kundem'], answer:2, reason:'Kunde gehört zur N-Deklination.'},
 {prompt:'Der Chef gibt ___ einen Auftrag. (ich)', options:['mich','mir','ich','meiner'], answer:1, reason:'Der Empfänger steht im Dativ.'},
 {prompt:'Die Chefin kennt ___. (er)', options:['ihm','er','seiner','ihn'], answer:3, reason:'Kennen verlangt Akkusativ.'},
 {prompt:'Trotz ___ Problems arbeiten wir weiter.', options:['des','dem','den','der'], answer:0, reason:'Trotz steht in der Standardsprache meist mit Genitiv.'},
 {prompt:'Sie arbeitet ohne ___ Computer.', options:['ihrem','ihres','ihren','ihrer'], answer:2, reason:'Ohne verlangt Akkusativ; Computer ist maskulin.'},
 {prompt:'Er ist ___ erfahrener Techniker.', options:['einen','ein','einem','eines'], answer:1, reason:'Nach sein steht hier ein Gleichsetzungsnominativ.'},
 {prompt:'Die Qualität ___ Materials ist wichtig.', options:['dem','den','der','des'], answer:3, reason:'Material ist neutral; Genitiv: des Materials.'},
 {prompt:'Wir haben ___ freien Plätze.', options:['keine','keinen','keinem','keiner'], answer:0, reason:'Akkusativ Plural: keine freien Plätze.'},
 {prompt:'Sie arbeitet bei ___ Unternehmen.', options:['ein','einen','einem','eines'], answer:2, reason:'Bei verlangt Dativ; Unternehmen ist neutral.'}
];
export default function AdvancedGrammarExcellence(){
 const [index,setIndex]=useState(0);
 const [answers,setAnswers]=useState<number[]>([]);
 const done=index===questions.length;
 const score=answers.filter((a,i)=>a===questions[i].answer).length;
 const q=questions[index];
 return <section className="mt-age" aria-label="Kasus-Masterclass">
  <div className="mt-age-hero"><span>GRAMMAR EXCELLENCE · B1</span><h2>Die vier Fälle im Deutschen</h2><p>Verstehen · Unterscheiden · Anwenden</p></div>
  <a className="mt-age-jump" href="#mt-kasus-training"><span><strong>Kasus-Training starten</strong><small>24 interaktive Multiple-Choice-Aufgaben · freiwillig</small></span><span aria-hidden="true">↓</span></a>
  <p>Lernziel: Du erkennst die vier Fälle und verwendest sie in beruflichen Situationen.</p>
  <div className="mt-age-grid">{cases.map((c,i)=><article className={"mt-case-"+i} key={c.name}><h3>{c.name} · {c.question}</h3><p>{c.rule}</p><p><strong>Beispiel:</strong> {c.example}</p></article>)}</div>
  <div className="mt-age-table"><table><caption>Bestimmte Artikel</caption><thead><tr>{['Kasus','Maskulin','Feminin','Neutrum','Plural'].map(h=><th scope="col" key={h}>{h}</th>)}</tr></thead><tbody>{cases.map((c,i)=><tr className={"mt-case-"+i} key={c.name}><th scope="row">{c.name}</th>{c.articles.map((a,i)=><td key={i}>{a}</td>)}</tr>)}</tbody></table></div>
  <h3>Artikel und Endungen vertiefen</h3><p>Der Kasus bestimmt zusammen mit Genus und Numerus die Form des Artikels. Im Plural gibt es keinen unbestimmten Artikel. Die Adjektivendung hängt auch davon ab, ob ein Artikel die grammatische Information bereits zeigt.</p>
  {tables.map(t=><details key={t.title} className="mt-age-detail"><summary>{t.title}</summary><div className="mt-age-table"><table><caption>{t.title}</caption><thead><tr>{['Kasus','Maskulin','Feminin','Neutrum','Plural'].map(h=><th scope="col" key={h}>{h}</th>)}</tr></thead><tbody>{t.rows.map((r,i)=><tr className={"mt-case-"+i} key={cases[i].name}><th scope="row">{cases[i].name}</th>{r.map((v,j)=><td key={j}>{v}</td>)}</tr>)}</tbody></table></div></details>)}
  <details className="mt-age-detail"><summary>Personalpronomen</summary><p>Genitivformen der Personalpronomen sind heute selten. Possessivartikel wie mein und dein sind eine andere Wortgruppe.</p><div className="mt-age-table"><table><caption>Personalpronomen nach Kasus</caption><tbody>{pronouns.map((r,i)=><tr className={"mt-case-"+i} key={i}><th scope="row">{cases[i].name}</th>{r.map((v,j)=><td key={j}>{v}</td>)}</tr>)}</tbody></table></div></details>
  <h3>Präpositionen und Verben</h3><div className="mt-age-grid"><article className="mt-case-1"><h3>Akkusativ</h3><p>durch, für, gegen, ohne, um</p><p>besuchen, brauchen, kennen</p><p>Wir brauchen einen Computer.</p></article><article className="mt-case-2"><h3>Dativ</h3><p>aus, bei, mit, nach, seit, von, zu</p><p>helfen, danken, folgen</p><p>Ich danke meiner Kollegin.</p></article><article className="mt-case-3"><h3>Genitiv</h3><p>wegen, trotz, während (standardsprachlich meist Genitiv)</p><p>Während des Gesprächs mache ich Notizen.</p></article><article><h3>Wechselpräpositionen</h3><p>an, auf, hinter, in, neben, über, unter, vor, zwischen</p><p>Wo? Die Akte liegt auf dem Tisch (Dativ).</p><p>Wohin? Ich lege die Akte auf den Tisch (Akkusativ).</p><p>Bewegung allein entscheidet nicht: Ich laufe im Park (Dativ).</p></article></div>
  <h3>N-Deklination und Nomenendungen</h3><p>Der Kunde → den Kunden → dem Kunden → des Kunden. Viele schwache maskuline Nomen erhalten außerhalb des Nominativ Singular -n oder -en. Im Dativ Plural: mit den Mitarbeitern, aber mit den Autos. Im Genitiv Singular: des Computers, des Gesprächs.</p>
  <h3>Satzanalyse</h3><div className="mt-age-sentence">{[['Der Lehrer',0],['gibt',-1],['dem Schüler',2],['das Buch',1],['des Autors.',3]].map(([word,i])=><span key={word} className={"mt-case-"+i}><strong>{word}</strong><small>{typeof i==='number'&&i>=0?cases[i].name:'Verb'}</small></span>)}</div>
  <p>Der Lehrer: Nominativ · dem Schüler: Dativ · das Buch: Akkusativ · des Autors: Genitiv.</p>
  <h3>Typische Fehler</h3><p><del>Mit den Bus.</del> → <strong>Mit dem Bus.</strong> Mit verlangt Dativ.</p><p><del>Das Büro des Chef.</del> → <strong>Das Büro des Chefs.</strong> Hier braucht das Nomen ein Genitiv-s.</p><p><del>Ich helfe den Kollegen.</del> (wenn eine einzelne männliche Person gemeint ist)</p><p><strong>Ich helfe dem Kollegen.</strong> Helfen verlangt den Dativ. Im Plural ist „den Kollegen“ dagegen korrekt.</p>
  <div id="mt-kasus-training" className="mt-age-training"><header className="mt-age-training-head"><span>INTERAKTIVES TRAINING · B1</span><h3>Kasus-Training</h3><p>24 Aufgaben · Wähle jeweils die richtige Antwort.</p></header><p>Freiwillige Übung: Das Ergebnis wird nicht gespeichert und beeinflusst die Lektionsbewertung nicht.</p>
  {done?<div aria-live="polite"><p>Ergebnis: {score} von {questions.length} richtig.</p><button type="button" onClick={()=>{setAnswers([]);setIndex(0);}}>Wiederholen</button></div>:<div><p>Frage {index+1} von {questions.length}</p><progress aria-label="Übungsfortschritt" value={answers.length} max={questions.length}/><p className="mt-age-question"><strong>{q.prompt}</strong></p><div className="mt-age-options mt-choice-group" role="group" aria-label="Antwortmöglichkeiten">{q.options.map((o,i)=><button type="button" className={"secondary "+(answers[index]!==undefined?(i===q.answer?"mt-age-correct":answers[index]===i?"mt-age-wrong":""):"")} key={o} aria-pressed={answers[index]===i} disabled={answers[index]!==undefined} onClick={()=>setAnswers(prev=>[...prev,i])}><span className="mt-choice-letter" aria-hidden="true">{String.fromCharCode(65+i)}</span><span>{o}</span><span className="mt-choice-mark" aria-hidden="true">{answers[index]!==undefined&&i===q.answer?'✓':answers[index]===i?'×':'○'}</span></button>)}</div><div aria-live="polite">{answers[index]!==undefined&&<p>{answers[index]===q.answer?'Richtig!':'Noch nicht richtig. Lösung: '+q.options[q.answer]+'.'} {q.reason}</p>}</div><button className="primary mt-choice-next" type="button" disabled={answers[index]===undefined} onClick={()=>setIndex(i=>i+1)}>{index===questions.length-1?'Ergebnis anzeigen':'Weiter'}</button></div>}
  </div>
 </section>;
}

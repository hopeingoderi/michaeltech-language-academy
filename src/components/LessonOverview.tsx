import type {FoundationLesson} from '../courses/foundation';
import type {SpeechAction} from '../audio/useSpeechPlayback';
import {Terms} from './LessonPath';
import {lessonLabels} from './lessonLabels';
import {useState} from 'react';
import './overview.css';

const ui={
  de:{heading:'Das lernst du in dieser Lektion',title:'Welche Begrüssung passt?',forms:'Wer ist gemeint?',preview:'So klingt das im Alltag',practice:'Das übst du',test:'Aufgaben im Abschlusstest',tip:'Wähle eine Person und beobachte, wie sich das Verb ändert.'},
  en:{heading:'What you’ll learn',title:'Which greeting fits?',forms:'Who are you talking about?',preview:'A conversation you’ll practise',practice:'Your practice tasks',test:'questions in the final test',tip:'Choose a subject and notice how the verb changes.'},
  fr:{heading:'Ce que tu vas apprendre',title:'Quelle salutation choisir ?',forms:'De qui parles-tu ?',preview:'Un dialogue à pratiquer',practice:'À toi de jouer',test:'questions dans le test final',tip:'Choisis un sujet et observe la forme du verbe.'}
};
const first={
  de:{
    aim:'Du begrüsst Freunde und Menschen, die du noch nicht kennst. Du stellst dich vor. Du verabschiedest dich höflich.',
    lines:[<>Mit dem Verb <em>sein</em> kannst du dich vorstellen.<br/>Du kannst auch einen <strong>Zustand</strong> beschreiben.</>,
      <>Ein <strong>Zustand</strong> sagt, wie es dir gerade geht.<br/><b>Ich</b> <em>bin</em> müde.</>,
      <>Wähle die <em>Verbform</em> passend zum <b>Subjekt</b>.<br/>Das Subjekt sagt dir, um wen oder was es geht.</>],
    cards:[['Informell · du','Hallo','Passt gut zu Freunden und Menschen, die du duzt.','Hallo, Lea! Wie geht es dir?','Tschüss, bis morgen!'],
      ['Formell · Sie','Guten Tag','Passt auch zu unbekannten Personen, zum Beispiel am Empfang.','Guten Tag, Frau Keller! Wie geht es Ihnen?','Auf Wiedersehen!']],
    forms:[['Ich','bin','müde.'],['Du','bist','müde.'],['Sie','sind','müde.']],
    intro:<>Wenn du dich vorstellst, sagst du zum Beispiel „<b>Ich</b> <em>bin</em> Lina.“</>,
    task:'Begrüsse zuerst eine Freundin. Stell dich danach einer neuen Lehrperson vor. Wähle jeweils die passende Begrüssung und Verabschiedung.'
  },
  en:{
    aim:'You greet a friend. You greet someone you have just met. You introduce yourself and say goodbye.',
    lines:[<>Use the verb <em>to be</em> to describe a <strong>state</strong> or introduce yourself.</>,
      <>Choose the <em>verb form</em> that matches the <b>subject</b>.<br/>The subject tells you who or what the sentence is about.</>],
    cards:[['Informal','Hi','Use this with friends and people you know well.','Hi, Sam! How are you?','Bye! See you tomorrow.'],
      ['Polite','Good morning','Use this when you meet someone in the morning.','Good morning, Ms Green. How are you?','Goodbye, Ms Green.']],
    forms:[['I','am','ready.'],['You','are','ready.'],['She','is','ready.']],
    intro:<>To introduce yourself, say “<b>I</b> <em>am</em> Lina.”<br/>You can also say “I’m Lina.”</>,
    task:'Greet a friend and then a new teacher. Introduce yourself and say goodbye. Use good night when leaving at night or going to bed.'
  },
  fr:{
    aim:'Tu salues un ami. Tu salues une personne que tu ne connais pas. Tu te présentes et tu dis au revoir.',
    lines:[<>Le verbe <em>être</em> permet de décrire un <strong>état</strong> ou de te présenter.</>,
      <>Choisis la <em>forme du verbe</em> qui correspond au <b>sujet</b>.<br/>Le sujet indique de qui ou de quoi on parle.</>],
    cards:[['Familier · tu','Salut','Avec un ami ou une personne que tu tutoies.','Salut, Léa ! Comment vas-tu ?','À demain !'],
      ['Poli · vous','Bonjour','Convient aussi aux personnes que tu ne connais pas.','Bonjour, Madame ! Comment allez-vous ?','Au revoir, Madame !']],
    forms:[['Je','suis','ici.'],['Tu','es','ici.'],['Vous','êtes','ici.']],
    intro:<>Pour te présenter, tu peux dire « <b>Je</b> <em>suis</em> Lina. »</>,
    task:'Salue une amie puis une personne que tu ne connais pas. Présente-toi et prends congé en choisissant entre tu et vous.'
  }
};

const start={
  de:['Dein Sprachniveau','An der MichaelTech Language Academy lernst du von A1 bis C2.','Diese Lektion ist für Anfänger (A1).','Du bist unsicher, wo du anfangen sollst?','Wir empfehlen dir den Einstufungstest.','Er zeigt dir, welches Niveau zu dir passt.','Zum Einstufungstest','Dein letztes Testergebnis'],
  en:['Your level','At MichaelTech Language Academy, you can learn from A1 to C2.','This lesson is for beginners (A1).','Unsure where to start?','We recommend the placement test.','It helps you choose the right level.','Open placement test','Your last test result'],
  fr:['Ton niveau','À la MichaelTech Language Academy, tu peux apprendre du niveau A1 au niveau C2.','Cette leçon est pour les débutants (A1).','Tu ne sais pas par où commencer ?','Nous te conseillons le test de niveau.','Il te propose un niveau adapté.','Ouvrir le test de niveau','Ton dernier résultat']
};

function sentences(value:string){
  return value.split(/(?<=[.!?…][»”’]?)\s+(?=[A-ZÀ-Þ0-9«“])/u);
}
function lines(value:string){
  return sentences(value).map((line,i)=><span className="ov-sentence" key={i}>{line}</span>);
}

export default function LessonOverview({lesson:l,prompts,speak,onPlacement,recommendation}:{onPlacement?:()=>void;recommendation?:string;lesson:FoundationLesson;prompts:string[];speak:SpeechAction}){
  const guide=start[l.course];
  const t=ui[l.course], data=first[l.course], labels=lessonLabels(l.course);
  const [index,set]=useState(0);
  const [subject,verb,end]=data.forms[index];
  const introduction=l.id==='a1-'+l.course+'-01';
  function audio(text:string){
    const label=speak.label?.(text,labels.audio)??labels.audio;
    return <button type="button" className="secondary" aria-label={label+' · '+text} onClick={()=>speak(text)}>{label}</button>;
  }
  return <div className="overview">
    {introduction && <aside className="ov-start">
      <h3>{guide[0]}</h3>
      <p>{guide[1].split(/(A1|C2)/).map((part,i)=>i%2?<b key={i}>{part}</b>:part)}</p>
      <p>{guide[2].split('A1')[0]}<em>A1</em>{guide[2].split('A1')[1]}</p>
      {recommendation ? <p>{guide[7]} · <strong>{recommendation}</strong></p> : <p>{guide[3]}</p>}
      {!recommendation && <p>{guide[4]}</p>}
      {!recommendation && <p>{guide[5]}</p>}
      {onPlacement && <button type="button" className="primary" onClick={onPlacement}>{guide[6]} →</button>}
    </aside>}
    <h3>{t.heading}</h3>
    {introduction?<p>{lines(data.aim)}</p>:<ul>{prompts.map(line=><li key={line}>{lines(line)}</li>)}</ul>}
    {introduction?<><div className="ov-rule">{data.lines.map((line,i)=><p key={i}>{line}</p>)}</div>
      <h3>{t.title}</h3>
      <div className="ov-pair">{data.cards.map(([style,word,context,greeting,bye])=>
        <div key={word} className="ov-card">
          <small>{style}</small><h4>{word}</h4><p>{context}</p>
          <div className="ov-sample">{lines(greeting)}{lines(bye)}</div>
          {audio(greeting+' '+bye)}
        </div>)}</div>
      <h3>{t.forms}</h3><p>{t.tip}</p>
      <div className="ov-rule">
        <div className="ov-switch" role="group" aria-label={t.forms}>{data.forms.map(([person],i)=>
          <button key={person} type="button" aria-pressed={index===i} onClick={()=>set(i)}>{person}</button>)}</div>
        <div className="ov-answer"><span aria-live="polite"><b>{subject}</b> <em>{verb}</em> {end}</span>{audio([subject,verb,end].join(' '))}</div>
        <p>{data.intro}</p>
      </div>
    </>:<>
      <div className="ov-rule">{sentences(l.theory).map((line,i)=>
        <p key={i}><Terms value={line} words={l.vocabulary}/></p>)}</div>
      <h3>{t.preview}</h3>
      {l.dialogue.slice(0,2).map((line,i)=><p key={i}>{sentences(line).map((sentence,j)=><span key={j} className="ov-sentence"><Terms value={sentence} words={l.vocabulary}/></span>)}</p>)}
      {audio(l.dialogue.slice(0,2).map(s=>s.replace(/^[AB]:\s*/,'')).join(' '))}
    </>}
    <div className="ov-task"><h3>{t.practice}</h3>
      <p>{lines(introduction?data.task:l.speaking)}</p>
      <p><strong>{l.exercises.length} {t.test}</strong></p>
    </div>
  </div>;
}

const pathText={
  de:['In dieser Lektion','Beispiel im Alltag','Höre die Frage und antworte laut.','Antwort zeigen','Noch einmal','Lerne die Wörter mit den Karten.','Übernimm danach eine Rolle im Dialog.','Zum Schluss schreibst du deinen eigenen Text.','Du übst','Wähle ein Wort und höre es dir an.'],
  en:['This lesson','In context','Listen to the question and answer aloud.','Show answer','Try again','Study the words with flashcards.','Then take a role in the dialogue.','Finally, write your own text.','You will practise','Choose a word and listen to it.'],
  fr:['Dans cette leçon','En situation','Écoute la question et réponds à voix haute.','Voir la réponse','Recommencer','Apprends les mots avec les cartes.','Puis joue un rôle dans le dialogue.','Enfin, rédige ton propre texte.','Tu vas travailler','Choisis un mot et écoute-le.']
};
export type LevelHelp={onPlacement?:()=>void;recommendation?:string};
export function GuidedOverview({lesson:l,level,speak,onPlacement,recommendation,goals,material}:LevelHelp & {
  lesson:FoundationLesson;level:string;speak:SpeechAction;goals:string[];material?:import('../courses/pathways/build').Material
}){
  const [word,pick]=useState(0),[shown,reveal]=useState(false);
  const guide=start[l.course],t=ui[l.course],labels=lessonLabels(l.course),txt=pathText[l.course];
  const [term,meaning]=l.vocabulary[word];
  const [ask,reply]=l.dialogue.slice(0,2).map(v=>v.replace(/^[AB]:\s*/,''));
  const focus=material?.guides[0];
  const cue=focus?.sample.split(/\[([^\]]+)\]/)[1];
  function explain(line:string){
    if(!cue) return sample(line);
    const escaped=cue.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    const match=new RegExp('(?<![\\p{L}])'+escaped+'(?![\\p{L}])','iu');
    return sample(line.replace(match,'[$&]'));
  }
  function listen(value:string){
    const label=speak.label?.(value,labels.audio)??labels.audio;
    return <button type="button" className="secondary" aria-label={label+' · '+value} onClick={()=>speak(value)}>{label}</button>;
  }
  function sample(value:string){
    return sentences(value).map((line,i)=><span key={i} className="ov-sentence">{line.split(/\[([^\]]+)\]/).map((s,j)=>j%2?<em key={j}>{s}</em>:<Terms key={j} value={s} words={l.vocabulary}/>)}</span>);
  }
  return <div className="overview">
    <details className="ov-start">
      <summary>{guide[0]} · <em>{level}</em>{recommendation && <> · {guide[7]} <strong>{recommendation}</strong></>}</summary>
      <p>{guide[1]}</p><p>{guide[3]}</p><p>{guide[4]}</p><p>{guide[5]}</p>
      {onPlacement && <button type="button" className="primary" onClick={onPlacement}>{guide[6]} →</button>}
    </details>
    <h3>{t.heading}</h3>
    <p>{lines(material?.scene.context??l.theory)}</p>
    {focus ? <p>{txt[8]} · <b>{focus.name}</b></p> : <ul>{goals.map((goal,i)=><li key={i}>{lines(goal)}</li>)}</ul>}
    <div className="ov-rule">
      {sentences(focus?.why??l.grammar[0]).map((line,i)=><p key={i}>{explain(line)}</p>)}
    </div>
    {material && focus && <div className="ov-pair">
      {[focus.sample,material.scene.sample].map((s,i)=><section className="ov-card" key={i}>
        <small>{i?txt[1]:labels.grammar}</small>
        <div className="ov-sample">{sample(s)}</div>{listen(s.replace(/[\[\]]/g,''))}
      </section>)}
    </div>}
    <h3>{labels.vocabulary}</h3>
    <p>{txt[9]}</p>
    <div className="ov-rule">
      <div className="ov-switch" role="group" aria-label={labels.vocabulary}>
        {l.vocabulary.slice(0,4).map(([w],i)=><button type="button" key={i} aria-pressed={word===i}
          onClick={()=>{pick(i);speak(w)}}>{w}</button>)}
      </div>
      <div className="ov-answer"><span aria-live="polite"><b>{term}</b> · {meaning}</span>{listen(term)}</div>
    </div>
    <h3>{t.preview}</h3>
    <p>{txt[2]}</p>
    <div className="ov-rule">
      <div className="ov-answer"><span>{sample(ask)}</span>{listen(ask)}</div>
      <button type="button" className="secondary" aria-expanded={shown} onClick={()=>reveal(!shown)}>{shown?txt[4]:txt[3]}</button>
      {shown && <div className="ov-answer"><span>{sample(reply)}</span>{listen(reply)}</div>}
    </div>
    <div className="ov-task"><h3>{t.practice}</h3>
      <ol>{[focus?.action??l.speaking,txt[5],txt[6],txt[7]].map((s,i)=><li key={i}>{lines(s)}</li>)}</ol>
      <p><strong>{l.exercises.length} {t.test}</strong></p>
    </div>
  </div>;
}

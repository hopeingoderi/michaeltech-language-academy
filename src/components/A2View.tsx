import {TripLab,TripReview,tripHints} from './TripLab';
import {TeachingText, ColorKey} from './TeachingText';
import {GuidedOverview,type LevelHelp} from './LessonOverview';
import { build, type Material, type Book } from '../courses/pathways/build';
import type { Unit } from '../courses/pathways/catalog';
import { Terms } from './LessonPath';
import A2Recall from "./A2Recall";
import { useState } from 'react';
import { getA2Lesson } from '../courses/a2';
import { a2Catalog } from '../courses/a2Catalog';
import { practice, type Challenge } from '../courses/a2Practice';
import { useLessonSpeech } from '../audio/useSpeechPlayback';
import { speechPlayback } from '../audio/speechPlayback';
import { lessonLabels } from './lessonLabels';
import SentenceBuilder6 from './SentenceBuilder6';
import VocabularyMastery8 from './VocabularyMastery8';
import Flashcards from './learning/Flashcards';
import MemoryEngine from './learning/MemoryEngine';
import ListeningMastery9 from './ListeningMastery9';
import ExerciseEngine from './learning/ExerciseEngine';
import { useLessonPath, Tools } from './LessonPath';
import FocusGuide from './FocusGuide';

const text = {
  de: {
    steps:['Situation','Grammatik','Wortschatz','Hören','Anwenden','Test'],
    path:'Lernweg', turn:'Deine Antwort', reply:'Antworte zuerst laut. Wähle dann den passenden Satz.',
    done:'Gespräch geschafft', lab:'Satz für Satz', example:'Beispiel', role:'Übernimm eine Rolle',
    show:'Einblenden', hide:'Ausblenden', compare:'Mit dem Beispiel vergleichen',
    self:'Prüfe deinen Text selbst', words:'Wörter', note:'Dein Entwurf bleibt beim Schrittwechsel erhalten. Beim Verlassen der Lektion geht er verloren.',
    threshold:'Mit 16 von 20 richtigen Antworten bestehst du den Test.', review:'Fehler wiederholen', solved:'Gelöst',
    guide:'Wähle ein Beispiel und tippe auf die Satzteile, um sie einzeln zu hören.',
    recall:'Sag den verdeckten Satz laut. Blende ihn dann ein und vergleiche.',
    again:'Gespräch erneut üben', full:'Ganzer Dialog', model:'Antwortbeispiel'
  },
  en: {
    steps:['Situation','Grammar','Vocabulary','Listening','Your turn','Test'],
    path:'Lesson steps', turn:'Your reply', reply:'Say your answer aloud first. Then choose the reply that fits.',
    done:'Conversation complete', lab:'Inside the sentence', example:'Example', role:'Choose your role',
    show:'Reveal', hide:'Hide', compare:'Compare with a model answer',
    self:'Check your own writing', words:'words', note:'Your draft stays here as you change steps. It clears when you leave the lesson.',
    threshold:'Get 16 out of 20 answers right to pass.', review:'Review mistakes', solved:'Solved',
    guide:'Choose an example and tap each part to hear how the sentence fits together.',
    recall:'Say the hidden line aloud. Reveal it and compare your version.',
    again:'Practise the conversation again', full:'Full dialogue', model:'Sample reply'
  },
  fr: {
    steps:['Situation','Grammaire','Vocabulaire','Écoute','À toi','Test'],
    path:'Étapes de la leçon', turn:'Ta réponse', reply:'Réponds d’abord à voix haute. Choisis ensuite la réponse qui convient.',
    done:'Dialogue terminé', lab:'La phrase en détail', example:'Exemple', role:'Choisis ton rôle',
    show:'Afficher', hide:'Masquer', compare:'Comparer avec un modèle',
    self:'Relis ton texte', words:'mots', note:'Ton brouillon reste disponible entre les étapes. Il disparaît si tu quittes la leçon.',
    threshold:'Il faut 16 bonnes réponses sur 20 pour réussir.', review:'Revoir les erreurs', solved:'Réponses correctes',
    guide:'Choisis un exemple et touche chaque partie de la phrase pour l’écouter.',
    recall:'Dis la phrase cachée à voix haute. Affiche-la ensuite pour comparer.',
    again:'Rejouer le dialogue', full:'Dialogue complet', model:'Exemple de réponse'
  }
};

type Props = LevelHelp & {material?:Material; lessonId:string; userId:string; onBack:()=>void; onComplete:()=>void};
export default function A2View(props:Props) {
  return <Lesson key={JSON.stringify([props.userId,props.lessonId])} {...props}/>;
}

export function withBook(book:Book){
  return function PathView({unit,...props}:Props & {unit:Unit}){
    const [material]=useState(()=>build(unit,book));
    return <A2View {...props} material={material}/>;
  };
}

function Lesson({material,onPlacement,recommendation,lessonId,userId,onBack,onComplete}:Props) {
  const l=material?.lesson ?? getA2Lesson(lessonId);
  const trip=l.id==="a2-de-past";
  const entry=a2Catalog.find(item=>item.id===lessonId)!;
  const p=material?.practice ?? practice[entry.id], t=text[l.course], labels=lessonLabels(l.course);
  const {step,menu,footer}=useLessonPath(l.course);
  const [audio,setAudio]=useState('');
  const speak=useLessonSpeech(l.course,()=>setAudio(labels.audioError),()=>setAudio(''));
  const [choices,choose]=useState<Record<number,string>>({});
  const [errors,mark]=useState<number[]>([]);
  const [example,setExample]=useState(0);
  const [role,setRole]=useState('');
  const [visible,reveal]=useState<number[]>([]);
  const [draft,write]=useState('');
  const [checked,check]=useState<number[]>([]);

  const checks=[l.check,...p.checks];
  const solved=checks.filter((q,i)=>choices[i+2]===q[1]).length;
  const row=p.examples[example];
  function listen(line:string, label=labels.audio){
    return <button type="button" className="secondary ap-play" onClick={()=>speak(line)}>
      {speak.label?.(line,label) ?? label}
    </button>;
  }
  function question([prompt,right,wrong,reason]:Challenge,i:number){
    const answer=choices[i], ok=answer===right;
    const options=(i+Number(l.number))%2 ? [wrong,right] : [right,wrong];
    return <div className="ap-question" key={i}>
      <div className="ap-line"><h3>{prompt}</h3>{i<2 && listen(prompt)}</div>
      <div role="group" aria-label={prompt} className="mt-choice-group">
        {options.map((value,n)=>{
          const selected=value===answer;
          return <button type="button" key={value} aria-pressed={selected}
            className={'option '+(selected?(ok?'good':'bad'):'')}
            onClick={()=>{
              choose(old=>({...old,[i]:value}));
              if(value!==right && i>=2) mark(old=>old.includes(i)?old:[...old,i]);
            }}>
            <span className="mt-choice-letter" aria-hidden="true">{n?'B':'A'}</span><span>{value}</span>
            <span className="mt-choice-mark" aria-hidden="true">{selected?(ok?'✓':'×'):'○'}</span>
          </button>;
        })}
      </div>
      <div role="status">{answer && <p className="ap-note"><b>{ok?labels.correct:labels.wrong}.</b> {reason}</p>}</div>
      {ok && listen(right)}
    </div>;
  }
  const completed=p.turns.every((turn,i)=>choices[i]===turn[1]);
  return <article className="lesson premium-lesson ap academy-path" lang={l.course}>
    <header className="ap-banner">
      <div className="ap-kicker">{material?.level??'A2'} &nbsp; / &nbsp; {labels.lesson} {l.number}</div>
      <h1>{l.title}</h1>
    </header>
    {menu}
    <div role="status">{audio}</div>
    <div hidden={step!==0}>
      {trip && <p className="ap-note">Etwa 35–45 Minuten · Du kennst «haben» und «sein» im Präsens.</p>}
      <GuidedOverview lesson={l} level={material?.level??'A2'} speak={speak} goals={l.goals}
        material={material} onPlacement={onPlacement} recommendation={recommendation}/>
    </div>
    <div hidden={step!==1}>
      <Tools course={l.course} names={l.course==='de'?['Erklärung','Satzanalyse','Üben','Satzbau']:l.course==='fr'?['Explication','Analyse','Exercices','Construction']:['Explanation','Sentence','Practice','Builder']}>
      {material ? <div>
        <ColorKey course={l.course}/>{material.guides.map(({name,why,sample,other,action},index)=>{
          const [before,term,after]=sample.split(/\[([^\]]+)\]/);
          return <details key={name} open={index===0} className="course-topic">
            <summary>{name}</summary>
            {why.split(/(?<=[.!?])\s+/).map(line=><p key={line}><TeachingText course={l.course} text={line}/></p>)}
            <div className="ap-line"><strong>{before}<mark>{term}</mark>{after}</strong>{listen(before+term+after)}</div>
            {index===0 && <div className="ap-note">
              <p>{material.scene.context}</p>
              <div className="ap-line"><strong>{material.scene.sample.split(/\[([^\]]+)\]/).map((part,i)=>i===1?<mark key={i}>{part}</mark>:part)}</strong>
              {listen(material.scene.sample.replace(/[\[\]]/g,''))}</div>
            </div>}
            <p>{material.t.contrast} · {other}</p>
            <p className="ap-note">{action}</p>
          </details>;
        })}
        {material.legacy && <div className="ap-note"><h3>{material.legacy.title}</h3>
          <p>{material.legacy.phrase}</p><p>{material.legacy.explanation}</p></div>}
      </div> : trip ? <TripLab speak={speak}/> : <FocusGuide lesson={entry} speak={speak}/>}
      <div>

        <h3>{t.lab}</h3><p>{t.guide}</p>
        <div className="ap-tools">{p.examples.map((_,n)=><button key={n} aria-pressed={n===example}
          onClick={()=>{speechPlayback.stop();setExample(n)}}>{t.example} {n+1}</button>)}</div>
        <div className="ap-parts">{row.map((part,i)=><button key={i} onClick={()=>speak(part)}>
          <small>{p.roles[i]}</small><strong>{part}</strong><span aria-hidden="true">{speak.symbol?.(part)}</span>
        </button>)}</div>
        <div className="ap-line"><strong>{row.join(' ')}</strong>{listen(row.join(' '))}</div>
      </div>
      <div className="gx4">
        <div className="gx4-grid">{l.grammar.map((rule,i)=><article key={rule}><small>0{i+1}</small><p><TeachingText course={l.course} text={rule}/></p></article>)}</div>
        <h3>{t.solved} · {solved} / {checks.length}</h3>
        {material && <details><summary>{labels.reading}</summary><p style={{whiteSpace:"pre-line"}}>{l.reading}</p></details>}
        {checks.map((q,i)=>question(q,i+2))}
        <div className="ap-tools">
          <button className="secondary" onClick={()=>{choose(old=>({...old,2:'',3:'',4:''}));mark([])}}>{labels.retry}</button>
          {!!errors.length && <button className="secondary" onClick={()=>{
            choose(old=>Object.fromEntries(Object.entries(old).filter(([key])=>!errors.includes(Number(key)))));
            mark([]);
          }}>{t.review} ({errors.length})</button>}
        </div>
      </div>
      <SentenceBuilder6 course={l.course} speak={speak} practice={l}/>
      </Tools>
    </div>
    <div hidden={step!==2}>
      <Tools course={l.course} kind="words" names={{de:['Wörter','Karten','Lücken','Wiederholen'],en:['Words','Flashcards','Fill the gap','Review'],fr:['Mots','Cartes','Texte à trous','Révision']}[l.course]}>
      <>{trip && <details><summary>Nomen mit Artikel und Plural lernen</summary>
        {['der Zug – die Züge','der Bahnhof – die Bahnhöfe','die Fahrkarte – die Fahrkarten','der See – die Seen','die Reise – die Reisen','die Verspätung – die Verspätungen','der Anschluss – die Anschlüsse','die Anzeigetafel – die Anzeigetafeln','das Gleis – die Gleise'].map(line=><div key={line} className="ap-line"><span>{line}</span>{listen(line)}</div>)}
      </details>}<VocabularyMastery8 level={material?.level} lesson={l} speak={speak}/></>
      <Flashcards course={l.course} level={material?.level??'A2'} context={[...l.dialogue,l.reading]} words={l.vocabulary} speak={speak} labels={labels}/>
      <A2Recall lesson={l} speak={speak}/>
      <MemoryEngine userId={userId} words={l.vocabulary} course={l.course} speak={speak}/>
      </Tools>
    </div>
    <div hidden={step!==3}>
      <Tools course={l.course} kind="listen">
      <>
      <h3>{labels.dialogue} · {t.role}</h3>
      <div className="ap-tools">{['A','B',''].map(name=><button key={name} aria-pressed={role===name}
        onClick={()=>{speechPlayback.stop();setRole(name);reveal([])}}>{name||t.full}</button>)}</div>
      {role && <p>{t.recall}</p>}
      {l.dialogue.map((line,i)=>{
        const who=line[0], phrase=line.slice(3);
        const hidden=role===who && !visible.includes(i);
        return <div key={i} className={'ap-bubble ap-'+who}><b>{who}</b>
          <div>{hidden ? <p>{t.turn} …</p> : <p>{phrase}</p>}
            <div className="ap-tools">{role===who && <button onClick={()=>reveal(hidden?[...visible,i]:visible.filter(n=>n!==i))}>{hidden?t.show:t.hide}</button>}
              {!hidden && listen(phrase)}</div>
          </div>
        </div>;
      })}
      {listen(l.dialogue.map(s=>s.slice(3)).join(' '),t.full)}
      <h3>{labels.pronunciation}</h3><p className="ap-note">{l.pronunciation}</p>
      </>
      <>
      <h3>{labels.reading}</h3>{listen(l.reading)}{material?l.reading.split(/(?<=[.!?])\s+/).map((v,i)=><p key={i}><Terms value={v} words={l.vocabulary}/></p>):<p>{l.reading}</p>}
      </>
      <ListeningMastery9 level={material?.level??'A2'} lesson={l}/>
      </Tools>
    </div>
    <div hidden={step!==4}>
      <div className="ap-scene"><h3>{p.scene}</h3><p>{material?.scene.context??p.brief}</p><small>{t.reply}</small></div>
      {question(p.turns[0],0)}
      {choices[0]===p.turns[0][1] && question(p.turns[1],1)}
      {completed && <div role="status" className="ap-note"><strong>✓ {t.done}</strong></div>}
      <button className="secondary" onClick={()=>{speechPlayback.stop();choose(old=>({...old,0:'',1:''}));}}>{t.again}</button>
      <h3>{labels.speaking}</h3>
      {l.prompts.map(q=><div className="ap-line" key={q}><strong>{q}</strong>{listen(q)}</div>)}
      <details><summary>{material?t.example:t.model}</summary><p>{l.model}</p>{listen(l.model)}</details>
      <h3>{labels.writing}</h3>{material && <details><summary>{labels.reading}</summary><p style={{whiteSpace:'pre-line'}}>{l.reading}</p></details>}<p>{l.writing}</p>{material && <><p>{l.theory}</p><p>{material.t.check}</p></>}
      <textarea className="didactic-draft" rows={6} aria-label={labels.writing} value={draft}
        onChange={e=>{write(e.target.value);check([])}}/>
      <div className="ap-line"><b>{draft.trim()?draft.trim().split(/\s+/).length:0} {t.words}</b>
        {draft.trim() && listen(draft.trim())}</div>
      <small>{t.note}</small>
      <fieldset><legend>{t.self} · {checked.length}/3</legend>
        {p.criteria.map((criterion,i)=><label key={criterion}><input type="checkbox" checked={checked.includes(i)}
          disabled={!draft.trim()} onChange={e=>check(e.target.checked?[...checked,i]:checked.filter(n=>i!==n))}/>{criterion}</label>)}
      </fieldset>
      <details><summary>{material?t.example:t.compare}</summary><p style={{whiteSpace:'pre-line'}}>{p.letter}</p>{listen(p.letter.replace(/\n/g,' '))}</details>
    </div>
    <div hidden={step!==5}>
      <p className="ap-note">{t.threshold}</p>
      {material && <details><summary>{labels.reading}</summary><p style={{whiteSpace:"pre-line"}}>{l.reading}</p></details>}
      {trip && <details><summary>Dialog anhören und Lesetext öffnen</summary>
        {listen(l.dialogue.map(s=>s.slice(3)).join(' '),t.full)}
        <h3>Noras Ausflug</h3><p>{l.reading}</p>
      </details>}
      <ExerciseEngine hints={trip?tripHints:undefined} review={trip?missed=><TripReview missed={missed}/>:undefined} userId={userId} questions={l.exercises} shuffleChoices course={l.course}
        id={l.id} onComplete={onComplete} labels={labels}/>
    </div>
    {footer}
    <button className="secondary" onClick={onBack}>{labels.back}</button>
  </article>;
}

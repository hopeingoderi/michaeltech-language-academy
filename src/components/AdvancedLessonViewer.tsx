import {DebateGrammar,Meeting,Negotiate,Evidence,debateHints,DebateReview} from './Debate';
import {CareerGrammar,CareerAudio,CareerReview,careerHints} from './Career';
import {TeachingText, ColorKey} from './TeachingText';
import {GuidedOverview,type LevelHelp} from './LessonOverview';
import { useLessonPath, Tools, Terms } from "./LessonPath";
import AdvancedVocabularyMastery from './AdvancedVocabularyMastery';
import { useState } from 'react';
import { useLessonSpeech } from '../audio/useSpeechPlayback';
import type { FoundationLesson } from '../courses/foundation';
import type { AdvancedLesson } from '../courses/advanced/types';
import AdvancedGrammarExcellence from './AdvancedGrammarExcellence';
import AdvancedSentenceBuilder from './AdvancedSentenceBuilder';
import ListeningMastery9 from './ListeningMastery9';
import MemoryEngine from './learning/MemoryEngine';
import Flashcards from './learning/Flashcards';
import ExerciseEngine from './learning/ExerciseEngine';
import './advanced-lesson.css';

const copy = {
  de: {goals:'Lernziele',grammar:'Grammatik und Sprachgebrauch',vocabulary:'Wortschatz im Kontext',dialogue:'Dialog',reading:'Leseverstehen',speaking:'Sprechen',writing:'Schreiben',model:'Mustertext und Selbstkontrolle',draft:'Schreibe deinen Entwurf …',practice:'Sprechen und Schreiben sind Selbstlernaufgaben. Der Entwurf wird nicht gespeichert oder automatisch bewertet.',passInfo:'Die Lektion gilt mit mindestens 80 % der bewerteten Übungen als bestanden.',audioError:'Audio nicht verfügbar',back:'Zurück zu den Kursen',cards:'Karteikarten',flip:'Umdrehen',next:'Weiter',prev:'Zurück',audio:'Anhören',exercises:'Übungen',check:'Prüfen',retry:'Wiederholen',correct:'Richtig',wrong:'Noch nicht richtig',solution:'Lösung',type:'Antwort eingeben',result:'Ergebnis',best:'Bestleistung',pass:'Bestanden',fail:'Bitte wiederholen'},
  en: {goals:'Learning objectives',grammar:'Grammar and language use',vocabulary:'Vocabulary in context',dialogue:'Dialogue',reading:'Reading comprehension',speaking:'Speaking',writing:'Writing',model:'Model response and self-assessment',draft:'Write your draft …',practice:'Speaking and writing are self-study tasks. Your draft is not saved or automatically assessed.',passInfo:'Complete the lesson by scoring at least 80% on the graded exercises.',audioError:'Audio unavailable',back:'Back to courses',cards:'Flashcards',flip:'Flip card',next:'Next',prev:'Previous',audio:'Listen',exercises:'Exercises',check:'Check',retry:'Retry',correct:'Correct',wrong:'Not quite',solution:'Solution',type:'Enter answer',result:'Result',best:'Best score',pass:'Passed',fail:'Please retry'},
  fr: {goals:'Objectifs d’apprentissage',grammar:'Grammaire et usages',vocabulary:'Vocabulaire en contexte',dialogue:'Dialogue',reading:'Compréhension écrite',speaking:'Expression orale',writing:'Expression écrite',model:'Texte modèle et autoévaluation',draft:'Rédige ton brouillon …',practice:'Les activités orales et écrites sont en autoformation. Le brouillon n’est ni enregistré ni évalué automatiquement.',passInfo:'Pour valider la leçon, obtiens au moins 80 % aux exercices notés.',audioError:'Audio indisponible',back:'Retour aux cours',cards:'Cartes mémoire',flip:'Retourner',next:'Suivant',prev:'Précédent',audio:'Écouter',exercises:'Exercices',check:'Vérifier',retry:'Réessayer',correct:'Correct',wrong:'Pas tout à fait',solution:'Solution',type:'Saisir la réponse',result:'Résultat',best:'Meilleur score',pass:'Réussi',fail:'Réessayez'}
};

export default function AdvancedLessonViewer({lesson:l,userId,onBack,onComplete,onPlacement,recommendation}:LevelHelp & {lesson:AdvancedLesson;userId:string;onBack:()=>void;onComplete:()=>void}) {
  const debate=l.id==='advanced-b2-de-01';
  const career=l.id==="advanced-b1-de-02";
  const t=copy[l.course];
  const [draft,setDraft]=useState('');
  const [audioError,setAudioError]=useState(false);
  const [reviewed,setReviewed]=useState<Record<number,boolean>>({});
  // The listening workshop consumes the same lesson text, not A1 fallback exercises.
  const listeningLesson:FoundationLesson={...l,exercises:l.exercises.map(([prompt,correct,distractor]):[string,string,string]=>[prompt,correct,distractor])};
  const {step,menu,footer}=useLessonPath(l.course);
  const speak = useLessonSpeech(l.course, () => setAudioError(true), () => setAudioError(false));
  const dialogueText = l.dialogue.map(s=>s.replace(/^[AB]:\s*/, '')).join(' ');
  return <article className="lesson premium-lesson mt-advanced academy-path" lang={l.course}>
    <button className="secondary" onClick={onBack}>{t.back}</button>
    <header className="ap-banner">
      <div className="ap-kicker">{l.level}{career&&" · Lektion 02"}{debate&&" · Lektion 01"}</div><h1>{l.title}</h1>
    </header>
    {menu}
    {audioError&&<p role="alert">{t.audioError}</p>}
    <div hidden={step!==0}>
      <GuidedOverview lesson={listeningLesson} level={l.level} goals={l.objectives} speak={speak}
        onPlacement={onPlacement} recommendation={recommendation}/>
    </div>
    <div hidden={step!==1}>
    {debate?<DebateGrammar speak={speak}/>:career?<Tools course="de" names={['Erklärung','Fälle','Satzbau']}>
      <CareerGrammar speak={speak}/>
      <AdvancedGrammarExcellence key={"grammar:"+l.id}/>
      <AdvancedSentenceBuilder key={"sentence:"+l.id}/>
    </Tools>:<section className="mt-learning-panel"><h2>{t.grammar}</h2><ColorKey course={l.course}/><ul className="mt-advanced-notes">{l.grammar.map(s=><li key={s}><TeachingText course={l.course} text={s}/></li>)}</ul></section>}
    </div>
    <div hidden={step!==2}>
    <section className="mt-learning-panel"><h2>{t.vocabulary}</h2>
      <Tools course={l.course} kind="advanced">
      <AdvancedVocabularyMastery key={l.id} lesson={l} speak={speak}/>
      <dl className="mt-advanced-words">{l.vocabulary.map(([word,meaning])=><div key={word}><dt>{word} <button className="secondary" aria-label={speak.label?.(word,t.audio)+': '+word} onClick={()=>speak(word)}>{speak.symbol?.(word)}</button></dt><dd>{meaning}</dd></div>)}</dl>
      <Flashcards course={l.course} level={l.level} context={[...l.dialogue,l.reading]} words={l.vocabulary} speak={speak} labels={t}/>
      <MemoryEngine key={userId+':'+l.id} userId={userId} words={l.vocabulary} course={l.course} speak={speak}/>
      </Tools>
    </section>
    </div>
    <div hidden={step!==3}>
    <Tools course={l.course} kind="listen" names={career?['Interview','Übergabe','Lesen','Hörtraining']:undefined}>
    {debate?<Meeting lines={l.dialogue} speak={speak}/>:career?<CareerAudio lines={l.dialogue} speak={speak}/>:
    <section className="mt-learning-panel"><h2>{t.dialogue}</h2><div className="mt-advanced-dialogue">{l.dialogue.map((s,i)=><p key={i}><Terms value={s} words={l.vocabulary}/></p>)}</div><button className="secondary" onClick={()=>speak(dialogueText)}>{speak.label?.(dialogueText,t.audio)}</button></section>}
    {career&&<CareerAudio office lines={l.dialogue} speak={speak}/>}
    <section className="mt-learning-panel"><h2>{t.reading}</h2>{debate&&<Evidence/>}<p className="mt-advanced-reading"><Terms value={l.reading} words={l.vocabulary}/></p><button className="secondary" onClick={()=>speak(l.reading)}>{speak.label?.(l.reading,t.audio)}</button></section>
    <ListeningMastery9 key={"listening:"+l.id} lesson={listeningLesson} level={l.level}/>
    </Tools>
    </div>
    <div hidden={step!==4}>
    <section className="mt-learning-panel"><h2>{t.speaking}</h2><p>{l.speaking}</p>{debate&&<><Negotiate/><Evidence/></>}
    {career&&<details><summary>So kannst du beginnen</summary><p>Als ich im Verkauf gearbeitet habe, …</p><p>Ich habe … vorgeschlagen, weil …</p><p>Obwohl …, haben wir …</p><p>Heute merke ich, dass …</p><p>{l.pronunciation}</p></details>}</section>
    <section className="mt-learning-panel"><h2>{t.writing}</h2><p>{l.writing}</p><textarea className="didactic-draft" rows={7} aria-label={t.writing} placeholder={t.draft} value={draft} onChange={e=>{setDraft(e.target.value);if(career||debate)setReviewed({})}}/>
      {(career||debate)&&<p>{draft.trim()?draft.trim().split(/\s+/).length:0} Wörter · Ziel {debate?"160–200":"80–110"}</p>}
      <p className="mt-advanced-caption">{t.practice}</p>
      <details><summary>{t.model}</summary><p style={{whiteSpace:"pre-line"}}>{l.modelResponse}</p><ul className="mt-advanced-checklist">{l.checklist.map((s,i)=><li key={s}><label><input type="checkbox" checked={!!reviewed[i]} onChange={e=>setReviewed(p=>({...p,[i]:e.target.checked}))}/>{s}</label></li>)}</ul></details>
    </section>
    </div>
    <div hidden={step!==5}>
    <p className="didactic-instruction">{t.passInfo}</p>
    {(career||debate)&&<details><summary>Zum Nachschlagen · {debate?"Sitzung":"Interview"} und Lesetext</summary><button className="secondary" onClick={()=>speak(dialogueText)}>{speak.label?.(dialogueText,t.audio)}</button><p>{l.reading}</p></details>}
    <ExerciseEngine hints={debate?debateHints:career?careerHints:undefined} review={debate?missed=><DebateReview missed={missed}/>:career?missed=><CareerReview missed={missed}/>:undefined} key={"assessment:"+l.id} userId={userId} questions={l.exercises} course={l.course} id={l.id} onComplete={onComplete} labels={t} shuffleChoices/>
    </div>
    {footer}
    <button className="secondary" onClick={onBack}>{t.back}</button>
  </article>;
}

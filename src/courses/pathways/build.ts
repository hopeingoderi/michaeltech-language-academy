import {sceneFor} from './scenes';
import type { Stage,Unit } from './catalog';
import type { A2Lesson } from '../a2';
import type { Practice,Challenge } from '../a2Practice';
import { lessons } from '../../content';
import { names } from './names';

type Pattern=[rule:string,example:string,contrast:string,task:string];
export type Book={
  cases:[question:string,reply:string,first:string,second:string][][];
  views:[passage:string,question:string,answer:string,alternative:string][];
  skills:Record<Stage,Pattern[]>;
};
const instructions={
  de:{
    roles:['Anfang','Mitte','Ende'],focus:'Sprachziel',example:'Beispiel',contrast:'Zum Vergleich',
    guide:'Lies die Frage. Höre auf die betonten Wörter. Sprich die Antwort nach.',
    compare:'Welche Aussage passt zum Text?',first:'Welche Frage hörst du zuerst?',
    check:'Belege deine Antwort mit zwei Angaben aus dem Gespräch.',
    work:['Schreibe eine kurze Nachricht mit drei Sätzen.','Erkläre in einem Brief, was du tun würdest und warum.','Verfasse einen Kommentar zum Lesetext. Wäge zwei Lösungen ab.','Verfasse eine Stellungnahme. Trenne belegte Aussagen von Annahmen und nenne eine Grenze deiner Empfehlung.','Schreibe eine neutrale Meldung und einen pointierten Leitartikel zum selben Text. Erkläre, wie zwei Formulierungen die Wirkung verändern.']
  },
  en:{
    roles:['Opening','Middle','Ending'],focus:'Language goal',example:'Example',contrast:'Compare',
    guide:'Read the question. Listen for stressed words. Repeat the answer aloud.',
    compare:'Which statement fits the passage?',first:'Which question comes first?',
    check:'Support your answer with two details from the conversation.',
    work:['Write a short message in three sentences.','Write a letter explaining what you would do and why.','Write a response to the passage. Weigh two possible solutions.','Draft a briefing. Separate evidence from assumptions and identify a limit to your recommendation.','Write a neutral report and a pointed editorial on the same passage. Explain how two wording choices change the effect.']
  },
  fr:{
    roles:['Début','Milieu','Fin'],focus:'Objectif',example:'Exemple',contrast:'À comparer',
    guide:'Lis la question. Écoute les mots accentués. Répète la réponse à voix haute.',
    compare:'Quelle affirmation correspond au texte ?',first:'Quelle question entends-tu en premier ?',
    check:'Appuie ta réponse sur deux détails du dialogue.',
    work:['Écris un court message de trois phrases.','Écris une lettre pour expliquer ce que tu ferais et pourquoi.','Réagis au texte. Compare deux solutions possibles.','Rédige une note. Distingue les faits des hypothèses et précise une limite de ta recommandation.','Rédige une dépêche neutre et un éditorial incisif sur le même texte. Explique comment deux choix de mots en modifient la portée.']
  }
};
const plain=(s:string)=>s.replace(/[\[\]]/g,'');
const parts=(s:string)=>s.split(/\[([^\]]+)\]/);
function chunks(line:string){
  const words=line.replace(/\.$/,'').split(' ');
  const n=Math.max(1,Math.floor(words.length/3));
  return [words.slice(0,n),words.slice(n,2*n),words.slice(2*n)].map(w=>w.join(' '));
}
export function build(unit:Unit,book:Book){
  const {id,course,level,topic,skill,selection,title,number}=unit;
  const stage=['A2','B1','B2','C1','C2'].indexOf(level);
  const t=instructions[course], legacy=lessons.find(l=>l.id===id);
  const rows=selection.map(index=>book.cases[topic][index]);
  const answers=rows.map(r=>plain(r[1]));
  const scene=sceneFor(unit);
  const applied=plain(scene.sample);
  const dialogue=['A: '+scene.question,'B: '+scene.reply,...rows.flatMap(([q],i)=>['A: '+q,'B: '+answers[i]])];
  const vocabulary:A2Lesson['vocabulary']=rows.flatMap(([,s,a,b])=>{
    const [,one,,two]=parts(s);
    return [[one,a],[two,b]] as [string,string][];
  });
  const [opinion,q,right,wrong]=book.views[topic];
  const patterns=book.skills[level];
  const [rule,example,contrast,task]=patterns[skill];
  const related=Array.from({length:stage>=2?3:1},(_,i)=>(skill+i)%patterns.length);
  const guides=related.map(index=>{
    const [why,sample,other,action]=patterns[index];
    return {name:names[course].skills[level][index],why,sample,other,action};
  });
  const peer=(topic+1+skill)%book.views.length;
  const extension=stage>=3?{title:names[course].themes[peer],text:book.views[peer][0]}:undefined;
  const reading=[answers.join(' '),stage>=2?opinion:'',extension?.text].filter(Boolean).join('\n\n');
  const turns:Challenge[]=rows.map(([prompt],i)=>[prompt,answers[i],answers[(i+1)%4],vocabulary[2*i+1].join(' · ')]);
  const meaning:Challenge=stage>=2?[q,right,wrong,opinion]:[t.first,scene.question,rows[2][0],scene.reply];
  const writing=t.work[stage]+(extension?' '+{
    de:'Vergleiche die Belege in beiden Texten. Wo endet die Parallele?',
    en:'Compare the evidence in both texts. Where does the analogy break down?',
    fr:'Compare les preuves dans les deux textes. Où s’arrête le parallèle ?'
  }[course]:'');
  const exercises:A2Lesson['exercises']=[];
  for(const [i,[word,gloss]] of vocabulary.entries()){
    if(stage<2 || i%2===0) exercises.push([word+' → ?',gloss,vocabulary[(i+2)%8][1]]);
  }
  for(const [prompt,yes,no] of turns) exercises.push([prompt,yes,no]);
  rows.forEach(([,s],i)=>{
    const [start,one,mid,two,end]=parts(s);
    exercises.push([start+one+mid+'___'+end+' ('+vocabulary[i*2+1][1]+')',two,'']);
  });
  for(const {name,sample,other} of guides){
    exercises.push([t.focus+' · '+name,plain(sample),other]);
    const application=sample===example?scene.sample:sample;
    const focus=parts(application)[1];
    const hint=focus.replace(/[\p{L}\p{N}]+/gu,word=>word[0]+'·'.repeat(word.length-1));
    exercises.push([name+' · '+application.replace(/\[[^\]]+\]/,'___')+' ('+hint+')',focus,'']);
  }
  exercises.push(meaning.slice(0,3) as [string,string,string]);
  exercises.push(legacy?[legacy.question,legacy.options[legacy.correct],legacy.options[(legacy.correct+1)%3]]:
    [plain(example)+' → ?',rule,patterns[(skill+1)%patterns.length][0]]);
  if(extension) exercises[0]=[book.views[peer][1],book.views[peer][2],book.views[peer][3]];
  const check:Challenge=[t.focus+' · '+guides[0].name,plain(example),contrast,rule];
  const model=scene.reply;
  const lesson:A2Lesson={id,course,title,number,theory:task,goals:[stage>=2?q:rows[2][0],writing],
    grammar:[rule],dialogue,vocabulary,reading,writing,speaking:task,pronunciation:t.guide,
    prompts:[scene.question,task,stage>=2?q:rows[2][0]],model,rows:[applied,...answers].map(chunks),check,exercises};
  const practice:Practice={scene:unit.theme,brief:rows[0][0],turns,roles:t.roles,examples:lesson.rows,
    checks:[turns[2],meaning],criteria:[task,t.check,writing],letter:[scene.reply,applied,stage>=2?right:answers[0]].join('\n')};
  return {lesson,practice,scene,guides,legacy,level,t,extension,passage:stage>=2?opinion:undefined};
}
export type Material=ReturnType<typeof build>;

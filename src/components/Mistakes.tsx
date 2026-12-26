import type {Course} from '../courses/catalog';
import {TeachingText} from './TeachingText';
const tips={
 de:[
 ['Du bin hier.','Du bist hier.','Wechsle zuerst die Person, dann das Verb. Ich bin, du bist, wir sind.'],
 ['Ich habe nach Bern gefahren.','Ich bin nach Bern gefahren.','Bei dieser Fahrt wechselst du den Ort. Vergleiche damit «Ich habe das Auto gefahren».'],
 ['Wenn ich Zeit habe, ich komme.','Wenn ich Zeit habe, komme ich.','Zähle den ganzen wenn-Satz als erste Position. Danach folgt das Verb.'],
 ['Obwohl es regnet, wir gehen raus.','Obwohl es regnet, gehen wir raus.','Markiere zuerst beide Verben. Das erste beendet den Nebensatz, das zweite beginnt den Hauptsatz.'],
 ['Die Sprecherin sagte, die Lage seie ruhig.','Die Sprecherin sagte, die Lage sei ruhig.','Merke dir die kurze Form sei für die dritte Person Singular im Konjunktiv I.'],
 ['Nicht alle stimmen zu. Also stimmt niemand zu.','Nicht alle stimmen zu. Die genaue Zahl bleibt offen.','Prüfe die Reichweite von nicht mit einem Gegenbeispiel. Auch bei neun Ja-Stimmen von zehn stimmt die erste Aussage.']
 ],
 en:[
 ['She are here.','She is here.','Try the same sentence with they. The verb changes to are.'],
 ['Did you took the train?','Did you take the train?','Did already marks the past. Use the base verb after it.'],
 ['I live here since May.','I have lived here since May.','If you still live here, connect the past to now with the present perfect.'],
 ['If I would have known, I would have called.','If I had known, I would have called.','For this unreal past condition, use had and the participle in the if-clause.'],
 ['Rarely we see such delays.','Rarely do we see such delays.','When rarely opens the sentence, place an auxiliary before the subject.'],
 ['Not everyone agreed. So nobody agreed.','Not everyone agreed. The number in favour is unknown.','Test the inference with nine votes in favour out of ten. The first statement still holds.']
 ],
 fr:[
 ['Tu suis ici.','Tu es ici.','Pour indiquer où tu te trouves, utilise être. Dis je suis, puis tu es.'],
 ['Elles sont arrivé hier.','Elles sont arrivées hier.','Avec arriver et être, accorde le participe avec le sujet. Ajoute es au féminin pluriel.'],
 ['Si je pourrais, je viendrais.','Si je pouvais, je viendrais.','Pour cette hypothèse, place l’imparfait après si et le conditionnel dans la proposition principale.'],
 ['Bien qu’il est tard, je reste.','Bien qu’il soit tard, je reste.','Bien que demande le subjonctif. Avec il, être devient soit.'],
 ['Elles se sont parlées.','Elles se sont parlé.','On parle à quelqu’un. Le pronom est indirect et le participe reste invariable.'],
 ['Il ne vient pas forcément. Donc il ne vient pas.','Il ne vient pas forcément. Sa venue reste possible.','Distingue l’absence de certitude et la certitude d’une absence.']
 ]
};
export function Mistake({course,level}:{course:Course;level:string}){
 const i=['A1','A2','B1','B2','C1','C2'].indexOf(level);
 const [wrong,right,tip]=tips[course][i];
 const [title,no,yes,hint]={de:['Typischer Fehler','Fehler','Korrektur','Merktipp'],en:['Common mistake','Mistake','Correction','Tip'],fr:['Erreur fréquente','Erreur','Correction','Astuce']}[course];
 return <details className="level-tip"><summary>{title} · {level}</summary>
  <p><b>✗ {no}</b> · {wrong}</p><p><b>✓ {yes}</b> · <TeachingText course={course} text={right} example/></p>
  <p><b>{hint}</b> · <TeachingText course={course} text={tip}/></p>
 </details>;
}

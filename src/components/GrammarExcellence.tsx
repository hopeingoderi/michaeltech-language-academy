import { useState } from 'react';
import type { FoundationLesson } from '../courses/foundation';
import './grammar-excellence.css';
const health = {
 de: { title:'haben im Präsens', definition:'Mit haben beschreibst du Besitz, Bedürfnisse und Beschwerden.', headers:['Pronomen','Verb','Beispiel'], rows:[['ich','habe','Ich habe Zeit.'],['du','hast','Du hast Hunger.'],['er/sie/es','hat','Sie hat Fieber.'],['wir','haben','Wir haben Ferien.'],['ihr','habt','Ihr habt Glück.'],['sie/Sie','haben','Sie haben einen Termin.']], parts:['Ich','habe','Hunger.'], roles:['Subjekt','Verb','Ergänzung'], rule:'Im Aussagesatz steht das konjugierte Verb an zweiter Position (nach dem ersten Satzglied).', wrong:'Ich bin Hunger.', right:'Ich habe Hunger.', question:'Meine Tochter ___ Fieber.', options:['habe','hast','hat','haben'], answer:'hat', explanation:'Meine Tochter entspricht sie im Singular. Deshalb steht hat.', labels:['Definition','Konjugation','Satzbau verstehen','Typische Fehler vermeiden','Teste dein Wissen','Antwort überprüfen','Richtig!','Noch nicht richtig.','Wiederholen'] },
 en: { title:'Have in the present simple', definition:'Use have for possession, needs and certain symptoms.', headers:['Pronoun','Verb','Example'], rows:[['I','have','I have a headache.'],['you','have','You have a cough.'],['he/she/it','has','She has a fever.'],['we','have','We have an appointment.'],['you','have','You have a cold.'],['they','have','They have a problem.']], parts:['She','has','a fever.'], roles:['Subject','Verb','Object'], rule:'In a simple affirmative sentence, the subject normally comes before the verb.', wrong:'She have a fever.', right:'She has a fever.', question:'My daughter ___ a fever.', options:['have','has','am','are'], answer:'has', explanation:'My daughter is third-person singular, so use has.', labels:['Definition','Conjugation','Sentence structure','Common mistake','Grammar practice','Check','Correct!','Not quite.','Retry'] },
 fr: { title:'Avoir au présent', definition:'Le verbe avoir exprime la possession et certains états physiques.', headers:['Pronom','Verbe','Exemple'], rows:[['je','ai','J’ai de la fièvre.'],['tu','as','Tu as faim.'],['il/elle/on','a','Elle a mal.'],['nous','avons','Nous avons rendez-vous.'],['vous','avez','Vous avez soif.'],['ils/elles','ont','Ils ont froid.']], parts:['Elle','a','de la fièvre.'], roles:['Sujet','Verbe','Complément'], rule:'Dans une phrase affirmative simple, le sujet précède généralement le verbe. Je devient j’ devant ai.', wrong:'Je suis faim.', right:'J’ai faim.', question:'Ma fille ___ de la fièvre.', options:['ai','as','a','avons'], answer:'a', explanation:'Ma fille correspond à elle, à la troisième personne du singulier : a.', labels:['Définition','Conjugaison','Structure de la phrase','Erreur fréquente','Exercice de grammaire','Vérifier','Correct !','Pas tout à fait.','Réessayer'] }
};

const work = {
  "de": [
    {
      "title": "Berufe mit sein",
      "definition": "Mit sein und einer Berufsbezeichnung sagst du, welchen Beruf jemand hat. Bei einer einfachen Berufsbezeichnung steht normalerweise kein Artikel.",
      "headers": [
        "Pronomen",
        "Verb",
        "Beispiel"
      ],
      "rows": [
        [
          "ich",
          "bin",
          "Ich bin Koch."
        ],
        [
          "du",
          "bist",
          "Du bist Ärztin."
        ],
        [
          "er/sie/es",
          "ist",
          "Sie ist Lehrerin."
        ],
        [
          "wir",
          "sind",
          "Wir sind Mechaniker."
        ],
        [
          "ihr",
          "seid",
          "Ihr seid Verkäufer."
        ],
        [
          "sie/Sie",
          "sind",
          "Sie sind Ingenieurin."
        ]
      ],
      "parts": [
        "Sie",
        "ist",
        "Lehrerin."
      ],
      "roles": [
        "Subjekt",
        "Verb",
        "Ergänzung"
      ],
      "rule": "Mit einer näheren Beschreibung ist ein Artikel möglich: Sie ist eine erfahrene Lehrerin.",
      "wrong": "Sie sein Lehrerin.",
      "right": "Sie ist Lehrerin.",
      "question": "Mein Bruder ___ Koch.",
      "options": [
        "bin",
        "bist",
        "ist",
        "sind"
      ],
      "answer": "ist",
      "explanation": "Mein Bruder entspricht er. Deshalb brauchst du ist."
    },
    {
      "title": "Arbeitsort mit in",
      "definition": "Mit in beschreibst du, wo jemand arbeitet. Bei einer Ortsangabe mit wo? steht nach in der Dativ.",
      "headers": [
        "Artikel",
        "Ortsangabe",
        "Beispiel"
      ],
      "rows": [
        [
          "das Büro",
          "im Büro",
          "Ich arbeite im Büro."
        ],
        [
          "die Schule",
          "in der Schule",
          "Sie arbeitet in der Schule."
        ],
        [
          "ein Spital",
          "in einem Spital",
          "Er arbeitet in einem Spital."
        ]
      ],
      "parts": [
        "Ich",
        "arbeite",
        "im Büro."
      ],
      "roles": [
        "Subjekt",
        "Verb",
        "Ortsangabe"
      ],
      "rule": "Im ist die Kurzform von in dem. Bei er/sie/es lautet arbeiten: arbeitet.",
      "wrong": "Ich arbeite in das Büro.",
      "right": "Ich arbeite im Büro.",
      "question": "Sie arbeitet ___ Schule.",
      "options": [
        "in die",
        "in der",
        "im",
        "in den"
      ],
      "answer": "in der",
      "explanation": "Wo arbeitet sie? Schule ist feminin; im Dativ steht der."
    }
  ],
  "en": [
    {
      "title": "Professions with a and an",
      "definition": "Use a or an before a singular countable profession after be. Choose the article by the next sound, not the written letter.",
      "headers": [
        "Article",
        "Example noun",
        "Full sentence"
      ],
      "rows": [
        [
          "a",
          "teacher",
          "She is a teacher."
        ],
        [
          "an",
          "engineer",
          "He is an engineer."
        ],
        [
          "a",
          "university lecturer",
          "I am a university lecturer."
        ],
        [
          "No article",
          "doctors",
          "They are doctors."
        ]
      ],
      "parts": [
        "She",
        "is",
        "a nurse."
      ],
      "roles": [
        "Subject",
        "Verb",
        "Complement"
      ],
      "rule": "Use a before a consonant sound and an before a vowel sound. University begins with a /j/ sound.",
      "wrong": "She is nurse.",
      "right": "She is a nurse.",
      "question": "He is ___ engineer.",
      "options": [
        "a",
        "an",
        "no article"
      ],
      "answer": "an",
      "explanation": "Engineer begins with a vowel sound, so use an."
    },
    {
      "title": "Work in the present simple",
      "definition": "Use the present simple to describe your regular job and workplace. In an office is a place phrase, not a complete sentence.",
      "headers": [
        "Subject",
        "Verb",
        "Example"
      ],
      "rows": [
        [
          "I/you/we/they",
          "work",
          "I work in an office."
        ],
        [
          "he/she/it",
          "works",
          "She works in a school."
        ],
        [
          "you",
          "do + work",
          "Where do you work?"
        ],
        [
          "she",
          "does + work",
          "Where does she work?"
        ]
      ],
      "parts": [
        "She",
        "works",
        "in an office."
      ],
      "roles": [
        "Subject",
        "Verb",
        "Place"
      ],
      "rule": "Add -s to work with he, she or it in affirmative sentences. After does, use work without -s.",
      "wrong": "She work in an office.",
      "right": "She works in an office.",
      "question": "Where does he ___?",
      "options": [
        "works",
        "work",
        "working"
      ],
      "answer": "work",
      "explanation": "Does already marks the third person, so use the base form work."
    }
  ],
  "fr": [
    {
      "title": "Les métiers avec être",
      "definition": "Pour indiquer simplement la profession après être, on emploie généralement le nom de métier sans article.",
      "headers": [
        "Pronom",
        "Verbe",
        "Exemple"
      ],
      "rows": [
        [
          "je",
          "suis",
          "Je suis cuisinier."
        ],
        [
          "tu",
          "es",
          "Tu es médecin."
        ],
        [
          "il/elle/on",
          "est",
          "Elle est infirmière."
        ],
        [
          "nous",
          "sommes",
          "Nous sommes enseignants."
        ],
        [
          "vous",
          "êtes",
          "Vous êtes ingénieure."
        ],
        [
          "ils/elles",
          "sont",
          "Ils sont mécaniciens."
        ]
      ],
      "parts": [
        "Elle",
        "est",
        "infirmière."
      ],
      "roles": [
        "Sujet",
        "Verbe",
        "Attribut du sujet"
      ],
      "rule": "Avec une description, un article est possible : Elle est une excellente infirmière. Avec c’est, on dit : C’est une infirmière.",
      "wrong": "Elle être infirmière.",
      "right": "Elle est infirmière.",
      "question": "Mon frère ___ cuisinier.",
      "options": [
        "suis",
        "es",
        "est",
        "sont"
      ],
      "answer": "est",
      "explanation": "Mon frère correspond à il : on utilise est."
    },
    {
      "title": "Travailler et indiquer le lieu",
      "definition": "Le verbe travailler permet de parler de son activité. Dans indique notamment le lieu où l’on travaille.",
      "headers": [
        "Pronom",
        "Verbe",
        "Exemple"
      ],
      "rows": [
        [
          "je",
          "travaille",
          "Je travaille dans un bureau."
        ],
        [
          "tu",
          "travailles",
          "Tu travailles dans une école."
        ],
        [
          "il/elle/on",
          "travaille",
          "Elle travaille dans un hôpital."
        ],
        [
          "nous",
          "travaillons",
          "Nous travaillons ici."
        ],
        [
          "vous",
          "travaillez",
          "Vous travaillez à Berne."
        ],
        [
          "ils/elles",
          "travaillent",
          "Ils travaillent ensemble."
        ]
      ],
      "parts": [
        "Je",
        "travaille",
        "dans un bureau."
      ],
      "roles": [
        "Sujet",
        "Verbe",
        "Complément de lieu"
      ],
      "rule": "Pour poser une question, on peut dire : Où travaillez-vous ? Dans un bureau est un groupe de mots, pas une phrase complète.",
      "wrong": "Nous travaille ici.",
      "right": "Nous travaillons ici.",
      "question": "Nous ___ dans une école.",
      "options": [
        "travaille",
        "travailles",
        "travaillons",
        "travaillez"
      ],
      "answer": "travaillons",
      "explanation": "Avec nous, le verbe travailler se termine par -ons."
    }
  ]
};
const introductions = {
  "de": {
    "title": "Heissen im Präsens",
    "definition": "Mit heissen nennst du deinen Namen oder den Namen einer anderen Person.",
    "headers": [
      "Pronomen",
      "Verb",
      "Beispiel"
    ],
    "rows": [
      [
        "ich",
        "heisse",
        "Ich heisse Lea."
      ],
      [
        "du",
        "heisst",
        "Du heisst Paul."
      ],
      [
        "er/sie/es",
        "heisst",
        "Sie heisst Anna."
      ],
      [
        "wir",
        "heissen",
        "Wir heissen Müller."
      ],
      [
        "ihr",
        "heisst",
        "Ihr heisst Meier."
      ],
      [
        "sie/Sie",
        "heissen",
        "Wie heissen Sie?"
      ]
    ],
    "parts": [
      "Ich",
      "heisse",
      "Lea."
    ],
    "roles": [
      "Subjekt",
      "Verb",
      "Namensergänzung"
    ],
    "rule": "Im Aussagesatz steht das konjugierte Verb an zweiter Position. In der W-Frage steht das Fragewort zuerst: Wie heisst du? Sie ist die höfliche Anrede.",
    "wrong": "Ich heisst Lea.",
    "right": "Ich heisse Lea.",
    "question": "Wie ___ du?",
    "options": [
      "heisse",
      "heisst",
      "heissen",
      "heiss"
    ],
    "answer": "heisst",
    "explanation": "Bei du lautet die Verbform heisst. Bei ich lautet sie heisse."
  },
  "en": {
    "title": "To be called – present simple",
    "definition": "Use be called to say what someone is called. My name is … is another natural way to introduce yourself.",
    "headers": [
      "Pronoun",
      "Verb phrase",
      "Example"
    ],
    "rows": [
      [
        "I",
        "am called",
        "I am called Lea."
      ],
      [
        "you",
        "are called",
        "You are called Paul."
      ],
      [
        "he/she/it",
        "is called",
        "She is called Anna."
      ],
      [
        "we",
        "are called",
        "We are called the Tigers."
      ],
      [
        "you",
        "are called",
        "You are called the Lions."
      ],
      [
        "they",
        "are called",
        "They are called the Stars."
      ]
    ],
    "parts": [
      "I",
      "am called",
      "Lea."
    ],
    "roles": [
      "Subject",
      "Verb phrase",
      "Name"
    ],
    "rule": "Change be to am, is or are according to the subject. Called stays the same. To ask a name, say: What is your name?",
    "wrong": "I is called Lea.",
    "right": "I am called Lea.",
    "question": "She ___ called Anna.",
    "options": [
      "am",
      "is",
      "are",
      "be"
    ],
    "answer": "is",
    "explanation": "Use is with he, she or it. Use am with I."
  },
  "fr": {
    "title": "S’appeler au présent",
    "definition": "Le verbe pronominal s’appeler sert à donner son nom ou à demander le nom de quelqu’un.",
    "headers": [
      "Pronom",
      "Forme verbale",
      "Exemple"
    ],
    "rows": [
      [
        "je",
        "m’appelle",
        "Je m’appelle Léa."
      ],
      [
        "tu",
        "t’appelles",
        "Tu t’appelles Paul."
      ],
      [
        "il/elle/on",
        "s’appelle",
        "Elle s’appelle Anna."
      ],
      [
        "nous",
        "nous appelons",
        "Nous nous appelons Martin."
      ],
      [
        "vous",
        "vous appelez",
        "Vous vous appelez Dupont."
      ],
      [
        "ils/elles",
        "s’appellent",
        "Ils s’appellent Martin."
      ]
    ],
    "parts": [
      "Je",
      "m’appelle",
      "Léa."
    ],
    "roles": [
      "Sujet",
      "Verbe pronominal",
      "Nom"
    ],
    "rule": "Le pronom réfléchi change avec le sujet. Devant une voyelle, me, te et se deviennent m’, t’ et s’. On écrit deux l dans appelle, mais un seul dans appelons et appelez.",
    "wrong": "Je s’appelle Léa.",
    "right": "Je m’appelle Léa.",
    "question": "Tu ___ Paul.",
    "options": [
      "m’appelle",
      "t’appelles",
      "s’appelle",
      "vous appelez"
    ],
    "answer": "t’appelles",
    "explanation": "Avec tu, on utilise le pronom réfléchi te, qui devient t’ devant appelle, et la terminaison -es."
  }
};

type Topic = typeof health.de;
const topics: Record<string, Topic[]> = {};
for (const lang of ["de", "en", "fr"] as const) {
 topics[`a1-${lang}-02`] = [{...introductions[lang], labels: health[lang].labels}];
 topics[`a1-${lang}-18`] = [health[lang]];
 topics[`a1-${lang}-23`] = work[lang].map(t => ({...t, labels: health[lang].labels}));
}
export default function GrammarExcellence({lesson}:{lesson:FoundationLesson}) {
 return <>{(topics[lesson.id] ?? []).map((d,i)=><GrammarTopic key={`${lesson.id}-${i}`} d={d} id={`${lesson.id}-${i}`} />)}</>;
}
function GrammarTopic({d,id}:{d:Topic;id:string}) {
 const [answer,setAnswer]=useState(''); const [checked,setChecked]=useState(false);
 const l=d.labels;
 return <section className="gx" aria-label={d.title}>
 <h3>{d.title}</h3><h4>{l[0]}</h4><p>{d.definition}</p>
 <h4>{l[1]}</h4><div className="gx-scroll"><table><thead><tr>{d.headers.map(h=><th scope="col" key={h}>{h}</th>)}</tr></thead><tbody>{d.rows.map(r=><tr key={r[0]+r[2]}>{r.map((c,i)=><td key={i}>{c}</td>)}</tr>)}</tbody></table></div>
 <h4>{l[2]}</h4><div className="gx-parts">{d.parts.map((p,i)=><div key={i}><small>{d.roles[i]}</small><strong>{p}</strong></div>)}</div><p>{d.rule}</p>
 <h4>{l[3]}</h4><p className="gx-wrong">✗ {d.wrong}</p><p className="gx-right">✓ {d.right}</p>
 <h4>{l[4]}</h4><fieldset><legend>{d.question}</legend>{d.options.map(o=><label key={o}><input type="radio" name={`grammar-${id}`} checked={answer===o} onChange={()=>{setAnswer(o);setChecked(false);}}/> {o}</label>)}</fieldset>
 <button type="button" className="primary gx-check" disabled={!answer} onClick={()=>setChecked(true)}>{l[5]}</button>{checked&&<div role="status" className={answer===d.answer?"gx-feedback gx-right":"gx-feedback gx-wrong"}><p>{answer===d.answer?l[6]:l[7]} {d.explanation}</p><button type="button" className="secondary" onClick={()=>{setAnswer('');setChecked(false);}}>{l[8]}</button></div>}
 </section>;
}

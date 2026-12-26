import {TeachingText, ColorKey} from './TeachingText';
import './learning/choice-group.css';
import GrammarMastery5 from './GrammarMastery5';
import { details42, roles42 } from './mastery42';
import { mastery41 } from './mastery41';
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
const newTopics: Record<string, Omit<Topic, "labels">[]> = {
  "a1-de-03": [
    {
      "title": "Kommen und wohnen",
      "definition": "Mit kommen aus nennst du deine Herkunft; mit wohnen in deinen Wohnort.",
      "headers": [
        "Pronomen",
        "kommen",
        "wohnen"
      ],
      "rows": [
        [
          "ich",
          "komme",
          "wohne"
        ],
        [
          "du",
          "kommst",
          "wohnst"
        ],
        [
          "er/sie/es",
          "kommt",
          "wohnt"
        ],
        [
          "wir",
          "kommen",
          "wohnen"
        ],
        [
          "ihr",
          "kommt",
          "wohnt"
        ],
        [
          "sie/Sie",
          "kommen",
          "wohnen"
        ]
      ],
      "parts": [
        "Ich",
        "wohne",
        "in Bern."
      ],
      "roles": [
        "Subjekt",
        "Verb",
        "Ort"
      ],
      "rule": "Bei Städten steht normalerweise kein Artikel: aus Bern, in Bern.",
      "wrong": "Ich wohnen in Bern.",
      "right": "Ich wohne in Bern.",
      "question": "Wo ___ du?",
      "options": [
        "wohne",
        "wohnst",
        "wohnt"
      ],
      "answer": "wohnst",
      "explanation": "Bei du endet wohnen auf -st."
    }
  ],
  "a1-en-03": [
    {
      "title": "Origin and residence",
      "definition": "Use be from for origin and live in for residence.",
      "headers": [
        "Subject",
        "be from",
        "live in"
      ],
      "rows": [
        [
          "I",
          "am from",
          "live in"
        ],
        [
          "you",
          "are from",
          "live in"
        ],
        [
          "he/she/it",
          "is from",
          "lives in"
        ],
        [
          "we",
          "are from",
          "live in"
        ],
        [
          "you",
          "are from",
          "live in"
        ],
        [
          "they",
          "are from",
          "live in"
        ]
      ],
      "parts": [
        "She",
        "lives",
        "in Bern."
      ],
      "roles": [
        "Subject",
        "Verb",
        "Place"
      ],
      "rule": "After does, use the base form live: Where does she live?",
      "wrong": "She live in Bern.",
      "right": "She lives in Bern.",
      "question": "Where does she ___?",
      "options": [
        "live",
        "lives",
        "living"
      ],
      "answer": "live",
      "explanation": "Does already marks third-person singular."
    }
  ],
  "a1-fr-03": [
    {
      "title": "Habiter et venir",
      "definition": "Habiter indique le lieu de résidence ; venir de indique l’origine.",
      "headers": [
        "Pronom",
        "habiter",
        "venir"
      ],
      "rows": [
        [
          "je",
          "habite",
          "viens"
        ],
        [
          "tu",
          "habites",
          "viens"
        ],
        [
          "il/elle/on",
          "habite",
          "vient"
        ],
        [
          "nous",
          "habitons",
          "venons"
        ],
        [
          "vous",
          "habitez",
          "venez"
        ],
        [
          "ils/elles",
          "habitent",
          "viennent"
        ]
      ],
      "parts": [
        "J’",
        "habite",
        "à Berne."
      ],
      "roles": [
        "Sujet",
        "Verbe",
        "Lieu"
      ],
      "rule": "Je devient j’ devant habite. Devant une ville, on utilise à pour le lieu et de pour l’origine.",
      "wrong": "Je habite à Berne.",
      "right": "J’habite à Berne.",
      "question": "Nous ___ à Berne.",
      "options": [
        "habite",
        "habitons",
        "habitez"
      ],
      "answer": "habitons",
      "explanation": "Avec nous, habiter se termine par -ons."
    }
  ],
  "a1-de-05": [
    {
      "title": "Alter mit sein",
      "definition": "Im Deutschen nennt man das Alter mit sein und Jahre alt.",
      "headers": [
        "Pronomen",
        "Verb",
        "Beispiel"
      ],
      "rows": [
        [
          "ich",
          "bin",
          "Ich bin 20 Jahre alt."
        ],
        [
          "du",
          "bist",
          "Du bist 18 Jahre alt."
        ],
        [
          "er/sie/es",
          "ist",
          "Er ist 30 Jahre alt."
        ],
        [
          "wir",
          "sind",
          "Wir sind 25 Jahre alt."
        ],
        [
          "ihr",
          "seid",
          "Ihr seid 19 Jahre alt."
        ],
        [
          "sie/Sie",
          "sind",
          "Sie sind 40 Jahre alt."
        ]
      ],
      "parts": [
        "Ich",
        "bin",
        "20 Jahre alt."
      ],
      "roles": [
        "Subjekt",
        "Verb",
        "Ergänzung"
      ],
      "rule": "Die Frage lautet: Wie alt bist du?",
      "wrong": "Ich habe 20 Jahre.",
      "right": "Ich bin 20 Jahre alt.",
      "question": "Wie alt ___ du?",
      "options": [
        "bin",
        "bist",
        "ist"
      ],
      "answer": "bist",
      "explanation": "Bei du steht bist."
    }
  ],
  "a1-en-05": [
    {
      "title": "Age with be",
      "definition": "Use be followed by a number to say how old someone is.",
      "headers": [
        "Pronoun",
        "Verb",
        "Example"
      ],
      "rows": [
        [
          "I",
          "am",
          "I am 20."
        ],
        [
          "you",
          "are",
          "You are 18."
        ],
        [
          "he/she/it",
          "is",
          "She is 30."
        ],
        [
          "we",
          "are",
          "We are 25."
        ],
        [
          "you",
          "are",
          "You are 19."
        ],
        [
          "they",
          "are",
          "They are 40."
        ]
      ],
      "parts": [
        "I",
        "am",
        "20 years old."
      ],
      "roles": [
        "Subject",
        "Verb",
        "Complement"
      ],
      "rule": "You can omit years old when the context is clear.",
      "wrong": "I have 20 years.",
      "right": "I am 20 years old.",
      "question": "How old ___ you?",
      "options": [
        "am",
        "is",
        "are"
      ],
      "answer": "are",
      "explanation": "Use are with you."
    }
  ],
  "a1-fr-05": [
    {
      "title": "L’âge avec avoir",
      "definition": "En français, on utilise avoir pour indiquer son âge.",
      "headers": [
        "Pronom",
        "Verbe",
        "Exemple"
      ],
      "rows": [
        [
          "je",
          "ai",
          "J’ai 20 ans."
        ],
        [
          "tu",
          "as",
          "Tu as 18 ans."
        ],
        [
          "il/elle/on",
          "a",
          "Elle a 30 ans."
        ],
        [
          "nous",
          "avons",
          "Nous avons 25 ans."
        ],
        [
          "vous",
          "avez",
          "Vous avez 19 ans."
        ],
        [
          "ils/elles",
          "ont",
          "Ils ont 40 ans."
        ]
      ],
      "parts": [
        "J’",
        "ai",
        "20 ans."
      ],
      "roles": [
        "Sujet",
        "Verbe",
        "Complément"
      ],
      "rule": "On demande : Quel âge as-tu ?",
      "wrong": "Je suis 20 ans.",
      "right": "J’ai 20 ans.",
      "question": "Tu ___ 18 ans.",
      "options": [
        "ai",
        "as",
        "a"
      ],
      "answer": "as",
      "explanation": "Avec tu, on utilise as."
    }
  ],
  "a1-de-06": [
    {
      "title": "Possessivartikel mein und meine",
      "definition": "Possessivartikel zeigen Zugehörigkeit.",
      "headers": [
        "Genus",
        "Form",
        "Beispiel"
      ],
      "rows": [
        [
          "maskulin",
          "mein",
          "mein Vater"
        ],
        [
          "feminin",
          "meine",
          "meine Mutter"
        ],
        [
          "neutral",
          "mein",
          "mein Kind"
        ],
        [
          "Plural",
          "meine",
          "meine Eltern"
        ]
      ],
      "parts": [
        "Das",
        "ist",
        "meine Schwester."
      ],
      "roles": [
        "Subjekt",
        "Verb",
        "Ergänzung"
      ],
      "rule": "Diese Formen gelten im Nominativ.",
      "wrong": "Das ist mein Mutter.",
      "right": "Das ist meine Mutter.",
      "question": "Das ist ___ Bruder.",
      "options": [
        "mein",
        "meine",
        "meinen"
      ],
      "answer": "mein",
      "explanation": "Bruder ist maskulin; hier steht der Nominativ."
    }
  ],
  "a1-en-06": [
    {
      "title": "Possessive determiners",
      "definition": "Use possessive determiners before nouns to show relationships or possession.",
      "headers": [
        "Subject",
        "Determiner",
        "Example"
      ],
      "rows": [
        [
          "I",
          "my",
          "my mother"
        ],
        [
          "you",
          "your",
          "your father"
        ],
        [
          "he",
          "his",
          "his sister"
        ],
        [
          "she",
          "her",
          "her brother"
        ],
        [
          "we",
          "our",
          "our family"
        ],
        [
          "they",
          "their",
          "their parents"
        ]
      ],
      "parts": [
        "This",
        "is",
        "my sister."
      ],
      "roles": [
        "Subject",
        "Verb",
        "Complement"
      ],
      "rule": "Choose his or her according to the possessor, not the noun that follows.",
      "wrong": "This is I sister.",
      "right": "This is my sister.",
      "question": "Anna has a brother. He is ___ brother.",
      "options": [
        "his",
        "her",
        "my"
      ],
      "answer": "her",
      "explanation": "Anna is the possessor, so use her."
    }
  ],
  "a1-fr-06": [
    {
      "title": "Les déterminants possessifs",
      "definition": "Mon, ma et mes indiquent un lien ou une possession.",
      "headers": [
        "Genre/nombre",
        "Forme",
        "Exemple"
      ],
      "rows": [
        [
          "masculin",
          "mon",
          "mon père"
        ],
        [
          "féminin",
          "ma",
          "ma mère"
        ],
        [
          "pluriel",
          "mes",
          "mes parents"
        ],
        [
          "féminin devant voyelle",
          "mon",
          "mon amie"
        ]
      ],
      "parts": [
        "C’",
        "est",
        "ma sœur."
      ],
      "roles": [
        "Sujet",
        "Verbe",
        "Complément"
      ],
      "rule": "Devant un nom féminin commençant par une voyelle ou un h muet, on utilise mon.",
      "wrong": "C’est mon mère.",
      "right": "C’est ma mère.",
      "question": "Voici ___ parents.",
      "options": [
        "mon",
        "ma",
        "mes"
      ],
      "answer": "mes",
      "explanation": "Parents est au pluriel : mes."
    }
  ]
};
for (const [id, entries] of Object.entries(newTopics)) {
 const lang = id.split("-")[1] as keyof typeof health;
 topics[id] = entries.map(t => ({...t, labels: health[lang].labels}));
}
export default function GrammarExcellence({lesson}:{lesson:FoundationLesson}) {
 if (/^a1-(de|en|fr)-01$/.test(lesson.id)) return <GrammarMastery5 key={lesson.id} lesson={lesson}/>;
 if (details42[lesson.id] || mastery41[lesson.id]) return <Unified42 key={lesson.id} lesson={lesson}/>;

 return <MultilingualMasterclass key={lesson.id} lesson={lesson} />;
}

const masterLabels = {
 de: ['Deine Lernziele','Regeln verstehen','Formen und Beispiele','Satzbau verstehen','Fehler verstehen','Anwenden im Alltag','Wissen überprüfen','Transfer und Selbstkontrolle','Grammatik','Erkläre die Regel mit eigenen Worten.','Bilde eigene Sätze nach den Beispielen.','Formenübersicht','Muster anzeigen','Richtig!','Lösung: ','Test auswerten','Erneut üben','beantwortet','richtig','Beispiel und Regel'],
 en: ['Your learning goals','Understand the rules','Forms and examples','Understand sentence structure','Understand mistakes','Everyday practice','Check your knowledge','Apply and reflect','Grammar','Explain the rule in your own words.','Make your own sentences using the examples.','Forms at a glance','Show model','Correct!','Answer: ','Check answers','Try again','answered','correct','Example and rule'],
 fr: ['Tes objectifs','Comprendre les règles','Formes et exemples','Comprendre la structure de la phrase','Comprendre les erreurs','Pratiquer au quotidien','Vérifier tes connaissances','Appliquer et réfléchir','Grammaire','Explique la règle avec tes propres mots.','Construis tes propres phrases à partir des exemples.','Tableau des formes','Afficher le modèle','Correct !','Réponse : ','Vérifier les réponses','Réessayer','réponses','correctes','Exemple et règle']
};
function MultilingualMasterclass({lesson}:{lesson:FoundationLesson}) {
 const l=masterLabels[lesson.course];
 const entries=topics[lesson.id] ?? [];
 const quiz=[...entries.map(d=>({q:d.question,choices:d.options,answer:d.answer,why:d.explanation})),...lesson.exercises.filter(r=>r[1]!==r[2]).slice(0,8).map(([q,a,b],i)=>({q,choices:i%2?[b,a]:[a,b],answer:a,why:''}))];
 const [answers,setAnswers]=useState<Record<number,string>>({});

 const checked=quiz.length>0&&Object.keys(answers).length===quiz.length;
 const score=quiz.filter((q,i)=>answers[i]===q.answer).length;
 return <section className="gx4" aria-label={l[8]}>
 <div className="gx43-lines"><p><TeachingText course={lesson.course} text={lesson.theory}/></p><span>{l[8]}</span></div>
 <h4>01 · {l[0]}</h4><ul><li>{l[9]}</li><li>{l[10]}</li>{entries.map(d=><li key={d.title}>{d.title}</li>)}</ul>
 <h4>02 · {l[1]}</h4><ColorKey course={lesson.course}/><div className="gx4-grid">{lesson.grammar.map((g,i)=><article key={i}><small>{l[19]} {i+1}</small><p><TeachingText course={lesson.course} text={g}/></p></article>)}</div>
 {entries.map((d,i)=><div key={i}><h4>03 · {d.title}</h4><p><TeachingText course={lesson.course} text={d.definition}/></p><h5>{l[11]}</h5><div className="gx-scroll"><table><thead><tr>{d.headers.map(h=><th scope="col" key={h}>{h}</th>)}</tr></thead><tbody>{d.rows.map((r,j)=><tr key={j}>{r.map((c,k)=><td key={k}>{c}</td>)}</tr>)}</tbody></table></div><h4>04 · {l[3]}</h4><div className="gx4-sentence">{d.parts.map((p,j)=><div key={j}><small>{d.roles[j]}</small><strong>{p}</strong></div>)}</div><p>{d.rule}</p><h4>05 · {l[4]}</h4><article className="gx4-error"><p className="gx-wrong">✗ {d.wrong}</p><p className="gx-right">✓ {d.right}</p><p>{d.rule}</p></article></div>)}
 <h4>06 · {l[5]}</h4><div className="gx4-grid">{lesson.dialogue.map((line,i)=><article key={i}>{line}</article>)}</div><p>{lesson.speaking}</p>
 <h4>07 · {l[6]}</h4><p>{Object.keys(answers).length} / {quiz.length} {l[17]}</p><progress max={quiz.length||1} value={Object.keys(answers).length}/>{quiz.map((q,i)=><fieldset key={i}><legend>{i+1}. {q.q}</legend><div className="mt-choice-group" role="group">{q.choices.map((c,j)=><button type="button" key={j} className={answers[i]===undefined?"option":c===q.answer?"option good":answers[i]===c?"option bad":"option"} disabled={answers[i]!==undefined} aria-pressed={answers[i]===c} onClick={()=>setAnswers(a=>a[i]!==undefined?a:({...a,[i]:c}))}><span className="mt-choice-letter">{String.fromCharCode(65+j)}</span><span>{c}</span><span className="mt-choice-mark" aria-hidden="true">{answers[i]!==undefined&&c===q.answer?"✓":answers[i]===c?"×":"○"}</span></button>)}</div>{answers[i]!==undefined&&<p role="status" className={answers[i]===q.answer?'gx-right':'gx-wrong'}>{answers[i]===q.answer?l[13]:l[14]+q.answer} {q.why}</p>}</fieldset>)}{checked&&<div role="status"><p><b>{score} / {quiz.length} {l[18]}</b></p><button type="button" className="secondary" onClick={()=>{setAnswers({})}}>{l[16]}</button></div>}
 <h4>08 · {l[7]}</h4><p>{lesson.writing}</p><details><summary>{l[12]}</summary>{lesson.grammar.map((g,i)=><p key={i}><TeachingText course={lesson.course} text={g}/></p>)}</details>
 </section>;
}

const originQuiz = [
 {q:'Ich ___ aus Eritrea.', choices:['kommt','komme','kommen'], correct:1, why:'Ich verlangt die Endung -e: komm + e.'},
 {q:'Woher ___ du?', choices:['kommst','komme','kommt'], correct:0, why:'Bei du lautet die Endung -st. Woher fragt nach der Herkunft.'},
 {q:'Sie (eine Frau) wohnt ___ Schweiz.', choices:['in die','in der','aus der'], correct:1, why:'Wo? fragt nach einem Ort. In steht hier mit Dativ: in der Schweiz.'},
 {q:'Er kommt ___ Schweiz.', choices:['aus der','in der','aus die'], correct:0, why:'Aus verlangt den Dativ. Die Schweiz wird zu der Schweiz.'},
 {q:'Welcher Satz ist richtig?', choices:['Heute ich wohne in Bern.','Ich in Bern wohne.','Heute wohne ich in Bern.'], correct:2, why:'Das konjugierte Verb steht im Aussagesatz an zweiter Satzgliedposition.'},
 {q:'Welche Frage passt zu «Ich wohne in Bern»?', choices:['Woher kommst du?','Wo wohnst du?','Wie heisst du?'], correct:1, why:'Wo fragt nach dem Wohnort, woher nach der Herkunft.'},
 {q:'Woher kommen Sie?', choices:['Ich komme aus Deutschland.','Ich wohne in Deutschland.','Ich bin 30 Jahre alt.'], correct:0, why:'Die Frage verlangt eine Herkunftsangabe mit aus.'},
 {q:'Wir ___ in Zürich.', choices:['wohnt','wohne','wohnen'], correct:2, why:'Wir verlangt die Endung -en.'}
];
function OriginMasterclass(){
 const [answers,setAnswers]=useState<Record<number,number>>({});

 const checked=Object.keys(answers).length===originQuiz.length;
 const score=originQuiz.filter((q,i)=>answers[i]===q.correct).length;
 return <section className="gx4" aria-label="Grammatik Masterclass">
 <header className="gx4-hero"><small>GRAMMAR EXCELLENCE 4.0 · A1 / 03</small><h3>Woher kommst du? Wo wohnst du?</h3><p>Herkunft und Wohnort verstehen, unterscheiden und selbstständig ausdrücken.</p><span>Grammatik · ca. 20 Minuten</span></header>
 <h4>01 · Deine Lernziele</h4><ul><li>kommen und wohnen im Präsens konjugieren.</li><li>Wo und woher unterscheiden.</li><li>Städte und Länder mit aus und in korrekt verwenden.</li><li>Aussagesätze und W-Fragen bilden.</li></ul>
 <h4>02 · Entdecke den Unterschied</h4><div className="gx4-grid"><article><small>HERKUNFT · WOHER?</small><strong>Ich komme aus Eritrea.</strong><p>Hier geht es darum, woher ich ursprünglich komme.</p></article><article><small>WOHNORT · WO?</small><strong>Ich wohne in Bern.</strong><p>Hier geht es darum, wo ich jetzt lebe.</p></article></div><p>Eine Person kann aus einem Land kommen und in einem anderen Land wohnen. Die beiden Aussagen widersprechen sich nicht.</p>
 <h4>03 · So entstehen die Verbformen</h4><p>Entferne -en vom Infinitiv: kommen → komm-, wohnen → wohn-. Ergänze die Endung passend zum Subjekt.</p><div className="gx-scroll"><table><thead><tr><th>Person</th><th>Endung</th><th>kommen</th><th>wohnen</th></tr></thead><tbody>{[['ich','e','komm','wohn'],['du','st','komm','wohn'],['er/sie/es','t','komm','wohn'],['wir','en','komm','wohn'],['ihr','t','komm','wohn'],['sie/Sie','en','komm','wohn']].map(([person,end,k,w])=><tr key={person}><th scope="row">{person}</th><td>-{end}</td><td>{k}<b>{end}</b></td><td>{w}<b>{end}</b></td></tr>)}</tbody></table></div>
 <h4>04 · Satzbau Schritt für Schritt</h4><p>Im Aussagesatz steht das konjugierte Verb an zweiter Satzgliedposition. In einer W-Frage steht das Fragewort zuerst.</p>{[['Ich','komme','aus Eritrea.'],['Heute','wohne','ich in Bern.'],['Woher','kommst','du?'],['Wo','wohnst','du?']].map((r,i)=><div className="gx4-sentence" key={i}>{r.map((v,j)=><div key={j}><small>{j===1?'Verb · Position 2':j===0?(i>1?'Fragewort':i===1?'Zeitangabe':'Subjekt'):'Rest des Satzes'}</small><strong>{v}</strong></div>)}</div>)}
 <h4>05 · Städte und Länder</h4><p>Aus verlangt immer den Dativ. Bei in steht für einen festen Wohnort ebenfalls der Dativ. Viele Länder und Städte haben normalerweise keinen Artikel; die Schweiz und die Türkei haben einen.</p><div className="gx-scroll"><table><thead><tr><th>Ort</th><th>Herkunft</th><th>Wohnort</th></tr></thead><tbody>{[['Bern','aus Bern','in Bern'],['Eritrea','aus Eritrea','in Eritrea'],['Deutschland','aus Deutschland','in Deutschland'],['die Schweiz','aus der Schweiz','in der Schweiz'],['die Türkei','aus der Türkei','in der Türkei']].map(r=><tr key={r[0]}>{r.map(c=><td key={c}>{c}</td>)}</tr>)}</tbody></table></div>
 <h4>06 · Fehler verstehen</h4>{[['Ich kommen aus Eritrea.','Ich komme aus Eritrea.','Der Infinitiv muss an ich angepasst werden.'],['Ich wohne in die Schweiz.','Ich wohne in der Schweiz.','Wo? verlangt hier den Dativ, nicht den Akkusativ.'],['Woher du kommst?','Woher kommst du?','In einer direkten W-Frage steht das Verb nach dem Fragewort.']].map(r=><article className="gx4-error" key={r[0]}><p className="gx-wrong">✗ {r[0]}</p><p className="gx-right">✓ {r[1]}</p><p>{r[2]}</p></article>)}
 <h4>07 · Anwenden im Alltag</h4><p><b>A:</b> Guten Tag! Woher kommen Sie?<br/><b>B:</b> Ich komme aus Eritrea. Und Sie?<br/><b>A:</b> Ich komme aus der Schweiz. Wo wohnen Sie?<br/><b>B:</b> Ich wohne in Bern.</p><p>Sprich den Dialog laut. Ersetze die Orte durch eigene Angaben und wiederhole ihn mit du.</p><details><summary>Musterlösung mit du anzeigen</summary><p>Woher kommst du? – Ich komme aus Eritrea. Wo wohnst du? – Ich wohne in Bern.</p></details>
 <h4>08 · Wissen überprüfen</h4><p>{Object.keys(answers).length} / {originQuiz.length} beantwortet</p><progress max={originQuiz.length} value={Object.keys(answers).length}/>{originQuiz.map((q,i)=><fieldset key={i}><legend>{i+1}. {q.q}</legend><div className="mt-choice-group" role="group">{q.choices.map((c,j)=><button type="button" key={j} className={answers[i]===undefined?"option":j===q.correct?"option good":answers[i]===j?"option bad":"option"} disabled={answers[i]!==undefined} aria-pressed={answers[i]===j} onClick={()=>setAnswers(a=>a[i]!==undefined?a:({...a,[i]:j}))}><span className="mt-choice-letter">{String.fromCharCode(65+j)}</span><span>{c}</span><span className="mt-choice-mark" aria-hidden="true">{answers[i]!==undefined&&j===q.correct?"✓":answers[i]===j?"×":"○"}</span></button>)}</div>{answers[i]!==undefined&&<p role="status" className={answers[i]===q.correct?'gx-right':'gx-wrong'}>{answers[i]===q.correct?'Richtig!':'Lösung: '+q.choices[q.correct]+'.'} {q.why}</p>}</fieldset>)}{checked&&<div role="status"><p><b>{score} / {originQuiz.length} richtig</b> · {score>=7?'Sehr gut! Übe jetzt frei zu sprechen.':'Wiederhole die Regeln und versuche es erneut.'}</p><button type="button" className="secondary" onClick={()=>{setAnswers({})}}>Erneut üben</button></div>}
 <h4>09 · Transfer und Selbstkontrolle</h4><p>Schreibe vier Sätze über dich und eine andere Person: je eine Herkunfts- und Wohnortangabe. Stelle anschliessend zwei passende Fragen.</p><details><summary>Beispiel und Kontrollhilfe</summary><p>Ich komme aus Eritrea. Ich wohne in Bern. Lea kommt aus der Schweiz. Sie wohnt in Zürich. Woher kommt Lea? Wo wohnt sie?</p><p>Prüfe Verbendung, Verbposition und Präposition.</p></details>
 </section>;
}

function Mastery41({lesson}:{lesson:FoundationLesson}) {
 const d=mastery41[lesson.id], l=masterLabels[lesson.course];
 const [answers,setAnswers]=useState<Record<number,number>>({});
 const checked=Object.keys(answers).length===d.quiz.length;
 const score=d.quiz.filter((q,i)=>answers[i]===q[2]).length;
 return <section className="gx4"><div className="gx43-lines">{d.intro.map(t=><p key={t}><TeachingText course={lesson.course} text={t}/></p>)}</div>
 <h4>01 · {l[0]}</h4><ul>{d.goals.map(t=><li key={t}>{t}</li>)}</ul>
 <h4>02 · {l[1]}</h4><ColorKey course={lesson.course}/><div className="gx4-grid">{d.rules.map(([title,rule,example])=><article key={title}><strong><TeachingText course={lesson.course} text={title}/></strong><p>{rule}</p><p><TeachingText course={lesson.course} text={example} example/></p></article>)}</div>
 <h4>03 · {l[2]}</h4><div className="gx-scroll"><table><thead><tr>{d.headers.map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{d.rows.map((r,i)=><tr key={i}>{r.map((c,j)=><td key={j}>{c}</td>)}</tr>)}</tbody></table></div>
 <h4>04 · {l[3]}</h4>{d.sentences.map((r,i)=><div className="gx4-sentence" key={i}>{r.map((c,j)=><div key={j}><strong>{c}</strong></div>)}</div>)}
 <h4>05 · {l[4]}</h4>{d.errors.map(([w,r,why])=><article className="gx4-error" key={w}><p className="gx-wrong">✗ {w}</p><p className="gx-right">✓ {r}</p><p>{why}</p></article>)}
 <h4>06 · {l[5]}</h4>{lesson.dialogue.map((t,i)=><p key={i}>{t}</p>)}
 <h4>07 · {l[6]}</h4>{d.quiz.map(([q,choices,correct,why],i)=><fieldset key={i}><legend>{q}</legend><div className="mt-choice-group" role="group">{choices.map((c,j)=><button type="button" key={j} className={answers[i]===undefined?"option":j===correct?"option good":answers[i]===j?"option bad":"option"} disabled={answers[i]!==undefined} aria-pressed={answers[i]===j} onClick={()=>setAnswers(a=>a[i]!==undefined?a:({...a,[i]:j}))}><span className="mt-choice-letter">{String.fromCharCode(65+j)}</span><span>{c}</span><span className="mt-choice-mark" aria-hidden="true">{answers[i]!==undefined&&j===correct?"✓":answers[i]===j?"×":"○"}</span></button>)}</div>{answers[i]!==undefined&&<p role="status" className={answers[i]===correct?'gx-right':'gx-wrong'}>{l[14]}{choices[correct]}. {why}</p>}</fieldset>)}{checked&&<div role="status"><p>{score} / {d.quiz.length} {l[18]}</p><button type="button" className="secondary" onClick={()=>{setAnswers({})}}>{l[16]}</button></div>}
 <h4>08 · {l[7]}</h4><p>{d.transfer}</p><details><summary>{l[12]}</summary><p>{d.model}</p></details></section>;
}

function Unified42({lesson}:{lesson:FoundationLesson}) {
 const old=mastery41[lesson.id], d=details42[lesson.id] ?? old;
 const l=masterLabels[lesson.course];
 const entries=topics[lesson.id] ?? [];
 const sentences=details42[lesson.id]?.sentences ?? old.sentences.map((r,i)=>r.map((v,j)=>[roles42[lesson.id][i][j],v]));
 const [answers,setAnswers]=useState<Record<number,number>>({});

 const separate=(value:string)=>value.split(/(?<=[.!?])\s+(?=[«“„A-ZÀ-ÖØ-Þ])/u).filter(Boolean);
 const checked=Object.keys(answers).length===d.quiz.length;
 const score=d.quiz.filter((q,i)=>answers[i]===q[2]).length;
 const terms={de:['Subjekt: Wer oder was ist gemeint?','Verb: Es bezeichnet eine Handlung oder einen Zustand.','Objekt: Es ergänzt das Verb. Nicht jeder Satz hat ein Objekt.'],en:['Subject: Who or what the sentence is about.','Verb: Expresses an action or state.','Object: Completes certain verbs. Not every sentence has an object.'],fr:['Sujet : personne ou chose dont on parle.','Verbe : exprime une action ou un état.','Objet : complète certains verbes. Toutes les phrases n’ont pas de complément d’objet.']}[lesson.course];
 return <section className="gx4 gx42"><div className="gx43-lines">{d.intro.filter(t=>!d.goals.includes(t)).map((t,i)=><div className="gx43-lines" key={i}>{separate(t).map((line,j)=><p key={j}><TeachingText course={lesson.course} text={line}/></p>)}</div>)}</div>
 <h4>01 · {l[0]}</h4><ul>{d.goals.map(t=><li key={t}>{t}</li>)}</ul>
 <h4>02 · {l[1]}</h4><ColorKey course={lesson.course}/><div className="gx4-grid">{d.rules.map(([title,rule,example])=><article key={title}><strong><TeachingText course={lesson.course} text={title}/></strong><div className="gx43-lines">{separate(rule).map((line,i)=><p key={i}><TeachingText course={lesson.course} text={line}/></p>)}</div><p><TeachingText course={lesson.course} text={example} example/></p></article>)}</div>
 <h4>03 · {l[2]}</h4>{old ? <div className="gx-scroll"><table><thead><tr>{old.headers.map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{old.rows.map((r,i)=><tr key={i}>{r.map((c,j)=><td key={j}>{c}</td>)}</tr>)}</tbody></table></div> : entries.length ? entries.map(e=><div key={e.title}><h5>{e.title}</h5><div className="gx-scroll"><table><thead><tr>{e.headers.map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{e.rows.map((r,i)=><tr key={i}>{r.map((c,j)=><td key={j}>{c}</td>)}</tr>)}</tbody></table></div></div>) : <div className="gx4-grid">{d.rules.map(([t,,example])=><article key={t}><strong>{t}</strong><p>{example}</p></article>)}</div>}
 <h4>04 · {l[3]}</h4>{terms.map(t=><p key={t}><TeachingText course={lesson.course} text={t}/></p>)}{sentences.map((r,i)=><div className="gx42-sentence" key={i}>{r.map(([role,value],j)=><div key={j} data-role={/verb/i.test(role)?'verb':/^(subjekt|subject|sujet)( inversé)?$/i.test(role)?'subject':'other'}><small>{role}</small><strong>{value}</strong></div>)}</div>)}
 <h4>05 · {l[4]}</h4>{d.errors.map(([w,r,why])=><article className="gx4-error" key={w}><p className="gx-wrong">✗ {w}</p><p className="gx-right">✓ {r}</p><div className="gx43-lines">{separate(why).map((line,i)=><p key={i}><TeachingText course={lesson.course} text={line}/></p>)}</div></article>)}
 <h4>06 · {l[6]}</h4>{d.quiz.map(([q,choices,correct,why],i)=><fieldset key={i}><legend>{q}</legend><div className="mt-choice-group" role="group">{choices.map((c,j)=><button type="button" key={j} className={answers[i]===undefined?"option":j===correct?"option good":answers[i]===j?"option bad":"option"} disabled={answers[i]!==undefined} aria-pressed={answers[i]===j} onClick={()=>setAnswers(a=>a[i]!==undefined?a:({...a,[i]:j}))}><span className="mt-choice-letter">{String.fromCharCode(65+j)}</span><span>{c}</span><span className="mt-choice-mark" aria-hidden="true">{answers[i]!==undefined&&j===correct?"✓":answers[i]===j?"×":"○"}</span></button>)}</div>{answers[i]!==undefined&&<p role="status" className={answers[i]===correct?'gx-right':'gx-wrong'}>{answers[i]===correct?l[13]:l[14]+choices[correct]}. {why}</p>}</fieldset>)}{checked&&<div role="status"><p>{score} / {d.quiz.length} {l[18]}</p><button type="button" className="secondary" onClick={()=>{setAnswers({})}}>{l[16]}</button></div>}
 </section>;
}

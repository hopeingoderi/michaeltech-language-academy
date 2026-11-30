export type FoundationLanguage = 'de'|'en'|'fr';
export interface FoundationLesson { id:string; course:FoundationLanguage; title:string; theory:string; grammar:string[]; vocabulary:[string,string][]; dialogue:string[]; pronunciation:string; reading:string; speaking:string; writing:string; exercises:[string,string,string][] }
export const foundation: FoundationLesson[] = [
  {
    "id": "a1-de-01",
    "course": "de",
    "title": "Hallo und guten Tag",
    "theory": "Mit sein beschreibst du einen Zustand oder stellst dich vor. Wähle die Verbform passend zum Subjekt. Hallo passt zu Freunden, Guten Tag auch zu unbekannten Personen.",
    "grammar": [
      "ich bin · du bist · er/sie/es ist",
      "wir sind · ihr seid · sie/Sie sind",
      "Im Aussagesatz steht das konjugierte Verb normalerweise an zweiter Stelle: Ich bin müde."
    ],
    "vocabulary": [
      [
        "Hallo",
        "Hello"
      ],
      [
        "Guten Morgen",
        "Good morning"
      ],
      [
        "Guten Tag",
        "Good day"
      ],
      [
        "Guten Abend",
        "Good evening"
      ],
      [
        "Gute Nacht",
        "Good night"
      ],
      [
        "Auf Wiedersehen",
        "Goodbye"
      ],
      [
        "Tschüss",
        "Bye"
      ],
      [
        "Danke",
        "Thank you"
      ]
    ],
    "dialogue": [
      "A: Guten Tag! Wie geht es Ihnen?",
      "B: Gut, danke. Und Ihnen?",
      "A: Auch gut, danke.",
      "B: Auf Wiedersehen!"
    ],
    "pronunciation": "Guten: langes u, Betonung auf Gu-. Bei ich ist ch ein weicher Reibelaut.",
    "reading": "Anna trifft Herrn Müller am Morgen. Sie sagt: Guten Morgen! Herr Müller antwortet: Guten Morgen, Anna!",
    "speaking": "Begrüsse eine Freundin und danach eine unbekannte Person. Verabschiede dich jeweils passend.",
    "writing": "Schreibe einen Dialog mit vier Zeilen. Muster: Hallo! – Wie geht es dir? – Gut, danke. – Tschüss!",
    "exercises": [
      [
        "Ich ___ müde.",
        "bin",
        "bist"
      ],
      [
        "Du ___ nett.",
        "bist",
        "bin"
      ],
      [
        "Er ___ hier.",
        "ist",
        "sind"
      ],
      [
        "Sie (eine Frau) ___ froh.",
        "ist",
        "seid"
      ],
      [
        "Es ___ kalt.",
        "ist",
        "bin"
      ],
      [
        "Wir ___ Freunde.",
        "sind",
        "seid"
      ],
      [
        "Ihr ___ hier.",
        "seid",
        "sind"
      ],
      [
        "Sie (mehrere Personen) ___ da.",
        "sind",
        "ist"
      ],
      [
        "Sie (höflich) ___ nett.",
        "sind",
        "bist"
      ],
      [
        "Good morning",
        "Guten Morgen",
        "Gute Nacht"
      ],
      [
        "Good evening",
        "Guten Abend",
        "Guten Morgen"
      ],
      [
        "Good night",
        "Gute Nacht",
        "Guten Tag"
      ],
      [
        "Thank you",
        "Danke",
        "Hallo"
      ],
      [
        "Formeller Abschied",
        "Auf Wiedersehen",
        "Hallo"
      ],
      [
        "Informeller Abschied",
        "Tschüss",
        "Guten Tag"
      ],
      [
        "Höfliche Anrede",
        "Sie",
        "du"
      ],
      [
        "Vertraute Anrede",
        "du",
        "Sie"
      ],
      [
        "Korrekter Satz",
        "Ich bin hier.",
        "Ich hier bin."
      ],
      [
        "Wann trifft Anna Herrn Müller?",
        "Am Morgen",
        "Am Abend"
      ],
      [
        "Was sagt Anna?",
        "Guten Morgen!",
        "Gute Nacht!"
      ]
    ]
  },
  {
    "id": "a1-en-01",
    "course": "en",
    "title": "Hello and goodbye",
    "theory": "Use be to describe a state or introduce yourself. Choose am, is or are according to the subject. Hello is a greeting; good night is usually a farewell.",
    "grammar": [
      "I am · you are · he/she/it is",
      "we are · you are · they are",
      "Short forms: I’m, you’re, he’s, she’s, it’s, we’re, they’re."
    ],
    "vocabulary": [
      [
        "Hello",
        "Hallo"
      ],
      [
        "Hi",
        "Hallo (informell)"
      ],
      [
        "Good morning",
        "Guten Morgen"
      ],
      [
        "Good afternoon",
        "Guten Tag (nachmittags)"
      ],
      [
        "Good evening",
        "Guten Abend"
      ],
      [
        "Good night",
        "Gute Nacht"
      ],
      [
        "Goodbye",
        "Auf Wiedersehen"
      ],
      [
        "Thank you",
        "Danke"
      ]
    ],
    "dialogue": [
      "A: Good morning! How are you?",
      "B: Fine, thanks. And you?",
      "A: Fine too, thank you.",
      "B: Goodbye!"
    ],
    "pronunciation": "In thank, place the tongue tip lightly between the teeth for /θ/. Stress the first syllable of morning.",
    "reading": "Sam meets Mia in the morning. Sam says: Good morning! Mia says: Hello, Sam!",
    "speaking": "Greet a friend and a colleague. Ask how they are and say goodbye.",
    "writing": "Write four lines. Model: Hi! – How are you? – I’m fine, thanks. – Bye!",
    "exercises": [
      [
        "I ___ happy.",
        "am",
        "is"
      ],
      [
        "You ___ here.",
        "are",
        "am"
      ],
      [
        "He ___ fine.",
        "is",
        "are"
      ],
      [
        "She ___ tired.",
        "is",
        "am"
      ],
      [
        "It ___ cold.",
        "is",
        "are"
      ],
      [
        "We ___ friends.",
        "are",
        "is"
      ],
      [
        "They ___ here.",
        "are",
        "am"
      ],
      [
        "I am (short form)",
        "I’m",
        "I’s"
      ],
      [
        "She is (short form)",
        "She’s",
        "She’re"
      ],
      [
        "They are (short form)",
        "They’re",
        "They’s"
      ],
      [
        "Guten Morgen",
        "Good morning",
        "Good night"
      ],
      [
        "Guten Abend",
        "Good evening",
        "Good morning"
      ],
      [
        "Gute Nacht",
        "Good night",
        "Good afternoon"
      ],
      [
        "Danke",
        "Thank you",
        "Goodbye"
      ],
      [
        "Informal greeting",
        "Hi",
        "Goodbye"
      ],
      [
        "Farewell",
        "Goodbye",
        "Hello"
      ],
      [
        "Ask about wellbeing",
        "How are you?",
        "Good night!"
      ],
      [
        "Correct sentence",
        "I am here.",
        "I is here."
      ],
      [
        "When does Sam meet Mia?",
        "In the morning",
        "In the evening"
      ],
      [
        "What does Mia say?",
        "Hello, Sam!",
        "Good night, Sam!"
      ]
    ]
  },
  {
    "id": "a1-fr-01",
    "course": "fr",
    "title": "Bonjour et au revoir",
    "theory": "Le verbe être sert à se présenter et à décrire un état. Choisis la forme selon le sujet. Bonjour est une salutation neutre ; salut est familier.",
    "grammar": [
      "je suis · tu es · il/elle est",
      "nous sommes · vous êtes · ils/elles sont",
      "On écrit je suis, sans élision devant suis."
    ],
    "vocabulary": [
      [
        "Bonjour",
        "Guten Tag"
      ],
      [
        "Salut",
        "Hallo / Tschüss"
      ],
      [
        "Bonsoir",
        "Guten Abend"
      ],
      [
        "Bonne nuit",
        "Gute Nacht"
      ],
      [
        "Au revoir",
        "Auf Wiedersehen"
      ],
      [
        "Merci",
        "Danke"
      ],
      [
        "Très bien",
        "Sehr gut"
      ],
      [
        "À bientôt",
        "Bis bald"
      ]
    ],
    "dialogue": [
      "A: Bonjour ! Comment allez-vous ?",
      "B: Très bien, merci. Et vous ?",
      "A: Très bien aussi, merci.",
      "B: Au revoir !"
    ],
    "pronunciation": "Dans bonjour, on est une voyelle nasale /ɔ̃/. Le r final de bonjour se prononce.",
    "reading": "Lina rencontre Paul le matin. Lina dit : Bonjour ! Paul répond : Salut, Lina !",
    "speaking": "Salue un ami puis une personne inconnue. Demande comment elle va.",
    "writing": "Écris quatre répliques. Modèle : Bonjour ! – Ça va ? – Très bien, merci. – Au revoir !",
    "exercises": [
      [
        "Je ___ ici.",
        "suis",
        "es"
      ],
      [
        "Tu ___ là.",
        "es",
        "est"
      ],
      [
        "Il ___ content.",
        "est",
        "sont"
      ],
      [
        "Elle ___ ici.",
        "est",
        "êtes"
      ],
      [
        "Nous ___ amis.",
        "sommes",
        "sont"
      ],
      [
        "Vous ___ ici.",
        "êtes",
        "sommes"
      ],
      [
        "Ils ___ là.",
        "sont",
        "est"
      ],
      [
        "Elles ___ contentes.",
        "sont",
        "es"
      ],
      [
        "Guten Tag",
        "Bonjour",
        "Bonne nuit"
      ],
      [
        "Guten Abend",
        "Bonsoir",
        "Bonjour"
      ],
      [
        "Gute Nacht",
        "Bonne nuit",
        "Bonsoir"
      ],
      [
        "Danke",
        "Merci",
        "Salut"
      ],
      [
        "Auf Wiedersehen",
        "Au revoir",
        "Bonjour"
      ],
      [
        "Bis bald",
        "À bientôt",
        "Merci"
      ],
      [
        "Salutation familière",
        "Salut",
        "Bonne nuit"
      ],
      [
        "Pronom poli",
        "vous",
        "tu"
      ],
      [
        "Pronom familier singulier",
        "tu",
        "vous"
      ],
      [
        "Phrase correcte",
        "Je suis ici.",
        "Je es ici."
      ],
      [
        "Quand Lina rencontre-t-elle Paul ?",
        "Le matin",
        "Le soir"
      ],
      [
        "Que dit Paul ?",
        "Salut, Lina !",
        "Bonne nuit, Lina !"
      ]
    ]
  },
  {
    "id": "a1-de-02",
    "course": "de",
    "title": "Sich vorstellen",
    "theory": "Mit heissen nennst du einen Namen. Bei du und er/sie/es lautet die Form heisst. In einer W-Frage steht das Fragewort vor dem Verb.",
    "grammar": [
      "ich heisse · du heisst · er/sie/es heisst",
      "wir heissen · ihr heisst · sie/Sie heissen",
      "Wie heisst du? – Ich heisse Lea."
    ],
    "vocabulary": [
      [
        "Ich heisse Lea.",
        "My name is Lea."
      ],
      [
        "Wie heisst du?",
        "What is your name?"
      ],
      [
        "Mein Name ist Tom.",
        "My name is Tom."
      ],
      [
        "Ich bin Anna.",
        "I am Anna."
      ],
      [
        "Wer bist du?",
        "Who are you?"
      ],
      [
        "Das ist Paul.",
        "This is Paul."
      ],
      [
        "Freut mich.",
        "Nice to meet you."
      ],
      [
        "Ich heisse Sam.",
        "My name is Sam."
      ],
      [
        "Wie heissen Sie?",
        "What is your name, please?"
      ],
      [
        "Ich bin neu.",
        "I am new."
      ]
    ],
    "dialogue": [
      "A: Wie heisst du?",
      "B: Ich heisse Lea. Und du?",
      "A: Ich heisse Tom.",
      "B: Freut mich, Tom!"
    ],
    "pronunciation": "Betone die erste Silbe von Name.",
    "reading": "Lea ist neu im Kurs. Sie trifft Tom. Sie fragt: Wie heisst du? Tom antwortet: Ich heisse Tom. Lea sagt: Freut mich!",
    "speaking": "Stelle dich vor und frage eine andere Person zuerst mit du, dann mit Sie nach ihrem Namen.",
    "writing": "Schreibe einen Dialog mit vier Zeilen. Muster: Wie heisst du? – Ich heisse Lea. – Ich heisse Tom. – Freut mich!",
    "exercises": [
      [
        "My name is Lea.",
        "Ich heisse Lea.",
        "Ich bin Anna."
      ],
      [
        "What is your name?",
        "Wie heisst du?",
        "Wer bist du?"
      ],
      [
        "My name is Tom.",
        "Mein Name ist Tom.",
        "Das ist Paul."
      ],
      [
        "I am Anna.",
        "Ich bin Anna.",
        "Freut mich."
      ],
      [
        "Who are you?",
        "Wer bist du?",
        "Ich heisse Sam."
      ],
      [
        "This is Paul.",
        "Das ist Paul.",
        "Wie heissen Sie?"
      ],
      [
        "Nice to meet you.",
        "Freut mich.",
        "Ich bin neu."
      ],
      [
        "My name is Sam.",
        "Ich heisse Sam.",
        "Ich heisse Lea."
      ],
      [
        "What is your name, please?",
        "Wie heissen Sie?",
        "Wie heisst du?"
      ],
      [
        "I am new.",
        "Ich bin neu.",
        "Mein Name ist Tom."
      ],
      [
        "Ich heisse Lea.",
        "My name is Lea.",
        "Who are you?"
      ],
      [
        "Wie heisst du?",
        "What is your name?",
        "This is Paul."
      ],
      [
        "Mein Name ist Tom.",
        "My name is Tom.",
        "Nice to meet you."
      ],
      [
        "Ich bin Anna.",
        "I am Anna.",
        "My name is Sam."
      ],
      [
        "Wer bist du?",
        "Who are you?",
        "What is your name, please?"
      ],
      [
        "Das ist Paul.",
        "This is Paul.",
        "I am new."
      ],
      [
        "Freut mich.",
        "Nice to meet you.",
        "My name is Lea."
      ],
      [
        "Ich heisse Sam.",
        "My name is Sam.",
        "What is your name?"
      ],
      [
        "Wie heissen Sie?",
        "What is your name, please?",
        "My name is Tom."
      ],
      [
        "Ich bin neu.",
        "I am new.",
        "I am Anna."
      ]
    ]
  },
  {
    "id": "a1-en-02",
    "course": "en",
    "title": "Introducing yourself",
    "theory": "Use My name is or I am to introduce yourself. In What is your name?, what comes before is. Your shows that the name belongs to the person you are speaking to.",
    "grammar": [
      "I am · you are · he/she is",
      "My name is Lea. · Your name is Tom.",
      "What is your name? – My name is Lea."
    ],
    "vocabulary": [
      [
        "My name is Lea.",
        "Ich heisse Lea."
      ],
      [
        "What is your name?",
        "Wie heisst du?"
      ],
      [
        "My name is Tom.",
        "Mein Name ist Tom."
      ],
      [
        "I am Anna.",
        "Ich bin Anna."
      ],
      [
        "Who are you?",
        "Wer bist du?"
      ],
      [
        "This is Paul.",
        "Das ist Paul."
      ],
      [
        "Nice to meet you.",
        "Freut mich."
      ],
      [
        "My name is Sam.",
        "Ich heisse Sam."
      ],
      [
        "What is your name, please?",
        "Wie heissen Sie?"
      ],
      [
        "I am new.",
        "Ich bin neu."
      ]
    ],
    "dialogue": [
      "A: What is your name?",
      "B: My name is Lea. And you?",
      "A: My name is Tom.",
      "B: Nice to meet you, Tom!"
    ],
    "pronunciation": "Practise /neɪm/ in name.",
    "reading": "Lea is new in class. She meets Tom and asks his name. Tom says: My name is Tom. Lea says: Nice to meet you!",
    "speaking": "Introduce yourself and ask a partner for their name.",
    "writing": "Write four lines. Model: What is your name? – My name is Lea. – I am Tom. – Nice to meet you!",
    "exercises": [
      [
        "Ich heisse Lea.",
        "My name is Lea.",
        "I am Anna."
      ],
      [
        "Wie heisst du?",
        "What is your name?",
        "Who are you?"
      ],
      [
        "Mein Name ist Tom.",
        "My name is Tom.",
        "This is Paul."
      ],
      [
        "Ich bin Anna.",
        "I am Anna.",
        "Nice to meet you."
      ],
      [
        "Wer bist du?",
        "Who are you?",
        "My name is Sam."
      ],
      [
        "Das ist Paul.",
        "This is Paul.",
        "What is your name, please?"
      ],
      [
        "Freut mich.",
        "Nice to meet you.",
        "I am new."
      ],
      [
        "Ich heisse Sam.",
        "My name is Sam.",
        "My name is Lea."
      ],
      [
        "Wie heissen Sie?",
        "What is your name, please?",
        "What is your name?"
      ],
      [
        "Ich bin neu.",
        "I am new.",
        "My name is Tom."
      ],
      [
        "My name is Lea.",
        "Ich heisse Lea.",
        "Wer bist du?"
      ],
      [
        "What is your name?",
        "Wie heisst du?",
        "Das ist Paul."
      ],
      [
        "My name is Tom.",
        "Mein Name ist Tom.",
        "Freut mich."
      ],
      [
        "I am Anna.",
        "Ich bin Anna.",
        "Ich heisse Sam."
      ],
      [
        "Who are you?",
        "Wer bist du?",
        "Wie heissen Sie?"
      ],
      [
        "This is Paul.",
        "Das ist Paul.",
        "Ich bin neu."
      ],
      [
        "Nice to meet you.",
        "Freut mich.",
        "Ich heisse Lea."
      ],
      [
        "My name is Sam.",
        "Ich heisse Sam.",
        "Wie heisst du?"
      ],
      [
        "What is your name, please?",
        "Wie heissen Sie?",
        "Mein Name ist Tom."
      ],
      [
        "I am new.",
        "Ich bin neu.",
        "Ich bin Anna."
      ]
    ]
  },
  {
    "id": "a1-fr-02",
    "course": "fr",
    "title": "Se présenter",
    "theory": "Le verbe pronominal s’appeler sert à donner son nom. Le pronom change selon le sujet : je m’appelle, tu t’appelles, il s’appelle.",
    "grammar": [
      "je m’appelle · tu t’appelles · il/elle s’appelle",
      "nous nous appelons · vous vous appelez · ils/elles s’appellent",
      "Comment vous appelez-vous ? – Je m’appelle Lea."
    ],
    "vocabulary": [
      [
        "Je m’appelle Lea.",
        "Ich heisse Lea."
      ],
      [
        "Comment tu t’appelles ?",
        "Wie heisst du?"
      ],
      [
        "Mon nom est Tom.",
        "Mein Name ist Tom."
      ],
      [
        "Je suis Anna.",
        "Ich bin Anna."
      ],
      [
        "Qui es-tu ?",
        "Wer bist du?"
      ],
      [
        "C’est Paul.",
        "Das ist Paul."
      ],
      [
        "Enchanté.",
        "Freut mich."
      ],
      [
        "Je m’appelle Sam.",
        "Ich heisse Sam."
      ],
      [
        "Comment vous appelez-vous ?",
        "Wie heissen Sie?"
      ],
      [
        "Je suis nouveau.",
        "Ich bin neu."
      ]
    ],
    "dialogue": [
      "A: Comment tu t’appelles ?",
      "B: Je m’appelle Lea. Et toi ?",
      "A: Je m’appelle Tom.",
      "B: Enchantée, Tom !"
    ],
    "pronunciation": "Dans appelle, prononce /a.pɛl/.",
    "reading": "Lea est nouvelle dans le cours. Elle rencontre Tom. Elle demande : Comment tu t’appelles ? Tom répond : Je m’appelle Tom.",
    "speaking": "Présente-toi et demande son nom à une autre personne avec tu, puis avec vous.",
    "writing": "Écris quatre répliques. Modèle : Comment tu t’appelles ? – Je m’appelle Lea. – Moi, c’est Tom. – Enchantée !",
    "exercises": [
      [
        "Ich heisse Lea.",
        "Je m’appelle Lea.",
        "Je suis Anna."
      ],
      [
        "Wie heisst du?",
        "Comment tu t’appelles ?",
        "Qui es-tu ?"
      ],
      [
        "Mein Name ist Tom.",
        "Mon nom est Tom.",
        "C’est Paul."
      ],
      [
        "Ich bin Anna.",
        "Je suis Anna.",
        "Enchanté."
      ],
      [
        "Wer bist du?",
        "Qui es-tu ?",
        "Je m’appelle Sam."
      ],
      [
        "Das ist Paul.",
        "C’est Paul.",
        "Comment vous appelez-vous ?"
      ],
      [
        "Freut mich.",
        "Enchanté.",
        "Je suis nouveau."
      ],
      [
        "Ich heisse Sam.",
        "Je m’appelle Sam.",
        "Je m’appelle Lea."
      ],
      [
        "Wie heissen Sie?",
        "Comment vous appelez-vous ?",
        "Comment tu t’appelles ?"
      ],
      [
        "Ich bin neu.",
        "Je suis nouveau.",
        "Mon nom est Tom."
      ],
      [
        "Je m’appelle Lea.",
        "Ich heisse Lea.",
        "Wer bist du?"
      ],
      [
        "Comment tu t’appelles ?",
        "Wie heisst du?",
        "Das ist Paul."
      ],
      [
        "Mon nom est Tom.",
        "Mein Name ist Tom.",
        "Freut mich."
      ],
      [
        "Je suis Anna.",
        "Ich bin Anna.",
        "Ich heisse Sam."
      ],
      [
        "Qui es-tu ?",
        "Wer bist du?",
        "Wie heissen Sie?"
      ],
      [
        "C’est Paul.",
        "Das ist Paul.",
        "Ich bin neu."
      ],
      [
        "Enchanté.",
        "Freut mich.",
        "Ich heisse Lea."
      ],
      [
        "Je m’appelle Sam.",
        "Ich heisse Sam.",
        "Wie heisst du?"
      ],
      [
        "Comment vous appelez-vous ?",
        "Wie heissen Sie?",
        "Mein Name ist Tom."
      ],
      [
        "Je suis nouveau.",
        "Ich bin neu.",
        "Ich bin Anna."
      ]
    ]
  },
  {
    "id": "a1-de-03",
    "course": "de",
    "title": "Herkunft und Wohnort",
    "theory": "Herkunft und Wohnort sind nicht dasselbe. Mit kommen aus sagst du, woher du kommst. Mit wohnen in sagst du, wo du lebst. In der Grammatik-Masterclass lernst du die Verbendungen, die Satzstellung und die Ortsangaben Schritt für Schritt.",
    "grammar": [
      "kommen: ich komme, du kommst, er/sie/es kommt, wir kommen, ihr kommt, sie/Sie kommen.",
      "wohnen: ich wohne, du wohnst, er/sie/es wohnt, wir wohnen, ihr wohnt, sie/Sie wohnen.",
      "Woher? → aus Eritrea / aus der Schweiz. Wo? → in Bern / in der Schweiz."
    ],
    "vocabulary": [
      [
        "Ich komme aus Eritrea.",
        "I come from Eritrea."
      ],
      [
        "Ich wohne in Bern.",
        "I live in Bern."
      ],
      [
        "Wo wohnst du?",
        "Where do you live?"
      ],
      [
        "Woher kommst du?",
        "Where are you from?"
      ],
      [
        "Sie wohnt in Paris.",
        "She lives in Paris."
      ],
      [
        "Er kommt aus Kanada.",
        "He comes from Canada."
      ],
      [
        "Wir wohnen in der Schweiz.",
        "We live in Switzerland."
      ],
      [
        "Ich komme aus Italien.",
        "I come from Italy."
      ],
      [
        "Wohnst du in Genf?",
        "Do you live in Geneva?"
      ],
      [
        "Ja, ich wohne hier.",
        "Yes, I live here."
      ]
    ],
    "dialogue": [
      "A: Woher kommst du?",
      "B: Ich komme aus Eritrea. Und du?",
      "A: Ich komme aus Italien. Wo wohnst du?",
      "B: Ich wohne in Bern."
    ],
    "pronunciation": "Übe das lange o in wohne.",
    "reading": "Sara kommt aus Eritrea. Sie wohnt in Bern. Ihr Freund Paul kommt aus Frankreich. Er wohnt in Paris.",
    "speaking": "Nenne dein Herkunftsland und deinen Wohnort. Frage danach eine andere Person.",
    "writing": "Schreibe drei Sätze über dich. Muster: Ich komme aus Eritrea. Ich wohne in Bern. Und wo wohnst du?",
    "exercises": [
      [
        "I come from Eritrea.",
        "Ich komme aus Eritrea.",
        "Woher kommst du?"
      ],
      [
        "I live in Bern.",
        "Ich wohne in Bern.",
        "Sie wohnt in Paris."
      ],
      [
        "Where do you live?",
        "Wo wohnst du?",
        "Er kommt aus Kanada."
      ],
      [
        "Where are you from?",
        "Woher kommst du?",
        "Wir wohnen in der Schweiz."
      ],
      [
        "She lives in Paris.",
        "Sie wohnt in Paris.",
        "Ich komme aus Italien."
      ],
      [
        "He comes from Canada.",
        "Er kommt aus Kanada.",
        "Wohnst du in Genf?"
      ],
      [
        "We live in Switzerland.",
        "Wir wohnen in der Schweiz.",
        "Ja, ich wohne hier."
      ],
      [
        "I come from Italy.",
        "Ich komme aus Italien.",
        "Ich komme aus Eritrea."
      ],
      [
        "Do you live in Geneva?",
        "Wohnst du in Genf?",
        "Ich wohne in Bern."
      ],
      [
        "Yes, I live here.",
        "Ja, ich wohne hier.",
        "Wo wohnst du?"
      ],
      [
        "Ich komme aus Eritrea.",
        "I come from Eritrea.",
        "She lives in Paris."
      ],
      [
        "Ich wohne in Bern.",
        "I live in Bern.",
        "He comes from Canada."
      ],
      [
        "Wo wohnst du?",
        "Where do you live?",
        "We live in Switzerland."
      ],
      [
        "Woher kommst du?",
        "Where are you from?",
        "I come from Italy."
      ],
      [
        "Sie wohnt in Paris.",
        "She lives in Paris.",
        "Do you live in Geneva?"
      ],
      [
        "Er kommt aus Kanada.",
        "He comes from Canada.",
        "Yes, I live here."
      ],
      [
        "Wir wohnen in der Schweiz.",
        "We live in Switzerland.",
        "I come from Eritrea."
      ],
      [
        "Ich komme aus Italien.",
        "I come from Italy.",
        "I live in Bern."
      ],
      [
        "Wohnst du in Genf?",
        "Do you live in Geneva?",
        "Where do you live?"
      ],
      [
        "Ja, ich wohne hier.",
        "Yes, I live here.",
        "Where are you from?"
      ]
    ]
  },
  {
    "id": "a1-en-03",
    "course": "en",
    "title": "Origins and home",
    "theory": "Use from for origin and in for a town or country where someone lives. Add -s to live with he, she or it. In questions, use do or does followed by live.",
    "grammar": [
      "I live, she lives; where do you live?",
      "I come from Eritrea.",
      "I live in Bern."
    ],
    "vocabulary": [
      [
        "I come from Eritrea.",
        "Ich komme aus Eritrea."
      ],
      [
        "I live in Bern.",
        "Ich wohne in Bern."
      ],
      [
        "Where do you live?",
        "Wo wohnst du?"
      ],
      [
        "Where are you from?",
        "Woher kommst du?"
      ],
      [
        "She lives in Paris.",
        "Sie wohnt in Paris."
      ],
      [
        "He comes from Canada.",
        "Er kommt aus Kanada."
      ],
      [
        "We live in Switzerland.",
        "Wir wohnen in der Schweiz."
      ],
      [
        "I come from Italy.",
        "Ich komme aus Italien."
      ],
      [
        "Do you live in Geneva?",
        "Wohnst du in Genf?"
      ],
      [
        "Yes, I live here.",
        "Ja, ich wohne hier."
      ]
    ],
    "dialogue": [
      "A: Where are you from?",
      "B: I come from Eritrea. And you?",
      "A: I come from Italy. Where do you live?",
      "B: I live in Bern."
    ],
    "pronunciation": "Practise the /w/ in where.",
    "reading": "Sara comes from Eritrea. She lives in Bern. Paul comes from France. He lives in Paris.",
    "speaking": "Say where you come from and where you live. Ask a partner the same questions.",
    "writing": "Write three sentences. Model: I come from Eritrea. I live in Bern. Where do you live?",
    "exercises": [
      [
        "Ich komme aus Eritrea.",
        "I come from Eritrea.",
        "Where are you from?"
      ],
      [
        "Ich wohne in Bern.",
        "I live in Bern.",
        "She lives in Paris."
      ],
      [
        "Wo wohnst du?",
        "Where do you live?",
        "He comes from Canada."
      ],
      [
        "Woher kommst du?",
        "Where are you from?",
        "We live in Switzerland."
      ],
      [
        "Sie wohnt in Paris.",
        "She lives in Paris.",
        "I come from Italy."
      ],
      [
        "Er kommt aus Kanada.",
        "He comes from Canada.",
        "Do you live in Geneva?"
      ],
      [
        "Wir wohnen in der Schweiz.",
        "We live in Switzerland.",
        "Yes, I live here."
      ],
      [
        "Ich komme aus Italien.",
        "I come from Italy.",
        "I come from Eritrea."
      ],
      [
        "Wohnst du in Genf?",
        "Do you live in Geneva?",
        "I live in Bern."
      ],
      [
        "Ja, ich wohne hier.",
        "Yes, I live here.",
        "Where do you live?"
      ],
      [
        "I come from Eritrea.",
        "Ich komme aus Eritrea.",
        "Sie wohnt in Paris."
      ],
      [
        "I live in Bern.",
        "Ich wohne in Bern.",
        "Er kommt aus Kanada."
      ],
      [
        "Where do you live?",
        "Wo wohnst du?",
        "Wir wohnen in der Schweiz."
      ],
      [
        "Where are you from?",
        "Woher kommst du?",
        "Ich komme aus Italien."
      ],
      [
        "She lives in Paris.",
        "Sie wohnt in Paris.",
        "Wohnst du in Genf?"
      ],
      [
        "He comes from Canada.",
        "Er kommt aus Kanada.",
        "Ja, ich wohne hier."
      ],
      [
        "We live in Switzerland.",
        "Wir wohnen in der Schweiz.",
        "Ich komme aus Eritrea."
      ],
      [
        "I come from Italy.",
        "Ich komme aus Italien.",
        "Ich wohne in Bern."
      ],
      [
        "Do you live in Geneva?",
        "Wohnst du in Genf?",
        "Wo wohnst du?"
      ],
      [
        "Yes, I live here.",
        "Ja, ich wohne hier.",
        "Woher kommst du?"
      ]
    ]
  },
  {
    "id": "a1-fr-03",
    "course": "fr",
    "title": "Origine et domicile",
    "theory": "Pour indiquer une ville, utilise à : à Berne. Pour l’origine, utilise de, d’ ou du selon le nom du pays : de France, d’Érythrée, du Canada.",
    "grammar": [
      "j’habite à + ville; je viens de/d’/du",
      "Je viens d’Érythrée.",
      "J’habite à Berne."
    ],
    "vocabulary": [
      [
        "Je viens d’Érythrée.",
        "Ich komme aus Eritrea."
      ],
      [
        "J’habite à Berne.",
        "Ich wohne in Bern."
      ],
      [
        "Où habites-tu ?",
        "Wo wohnst du?"
      ],
      [
        "D’où viens-tu ?",
        "Woher kommst du?"
      ],
      [
        "Elle habite à Paris.",
        "Sie wohnt in Paris."
      ],
      [
        "Il vient du Canada.",
        "Er kommt aus Kanada."
      ],
      [
        "Nous habitons en Suisse.",
        "Wir wohnen in der Schweiz."
      ],
      [
        "Je viens d’Italie.",
        "Ich komme aus Italien."
      ],
      [
        "Tu habites à Genève ?",
        "Wohnst du in Genf?"
      ],
      [
        "Oui, j’habite ici.",
        "Ja, ich wohne hier."
      ]
    ],
    "dialogue": [
      "A: D’où viens-tu ?",
      "B: Je viens d’Érythrée. Et toi ?",
      "A: Je viens d’Italie. Où habites-tu ?",
      "B: J’habite à Berne."
    ],
    "pronunciation": "Dans viens, prononce la voyelle nasale /ɛ̃/.",
    "reading": "Sara vient d’Érythrée. Elle habite à Berne. Paul vient de France. Il habite à Paris.",
    "speaking": "Dis d’où tu viens et où tu habites. Pose les mêmes questions à une autre personne.",
    "writing": "Écris trois phrases. Modèle : Je viens d’Érythrée. J’habite à Berne. Et toi ?",
    "exercises": [
      [
        "Ich komme aus Eritrea.",
        "Je viens d’Érythrée.",
        "D’où viens-tu ?"
      ],
      [
        "Ich wohne in Bern.",
        "J’habite à Berne.",
        "Elle habite à Paris."
      ],
      [
        "Wo wohnst du?",
        "Où habites-tu ?",
        "Il vient du Canada."
      ],
      [
        "Woher kommst du?",
        "D’où viens-tu ?",
        "Nous habitons en Suisse."
      ],
      [
        "Sie wohnt in Paris.",
        "Elle habite à Paris.",
        "Je viens d’Italie."
      ],
      [
        "Er kommt aus Kanada.",
        "Il vient du Canada.",
        "Tu habites à Genève ?"
      ],
      [
        "Wir wohnen in der Schweiz.",
        "Nous habitons en Suisse.",
        "Oui, j’habite ici."
      ],
      [
        "Ich komme aus Italien.",
        "Je viens d’Italie.",
        "Je viens d’Érythrée."
      ],
      [
        "Wohnst du in Genf?",
        "Tu habites à Genève ?",
        "J’habite à Berne."
      ],
      [
        "Ja, ich wohne hier.",
        "Oui, j’habite ici.",
        "Où habites-tu ?"
      ],
      [
        "Je viens d’Érythrée.",
        "Ich komme aus Eritrea.",
        "Sie wohnt in Paris."
      ],
      [
        "J’habite à Berne.",
        "Ich wohne in Bern.",
        "Er kommt aus Kanada."
      ],
      [
        "Où habites-tu ?",
        "Wo wohnst du?",
        "Wir wohnen in der Schweiz."
      ],
      [
        "D’où viens-tu ?",
        "Woher kommst du?",
        "Ich komme aus Italien."
      ],
      [
        "Elle habite à Paris.",
        "Sie wohnt in Paris.",
        "Wohnst du in Genf?"
      ],
      [
        "Il vient du Canada.",
        "Er kommt aus Kanada.",
        "Ja, ich wohne hier."
      ],
      [
        "Nous habitons en Suisse.",
        "Wir wohnen in der Schweiz.",
        "Ich komme aus Eritrea."
      ],
      [
        "Je viens d’Italie.",
        "Ich komme aus Italien.",
        "Ich wohne in Bern."
      ],
      [
        "Tu habites à Genève ?",
        "Wohnst du in Genf?",
        "Wo wohnst du?"
      ],
      [
        "Oui, j’habite ici.",
        "Ja, ich wohne hier.",
        "Woher kommst du?"
      ]
    ]
  },
  {
    "id": "a1-de-04",
    "course": "de",
    "title": "Alphabet und Buchstabieren",
    "theory": "Beim Buchstabieren sprichst du jeden Buchstaben einzeln aus. Mit bitte und der höflichen Verbform kannst du um Hilfe bitten: Bitte buchstabieren Sie Ihren Namen.",
    "grammar": [
      "Wie + Verb + Subjekt?; Bitte + Imperativ",
      "Wie schreibt man das?",
      "Bitte buchstabieren Sie."
    ],
    "vocabulary": [
      [
        "Wie schreibt man das?",
        "How do you spell that?"
      ],
      [
        "Bitte buchstabieren Sie.",
        "Please spell it."
      ],
      [
        "Mein Name ist Mia.",
        "My name is Mia."
      ],
      [
        "M wie Maria.",
        "M as in Maria."
      ],
      [
        "A wie Anna.",
        "A as in Anna."
      ],
      [
        "Noch einmal, bitte.",
        "Again, please."
      ],
      [
        "Langsam, bitte.",
        "Slowly, please."
      ],
      [
        "Ich verstehe nicht.",
        "I do not understand."
      ],
      [
        "Ist das richtig?",
        "Is that correct?"
      ],
      [
        "Ja, genau.",
        "Yes, exactly."
      ]
    ],
    "dialogue": [
      "A: Wie heisst du?",
      "B: Ich heisse Lea.",
      "A: Kannst du das buchstabieren?",
      "B: Ja, L-E-A."
    ],
    "pronunciation": "Übe A, E, I, O, U laut.",
    "reading": "Mia meldet sich für einen Kurs an. Die Mitarbeiterin fragt nach ihrem Namen. Mia buchstabiert: M-I-A. Die Mitarbeiterin bedankt sich.",
    "speaking": "Buchstabiere deinen Vor- und Nachnamen. Bitte jemanden, seinen Namen zu wiederholen.",
    "writing": "Schreibe einen Anmeldedialog. Muster: Wie schreibt man das? – M-I-A. – Vielen Dank!",
    "exercises": [
      [
        "How do you spell that?",
        "Wie schreibt man das?",
        "M wie Maria."
      ],
      [
        "Please spell it.",
        "Bitte buchstabieren Sie.",
        "A wie Anna."
      ],
      [
        "My name is Mia.",
        "Mein Name ist Mia.",
        "Noch einmal, bitte."
      ],
      [
        "M as in Maria.",
        "M wie Maria.",
        "Langsam, bitte."
      ],
      [
        "A as in Anna.",
        "A wie Anna.",
        "Ich verstehe nicht."
      ],
      [
        "Again, please.",
        "Noch einmal, bitte.",
        "Ist das richtig?"
      ],
      [
        "Slowly, please.",
        "Langsam, bitte.",
        "Ja, genau."
      ],
      [
        "I do not understand.",
        "Ich verstehe nicht.",
        "Wie schreibt man das?"
      ],
      [
        "Is that correct?",
        "Ist das richtig?",
        "Bitte buchstabieren Sie."
      ],
      [
        "Yes, exactly.",
        "Ja, genau.",
        "Mein Name ist Mia."
      ],
      [
        "Wie schreibt man das?",
        "How do you spell that?",
        "A as in Anna."
      ],
      [
        "Bitte buchstabieren Sie.",
        "Please spell it.",
        "Again, please."
      ],
      [
        "Mein Name ist Mia.",
        "My name is Mia.",
        "Slowly, please."
      ],
      [
        "M wie Maria.",
        "M as in Maria.",
        "I do not understand."
      ],
      [
        "A wie Anna.",
        "A as in Anna.",
        "Is that correct?"
      ],
      [
        "Noch einmal, bitte.",
        "Again, please.",
        "Yes, exactly."
      ],
      [
        "Langsam, bitte.",
        "Slowly, please.",
        "How do you spell that?"
      ],
      [
        "Ich verstehe nicht.",
        "I do not understand.",
        "Please spell it."
      ],
      [
        "Ist das richtig?",
        "Is that correct?",
        "My name is Mia."
      ],
      [
        "Ja, genau.",
        "Yes, exactly.",
        "M as in Maria."
      ]
    ]
  },
  {
    "id": "a1-en-04",
    "course": "en",
    "title": "Alphabet and spelling",
    "theory": "To spell a name, say each letter separately. Use How do you spell …? to ask for spelling. Please makes a request more polite.",
    "grammar": [
      "How do you spell …?; Please + verb",
      "How do you spell that?",
      "Please spell it."
    ],
    "vocabulary": [
      [
        "How do you spell that?",
        "Wie schreibt man das?"
      ],
      [
        "Please spell it.",
        "Bitte buchstabieren Sie."
      ],
      [
        "My name is Mia.",
        "Mein Name ist Mia."
      ],
      [
        "M as in Maria.",
        "M wie Maria."
      ],
      [
        "A as in Anna.",
        "A wie Anna."
      ],
      [
        "Again, please.",
        "Noch einmal, bitte."
      ],
      [
        "Slowly, please.",
        "Langsam, bitte."
      ],
      [
        "I do not understand.",
        "Ich verstehe nicht."
      ],
      [
        "Is that correct?",
        "Ist das richtig?"
      ],
      [
        "Yes, exactly.",
        "Ja, genau."
      ]
    ],
    "dialogue": [
      "A: What is your name?",
      "B: My name is Lea.",
      "A: Can you spell that?",
      "B: Yes, L-E-A."
    ],
    "pronunciation": "Practise A /eɪ/, E /iː/, I /aɪ/.",
    "reading": "Mia joins a class. The teacher asks for her name. Mia spells it: M-I-A. The teacher says thank you.",
    "speaking": "Spell your first and last names. Ask a partner to repeat their name.",
    "writing": "Write a short registration dialogue. Model: How do you spell that? – M-I-A. – Thank you!",
    "exercises": [
      [
        "Wie schreibt man das?",
        "How do you spell that?",
        "M as in Maria."
      ],
      [
        "Bitte buchstabieren Sie.",
        "Please spell it.",
        "A as in Anna."
      ],
      [
        "Mein Name ist Mia.",
        "My name is Mia.",
        "Again, please."
      ],
      [
        "M wie Maria.",
        "M as in Maria.",
        "Slowly, please."
      ],
      [
        "A wie Anna.",
        "A as in Anna.",
        "I do not understand."
      ],
      [
        "Noch einmal, bitte.",
        "Again, please.",
        "Is that correct?"
      ],
      [
        "Langsam, bitte.",
        "Slowly, please.",
        "Yes, exactly."
      ],
      [
        "Ich verstehe nicht.",
        "I do not understand.",
        "How do you spell that?"
      ],
      [
        "Ist das richtig?",
        "Is that correct?",
        "Please spell it."
      ],
      [
        "Ja, genau.",
        "Yes, exactly.",
        "My name is Mia."
      ],
      [
        "How do you spell that?",
        "Wie schreibt man das?",
        "A wie Anna."
      ],
      [
        "Please spell it.",
        "Bitte buchstabieren Sie.",
        "Noch einmal, bitte."
      ],
      [
        "My name is Mia.",
        "Mein Name ist Mia.",
        "Langsam, bitte."
      ],
      [
        "M as in Maria.",
        "M wie Maria.",
        "Ich verstehe nicht."
      ],
      [
        "A as in Anna.",
        "A wie Anna.",
        "Ist das richtig?"
      ],
      [
        "Again, please.",
        "Noch einmal, bitte.",
        "Ja, genau."
      ],
      [
        "Slowly, please.",
        "Langsam, bitte.",
        "Wie schreibt man das?"
      ],
      [
        "I do not understand.",
        "Ich verstehe nicht.",
        "Bitte buchstabieren Sie."
      ],
      [
        "Is that correct?",
        "Ist das richtig?",
        "Mein Name ist Mia."
      ],
      [
        "Yes, exactly.",
        "Ja, genau.",
        "M wie Maria."
      ]
    ]
  },
  {
    "id": "a1-fr-04",
    "course": "fr",
    "title": "Alphabet et épellation",
    "theory": "Pour épeler un nom, prononce chaque lettre séparément. Pour demander poliment, utilise vous et s’il vous plaît : Épelez votre nom, s’il vous plaît.",
    "grammar": [
      "Comment ça s’écrit ?; impératif : épelez",
      "Comment ça s’écrit ?",
      "Épelez, s’il vous plaît."
    ],
    "vocabulary": [
      [
        "Comment ça s’écrit ?",
        "Wie schreibt man das?"
      ],
      [
        "Épelez, s’il vous plaît.",
        "Bitte buchstabieren Sie."
      ],
      [
        "Je m’appelle Mia.",
        "Mein Name ist Mia."
      ],
      [
        "M comme Maria.",
        "M wie Maria."
      ],
      [
        "A comme Anna.",
        "A wie Anna."
      ],
      [
        "Encore une fois, s’il vous plaît.",
        "Noch einmal, bitte."
      ],
      [
        "Lentement, s’il vous plaît.",
        "Langsam, bitte."
      ],
      [
        "Je ne comprends pas.",
        "Ich verstehe nicht."
      ],
      [
        "C’est correct ?",
        "Ist das richtig?"
      ],
      [
        "Oui, exactement.",
        "Ja, genau."
      ]
    ],
    "dialogue": [
      "A: Comment tu t’appelles ?",
      "B: Je m’appelle Lea.",
      "A: Tu peux épeler ton prénom ?",
      "B: Oui, L-E-A."
    ],
    "pronunciation": "Écoute A /a/, E /ə/, I /i/.",
    "reading": "Mia s’inscrit à un cours. Le professeur demande son nom. Mia épelle : M-I-A. Le professeur dit merci.",
    "speaking": "Épelle ton prénom et ton nom. Demande à une autre personne de répéter son nom.",
    "writing": "Écris un dialogue. Modèle : Comment ça s’écrit ? – M-I-A. – Merci !",
    "exercises": [
      [
        "Wie schreibt man das?",
        "Comment ça s’écrit ?",
        "M comme Maria."
      ],
      [
        "Bitte buchstabieren Sie.",
        "Épelez, s’il vous plaît.",
        "A comme Anna."
      ],
      [
        "Mein Name ist Mia.",
        "Je m’appelle Mia.",
        "Encore une fois, s’il vous plaît."
      ],
      [
        "M wie Maria.",
        "M comme Maria.",
        "Lentement, s’il vous plaît."
      ],
      [
        "A wie Anna.",
        "A comme Anna.",
        "Je ne comprends pas."
      ],
      [
        "Noch einmal, bitte.",
        "Encore une fois, s’il vous plaît.",
        "C’est correct ?"
      ],
      [
        "Langsam, bitte.",
        "Lentement, s’il vous plaît.",
        "Oui, exactement."
      ],
      [
        "Ich verstehe nicht.",
        "Je ne comprends pas.",
        "Comment ça s’écrit ?"
      ],
      [
        "Ist das richtig?",
        "C’est correct ?",
        "Épelez, s’il vous plaît."
      ],
      [
        "Ja, genau.",
        "Oui, exactement.",
        "Je m’appelle Mia."
      ],
      [
        "Comment ça s’écrit ?",
        "Wie schreibt man das?",
        "A wie Anna."
      ],
      [
        "Épelez, s’il vous plaît.",
        "Bitte buchstabieren Sie.",
        "Noch einmal, bitte."
      ],
      [
        "Je m’appelle Mia.",
        "Mein Name ist Mia.",
        "Langsam, bitte."
      ],
      [
        "M comme Maria.",
        "M wie Maria.",
        "Ich verstehe nicht."
      ],
      [
        "A comme Anna.",
        "A wie Anna.",
        "Ist das richtig?"
      ],
      [
        "Encore une fois, s’il vous plaît.",
        "Noch einmal, bitte.",
        "Ja, genau."
      ],
      [
        "Lentement, s’il vous plaît.",
        "Langsam, bitte.",
        "Wie schreibt man das?"
      ],
      [
        "Je ne comprends pas.",
        "Ich verstehe nicht.",
        "Bitte buchstabieren Sie."
      ],
      [
        "C’est correct ?",
        "Ist das richtig?",
        "Mein Name ist Mia."
      ],
      [
        "Oui, exactement.",
        "Ja, genau.",
        "M wie Maria."
      ]
    ]
  },
  {
    "id": "a1-de-05",
    "course": "de",
    "title": "Zahlen und Alter",
    "theory": "Für das Alter verwendest du sein: Ich bin zehn Jahre alt. Jahre alt kann bei einer klaren Altersangabe entfallen. Die Zahlen dreizehn bis neunzehn enden auf -zehn; sechzehn und siebzehn haben verkürzte Formen.",
    "grammar": [
      "Ich bin … Jahre alt.",
      "Ich bin zehn Jahre alt.",
      "Sie ist zwölf."
    ],
    "vocabulary": [
      [
        "Ich bin zehn Jahre alt.",
        "I am ten years old."
      ],
      [
        "Sie ist zwölf.",
        "She is twelve."
      ],
      [
        "Er ist zwanzig.",
        "He is twenty."
      ],
      [
        "Wie alt bist du?",
        "How old are you?"
      ],
      [
        "Ich bin achtzehn.",
        "I am eighteen."
      ],
      [
        "Meine Nummer ist null.",
        "My number is zero."
      ],
      [
        "Das sind drei Bücher.",
        "These are three books."
      ],
      [
        "Ich habe zwei Kinder.",
        "I have two children."
      ],
      [
        "Wir sind vier.",
        "There are four of us."
      ],
      [
        "Das kostet fünf Franken.",
        "That costs five francs."
      ]
    ],
    "dialogue": [
      "A: Wie alt bist du?",
      "B: Ich bin zwanzig Jahre alt. Und du?",
      "A: Ich bin einundzwanzig.",
      "B: Dann bist du ein Jahr älter."
    ],
    "pronunciation": "Übe zwölf und zwanzig.",
    "reading": "Lena ist zehn Jahre alt. Ihr Bruder ist zwölf. Ihre Schwester ist achtzehn. Heute hat Lena Geburtstag.",
    "speaking": "Zähle von null bis zwanzig und frage zwei Personen nach ihrem Alter.",
    "writing": "Schreibe drei Altersangaben. Muster: Ich bin zwanzig Jahre alt. Mein Bruder ist zwölf. Wie alt bist du?",
    "exercises": [
      [
        "I am ten years old.",
        "Ich bin zehn Jahre alt.",
        "Wie alt bist du?"
      ],
      [
        "She is twelve.",
        "Sie ist zwölf.",
        "Ich bin achtzehn."
      ],
      [
        "He is twenty.",
        "Er ist zwanzig.",
        "Meine Nummer ist null."
      ],
      [
        "How old are you?",
        "Wie alt bist du?",
        "Das sind drei Bücher."
      ],
      [
        "I am eighteen.",
        "Ich bin achtzehn.",
        "Ich habe zwei Kinder."
      ],
      [
        "My number is zero.",
        "Meine Nummer ist null.",
        "Wir sind vier."
      ],
      [
        "These are three books.",
        "Das sind drei Bücher.",
        "Das kostet fünf Franken."
      ],
      [
        "I have two children.",
        "Ich habe zwei Kinder.",
        "Ich bin zehn Jahre alt."
      ],
      [
        "There are four of us.",
        "Wir sind vier.",
        "Sie ist zwölf."
      ],
      [
        "That costs five francs.",
        "Das kostet fünf Franken.",
        "Er ist zwanzig."
      ],
      [
        "Ich bin zehn Jahre alt.",
        "I am ten years old.",
        "I am eighteen."
      ],
      [
        "Sie ist zwölf.",
        "She is twelve.",
        "My number is zero."
      ],
      [
        "Er ist zwanzig.",
        "He is twenty.",
        "These are three books."
      ],
      [
        "Wie alt bist du?",
        "How old are you?",
        "I have two children."
      ],
      [
        "Ich bin achtzehn.",
        "I am eighteen.",
        "There are four of us."
      ],
      [
        "Meine Nummer ist null.",
        "My number is zero.",
        "That costs five francs."
      ],
      [
        "Das sind drei Bücher.",
        "These are three books.",
        "I am ten years old."
      ],
      [
        "Ich habe zwei Kinder.",
        "I have two children.",
        "She is twelve."
      ],
      [
        "Wir sind vier.",
        "There are four of us.",
        "He is twenty."
      ],
      [
        "Das kostet fünf Franken.",
        "That costs five francs.",
        "How old are you?"
      ]
    ]
  },
  {
    "id": "a1-en-05",
    "course": "en",
    "title": "Numbers and age",
    "theory": "Use be, not have, to give your age: I am ten years old. You can omit years old when the context is clear. Learn the irregular number forms eleven and twelve.",
    "grammar": [
      "I am … years old.",
      "I am ten years old.",
      "She is twelve."
    ],
    "vocabulary": [
      [
        "I am ten years old.",
        "Ich bin zehn Jahre alt."
      ],
      [
        "She is twelve.",
        "Sie ist zwölf."
      ],
      [
        "He is twenty.",
        "Er ist zwanzig."
      ],
      [
        "How old are you?",
        "Wie alt bist du?"
      ],
      [
        "I am eighteen.",
        "Ich bin achtzehn."
      ],
      [
        "My number is zero.",
        "Meine Nummer ist null."
      ],
      [
        "These are three books.",
        "Das sind drei Bücher."
      ],
      [
        "I have two children.",
        "Ich habe zwei Kinder."
      ],
      [
        "There are four of us.",
        "Wir sind vier."
      ],
      [
        "That costs five francs.",
        "Das kostet fünf Franken."
      ]
    ],
    "dialogue": [
      "A: How old are you?",
      "B: I am twenty. And you?",
      "A: I am twenty-one.",
      "B: You are one year older than me."
    ],
    "pronunciation": "Distinguish thirteen and thirty by stress.",
    "reading": "Lena is ten years old. Her brother is twelve. Her sister is eighteen. Today is Lena’s birthday.",
    "speaking": "Count from zero to twenty and ask a partner their age.",
    "writing": "Write three age statements. Model: I am twenty years old. My brother is twelve. How old are you?",
    "exercises": [
      [
        "Ich bin zehn Jahre alt.",
        "I am ten years old.",
        "How old are you?"
      ],
      [
        "Sie ist zwölf.",
        "She is twelve.",
        "I am eighteen."
      ],
      [
        "Er ist zwanzig.",
        "He is twenty.",
        "My number is zero."
      ],
      [
        "Wie alt bist du?",
        "How old are you?",
        "These are three books."
      ],
      [
        "Ich bin achtzehn.",
        "I am eighteen.",
        "I have two children."
      ],
      [
        "Meine Nummer ist null.",
        "My number is zero.",
        "There are four of us."
      ],
      [
        "Das sind drei Bücher.",
        "These are three books.",
        "That costs five francs."
      ],
      [
        "Ich habe zwei Kinder.",
        "I have two children.",
        "I am ten years old."
      ],
      [
        "Wir sind vier.",
        "There are four of us.",
        "She is twelve."
      ],
      [
        "Das kostet fünf Franken.",
        "That costs five francs.",
        "He is twenty."
      ],
      [
        "I am ten years old.",
        "Ich bin zehn Jahre alt.",
        "Ich bin achtzehn."
      ],
      [
        "She is twelve.",
        "Sie ist zwölf.",
        "Meine Nummer ist null."
      ],
      [
        "He is twenty.",
        "Er ist zwanzig.",
        "Das sind drei Bücher."
      ],
      [
        "How old are you?",
        "Wie alt bist du?",
        "Ich habe zwei Kinder."
      ],
      [
        "I am eighteen.",
        "Ich bin achtzehn.",
        "Wir sind vier."
      ],
      [
        "My number is zero.",
        "Meine Nummer ist null.",
        "Das kostet fünf Franken."
      ],
      [
        "These are three books.",
        "Das sind drei Bücher.",
        "Ich bin zehn Jahre alt."
      ],
      [
        "I have two children.",
        "Ich habe zwei Kinder.",
        "Sie ist zwölf."
      ],
      [
        "There are four of us.",
        "Wir sind vier.",
        "Er ist zwanzig."
      ],
      [
        "That costs five francs.",
        "Das kostet fünf Franken.",
        "Wie alt bist du?"
      ]
    ]
  },
  {
    "id": "a1-fr-05",
    "course": "fr",
    "title": "Nombres et âge",
    "theory": "Pour donner son âge, utilise avoir et non être : j’ai dix ans. Le mot ans est au pluriel à partir de deux. Apprends les formes particulières onze et douze.",
    "grammar": [
      "J’ai … ans (avoir, pas être).",
      "J’ai dix ans.",
      "Elle a douze ans."
    ],
    "vocabulary": [
      [
        "J’ai dix ans.",
        "Ich bin zehn Jahre alt."
      ],
      [
        "Elle a douze ans.",
        "Sie ist zwölf."
      ],
      [
        "Il a vingt ans.",
        "Er ist zwanzig."
      ],
      [
        "Quel âge as-tu ?",
        "Wie alt bist du?"
      ],
      [
        "J’ai dix-huit ans.",
        "Ich bin achtzehn."
      ],
      [
        "Mon numéro est zéro.",
        "Meine Nummer ist null."
      ],
      [
        "Ce sont trois livres.",
        "Das sind drei Bücher."
      ],
      [
        "J’ai deux enfants.",
        "Ich habe zwei Kinder."
      ],
      [
        "Nous sommes quatre.",
        "Wir sind vier."
      ],
      [
        "Ça coûte cinq francs.",
        "Das kostet fünf Franken."
      ]
    ],
    "dialogue": [
      "A: Quel âge as-tu ?",
      "B: J’ai vingt ans. Et toi ?",
      "A: J’ai vingt et un ans.",
      "B: Tu as un an de plus que moi."
    ],
    "pronunciation": "Prononce dix ans avec liaison /z/.",
    "reading": "Lena a dix ans. Son frère a douze ans. Sa sœur a dix-huit ans. Aujourd’hui, c’est son anniversaire.",
    "speaking": "Compte de zéro à vingt et demande son âge à une autre personne.",
    "writing": "Écris trois phrases. Modèle : J’ai vingt ans. Mon frère a douze ans. Quel âge as-tu ?",
    "exercises": [
      [
        "Ich bin zehn Jahre alt.",
        "J’ai dix ans.",
        "Quel âge as-tu ?"
      ],
      [
        "Sie ist zwölf.",
        "Elle a douze ans.",
        "J’ai dix-huit ans."
      ],
      [
        "Er ist zwanzig.",
        "Il a vingt ans.",
        "Mon numéro est zéro."
      ],
      [
        "Wie alt bist du?",
        "Quel âge as-tu ?",
        "Ce sont trois livres."
      ],
      [
        "Ich bin achtzehn.",
        "J’ai dix-huit ans.",
        "J’ai deux enfants."
      ],
      [
        "Meine Nummer ist null.",
        "Mon numéro est zéro.",
        "Nous sommes quatre."
      ],
      [
        "Das sind drei Bücher.",
        "Ce sont trois livres.",
        "Ça coûte cinq francs."
      ],
      [
        "Ich habe zwei Kinder.",
        "J’ai deux enfants.",
        "J’ai dix ans."
      ],
      [
        "Wir sind vier.",
        "Nous sommes quatre.",
        "Elle a douze ans."
      ],
      [
        "Das kostet fünf Franken.",
        "Ça coûte cinq francs.",
        "Il a vingt ans."
      ],
      [
        "J’ai dix ans.",
        "Ich bin zehn Jahre alt.",
        "Ich bin achtzehn."
      ],
      [
        "Elle a douze ans.",
        "Sie ist zwölf.",
        "Meine Nummer ist null."
      ],
      [
        "Il a vingt ans.",
        "Er ist zwanzig.",
        "Das sind drei Bücher."
      ],
      [
        "Quel âge as-tu ?",
        "Wie alt bist du?",
        "Ich habe zwei Kinder."
      ],
      [
        "J’ai dix-huit ans.",
        "Ich bin achtzehn.",
        "Wir sind vier."
      ],
      [
        "Mon numéro est zéro.",
        "Meine Nummer ist null.",
        "Das kostet fünf Franken."
      ],
      [
        "Ce sont trois livres.",
        "Das sind drei Bücher.",
        "Ich bin zehn Jahre alt."
      ],
      [
        "J’ai deux enfants.",
        "Ich habe zwei Kinder.",
        "Sie ist zwölf."
      ],
      [
        "Nous sommes quatre.",
        "Wir sind vier.",
        "Er ist zwanzig."
      ],
      [
        "Ça coûte cinq francs.",
        "Das kostet fünf Franken.",
        "Wie alt bist du?"
      ]
    ]
  },
  {
    "id": "a1-de-06",
    "course": "de",
    "title": "Familie",
    "theory": "Mein steht vor maskulinen und neutralen Nomen im Nominativ, meine vor femininen Nomen und im Plural. Nach haben steht ein Akkusativobjekt: einen Bruder, eine Schwester.",
    "grammar": [
      "mein Vater, meine Mutter; ich habe einen Bruder",
      "Das ist meine Mutter.",
      "Das ist mein Vater."
    ],
    "vocabulary": [
      [
        "Das ist meine Mutter.",
        "This is my mother."
      ],
      [
        "Das ist mein Vater.",
        "This is my father."
      ],
      [
        "Ich habe einen Bruder.",
        "I have a brother."
      ],
      [
        "Sie hat eine Schwester.",
        "She has a sister."
      ],
      [
        "Wir haben zwei Kinder.",
        "We have two children."
      ],
      [
        "Mein Sohn ist klein.",
        "My son is little."
      ],
      [
        "Meine Tochter ist hier.",
        "My daughter is here."
      ],
      [
        "Das sind meine Eltern.",
        "These are my parents."
      ],
      [
        "Hast du Geschwister?",
        "Do you have siblings?"
      ],
      [
        "Ich habe keine Schwester.",
        "I do not have a sister."
      ]
    ],
    "dialogue": [
      "A: Hast du Geschwister?",
      "B: Ja, ich habe einen Bruder. Und du?",
      "A: Ich habe eine Schwester.",
      "B: Wie heisst sie?"
    ],
    "pronunciation": "Übe das ü in Brüder.",
    "reading": "Das ist meine Familie. Ich habe einen Bruder und eine Schwester. Meine Mutter wohnt in Bern. Mein Vater arbeitet dort.",
    "speaking": "Stelle drei Familienmitglieder vor. Verwende mein, meine und ich habe.",
    "writing": "Schreibe vier Sätze über eine Familie. Muster: Das ist meine Mutter. Ich habe einen Bruder.",
    "exercises": [
      [
        "This is my mother.",
        "Das ist meine Mutter.",
        "Sie hat eine Schwester."
      ],
      [
        "This is my father.",
        "Das ist mein Vater.",
        "Wir haben zwei Kinder."
      ],
      [
        "I have a brother.",
        "Ich habe einen Bruder.",
        "Mein Sohn ist klein."
      ],
      [
        "She has a sister.",
        "Sie hat eine Schwester.",
        "Meine Tochter ist hier."
      ],
      [
        "We have two children.",
        "Wir haben zwei Kinder.",
        "Das sind meine Eltern."
      ],
      [
        "My son is little.",
        "Mein Sohn ist klein.",
        "Hast du Geschwister?"
      ],
      [
        "My daughter is here.",
        "Meine Tochter ist hier.",
        "Ich habe keine Schwester."
      ],
      [
        "These are my parents.",
        "Das sind meine Eltern.",
        "Das ist meine Mutter."
      ],
      [
        "Do you have siblings?",
        "Hast du Geschwister?",
        "Das ist mein Vater."
      ],
      [
        "I do not have a sister.",
        "Ich habe keine Schwester.",
        "Ich habe einen Bruder."
      ],
      [
        "Das ist meine Mutter.",
        "This is my mother.",
        "We have two children."
      ],
      [
        "Das ist mein Vater.",
        "This is my father.",
        "My son is little."
      ],
      [
        "Ich habe einen Bruder.",
        "I have a brother.",
        "My daughter is here."
      ],
      [
        "Sie hat eine Schwester.",
        "She has a sister.",
        "These are my parents."
      ],
      [
        "Wir haben zwei Kinder.",
        "We have two children.",
        "Do you have siblings?"
      ],
      [
        "Mein Sohn ist klein.",
        "My son is little.",
        "I do not have a sister."
      ],
      [
        "Meine Tochter ist hier.",
        "My daughter is here.",
        "This is my mother."
      ],
      [
        "Das sind meine Eltern.",
        "These are my parents.",
        "This is my father."
      ],
      [
        "Hast du Geschwister?",
        "Do you have siblings?",
        "I have a brother."
      ],
      [
        "Ich habe keine Schwester.",
        "I do not have a sister.",
        "She has a sister."
      ]
    ]
  },
  {
    "id": "a1-en-06",
    "course": "en",
    "title": "Family",
    "theory": "My and your do not change with the gender or number of a noun. Use have with I, you, we and they, and has with he, she and it.",
    "grammar": [
      "my + noun; I have, she has",
      "This is my mother.",
      "This is my father."
    ],
    "vocabulary": [
      [
        "This is my mother.",
        "Das ist meine Mutter."
      ],
      [
        "This is my father.",
        "Das ist mein Vater."
      ],
      [
        "I have a brother.",
        "Ich habe einen Bruder."
      ],
      [
        "She has a sister.",
        "Sie hat eine Schwester."
      ],
      [
        "We have two children.",
        "Wir haben zwei Kinder."
      ],
      [
        "My son is little.",
        "Mein Sohn ist klein."
      ],
      [
        "My daughter is here.",
        "Meine Tochter ist hier."
      ],
      [
        "These are my parents.",
        "Das sind meine Eltern."
      ],
      [
        "Do you have siblings?",
        "Hast du Geschwister?"
      ],
      [
        "I do not have a sister.",
        "Ich habe keine Schwester."
      ]
    ],
    "dialogue": [
      "A: Do you have any brothers or sisters?",
      "B: Yes, I have a brother. And you?",
      "A: I have a sister.",
      "B: What is her name?"
    ],
    "pronunciation": "Practise /ð/ in mother and father.",
    "reading": "This is my family. I have a brother and a sister. My mother lives in Bern. My father works there.",
    "speaking": "Introduce three family members using my and I have.",
    "writing": "Write four sentences about a family. Model: This is my mother. I have a brother.",
    "exercises": [
      [
        "Das ist meine Mutter.",
        "This is my mother.",
        "She has a sister."
      ],
      [
        "Das ist mein Vater.",
        "This is my father.",
        "We have two children."
      ],
      [
        "Ich habe einen Bruder.",
        "I have a brother.",
        "My son is little."
      ],
      [
        "Sie hat eine Schwester.",
        "She has a sister.",
        "My daughter is here."
      ],
      [
        "Wir haben zwei Kinder.",
        "We have two children.",
        "These are my parents."
      ],
      [
        "Mein Sohn ist klein.",
        "My son is little.",
        "Do you have siblings?"
      ],
      [
        "Meine Tochter ist hier.",
        "My daughter is here.",
        "I do not have a sister."
      ],
      [
        "Das sind meine Eltern.",
        "These are my parents.",
        "This is my mother."
      ],
      [
        "Hast du Geschwister?",
        "Do you have siblings?",
        "This is my father."
      ],
      [
        "Ich habe keine Schwester.",
        "I do not have a sister.",
        "I have a brother."
      ],
      [
        "This is my mother.",
        "Das ist meine Mutter.",
        "Wir haben zwei Kinder."
      ],
      [
        "This is my father.",
        "Das ist mein Vater.",
        "Mein Sohn ist klein."
      ],
      [
        "I have a brother.",
        "Ich habe einen Bruder.",
        "Meine Tochter ist hier."
      ],
      [
        "She has a sister.",
        "Sie hat eine Schwester.",
        "Das sind meine Eltern."
      ],
      [
        "We have two children.",
        "Wir haben zwei Kinder.",
        "Hast du Geschwister?"
      ],
      [
        "My son is little.",
        "Mein Sohn ist klein.",
        "Ich habe keine Schwester."
      ],
      [
        "My daughter is here.",
        "Meine Tochter ist hier.",
        "Das ist meine Mutter."
      ],
      [
        "These are my parents.",
        "Das sind meine Eltern.",
        "Das ist mein Vater."
      ],
      [
        "Do you have siblings?",
        "Hast du Geschwister?",
        "Ich habe einen Bruder."
      ],
      [
        "I do not have a sister.",
        "Ich habe keine Schwester.",
        "Sie hat eine Schwester."
      ]
    ]
  },
  {
    "id": "a1-fr-06",
    "course": "fr",
    "title": "La famille",
    "theory": "Mon accompagne un nom masculin, ma un nom féminin et mes un nom pluriel. Devant un nom féminin commençant par une voyelle ou un h muet, on utilise mon : mon amie.",
    "grammar": [
      "mon père, ma mère, mes parents; j’ai, elle a",
      "C’est ma mère.",
      "C’est mon père."
    ],
    "vocabulary": [
      [
        "C’est ma mère.",
        "Das ist meine Mutter."
      ],
      [
        "C’est mon père.",
        "Das ist mein Vater."
      ],
      [
        "J’ai un frère.",
        "Ich habe einen Bruder."
      ],
      [
        "Elle a une sœur.",
        "Sie hat eine Schwester."
      ],
      [
        "Nous avons deux enfants.",
        "Wir haben zwei Kinder."
      ],
      [
        "Mon fils est petit.",
        "Mein Sohn ist klein."
      ],
      [
        "Ma fille est ici.",
        "Meine Tochter ist hier."
      ],
      [
        "Ce sont mes parents.",
        "Das sind meine Eltern."
      ],
      [
        "Tu as des frères et sœurs ?",
        "Hast du Geschwister?"
      ],
      [
        "Je n’ai pas de sœur.",
        "Ich habe keine Schwester."
      ]
    ],
    "dialogue": [
      "A: Tu as des frères ou des sœurs ?",
      "B: Oui, j’ai un frère. Et toi ?",
      "A: J’ai une sœur.",
      "B: Comment s’appelle-t-elle ?"
    ],
    "pronunciation": "Dans sœur, prononce /sœʁ/.",
    "reading": "Voici ma famille. J’ai un frère et une sœur. Ma mère habite à Berne. Mon père travaille là-bas.",
    "speaking": "Présente trois membres de ta famille avec mon, ma et j’ai.",
    "writing": "Écris quatre phrases. Modèle : C’est ma mère. J’ai un frère.",
    "exercises": [
      [
        "Das ist meine Mutter.",
        "C’est ma mère.",
        "Elle a une sœur."
      ],
      [
        "Das ist mein Vater.",
        "C’est mon père.",
        "Nous avons deux enfants."
      ],
      [
        "Ich habe einen Bruder.",
        "J’ai un frère.",
        "Mon fils est petit."
      ],
      [
        "Sie hat eine Schwester.",
        "Elle a une sœur.",
        "Ma fille est ici."
      ],
      [
        "Wir haben zwei Kinder.",
        "Nous avons deux enfants.",
        "Ce sont mes parents."
      ],
      [
        "Mein Sohn ist klein.",
        "Mon fils est petit.",
        "Tu as des frères et sœurs ?"
      ],
      [
        "Meine Tochter ist hier.",
        "Ma fille est ici.",
        "Je n’ai pas de sœur."
      ],
      [
        "Das sind meine Eltern.",
        "Ce sont mes parents.",
        "C’est ma mère."
      ],
      [
        "Hast du Geschwister?",
        "Tu as des frères et sœurs ?",
        "C’est mon père."
      ],
      [
        "Ich habe keine Schwester.",
        "Je n’ai pas de sœur.",
        "J’ai un frère."
      ],
      [
        "C’est ma mère.",
        "Das ist meine Mutter.",
        "Wir haben zwei Kinder."
      ],
      [
        "C’est mon père.",
        "Das ist mein Vater.",
        "Mein Sohn ist klein."
      ],
      [
        "J’ai un frère.",
        "Ich habe einen Bruder.",
        "Meine Tochter ist hier."
      ],
      [
        "Elle a une sœur.",
        "Sie hat eine Schwester.",
        "Das sind meine Eltern."
      ],
      [
        "Nous avons deux enfants.",
        "Wir haben zwei Kinder.",
        "Hast du Geschwister?"
      ],
      [
        "Mon fils est petit.",
        "Mein Sohn ist klein.",
        "Ich habe keine Schwester."
      ],
      [
        "Ma fille est ici.",
        "Meine Tochter ist hier.",
        "Das ist meine Mutter."
      ],
      [
        "Ce sont mes parents.",
        "Das sind meine Eltern.",
        "Das ist mein Vater."
      ],
      [
        "Tu as des frères et sœurs ?",
        "Hast du Geschwister?",
        "Ich habe einen Bruder."
      ],
      [
        "Je n’ai pas de sœur.",
        "Ich habe keine Schwester.",
        "Sie hat eine Schwester."
      ]
    ]
  },
  {
    "id": "a1-de-07",
    "course": "de",
    "title": "Sprachen und Beruf",
    "theory": "Sprechen hat im Präsens einen Vokalwechsel: du sprichst, er spricht. Arbeiten ist regelmässig, hat aber ein zusätzliches e in du arbeitest und er arbeitet.",
    "grammar": [
      "ich spreche, du sprichst; ich arbeite",
      "Ich spreche Deutsch.",
      "Ich lerne Französisch."
    ],
    "vocabulary": [
      [
        "Ich spreche Deutsch.",
        "I speak German."
      ],
      [
        "Ich lerne Französisch.",
        "I am learning French."
      ],
      [
        "Sprichst du Englisch?",
        "Do you speak English?"
      ],
      [
        "Ich arbeite in Bern.",
        "I work in Bern."
      ],
      [
        "Sie ist Lehrerin.",
        "She is a teacher."
      ],
      [
        "Er ist Koch.",
        "He is a cook."
      ],
      [
        "Wir lernen zusammen.",
        "We learn together."
      ],
      [
        "Ich bin Student.",
        "I am a student."
      ],
      [
        "Ich spreche ein bisschen Französisch.",
        "I speak a little French."
      ],
      [
        "Was machst du beruflich?",
        "What do you do for work?"
      ]
    ],
    "dialogue": [
      "A: Welche Sprachen sprichst du?",
      "B: Ich spreche Deutsch und Englisch.",
      "A: Was machst du beruflich?",
      "B: Ich arbeite in einem Hotel."
    ],
    "pronunciation": "Übe spr- in sprechen als /ʃpʁ/.",
    "reading": "Nina spricht Deutsch und Englisch. Sie lernt Französisch. Sie arbeitet in einer Schule. Ihr Kollege spricht Italienisch.",
    "speaking": "Erzähle, welche Sprachen du sprichst und was du beruflich machst.",
    "writing": "Schreibe vier Sätze über Sprachen und Beruf. Muster: Ich spreche Deutsch. Ich arbeite im Büro.",
    "exercises": [
      [
        "I speak German.",
        "Ich spreche Deutsch.",
        "Ich arbeite in Bern."
      ],
      [
        "I am learning French.",
        "Ich lerne Französisch.",
        "Sie ist Lehrerin."
      ],
      [
        "Do you speak English?",
        "Sprichst du Englisch?",
        "Er ist Koch."
      ],
      [
        "I work in Bern.",
        "Ich arbeite in Bern.",
        "Wir lernen zusammen."
      ],
      [
        "She is a teacher.",
        "Sie ist Lehrerin.",
        "Ich bin Student."
      ],
      [
        "He is a cook.",
        "Er ist Koch.",
        "Ich spreche ein bisschen Französisch."
      ],
      [
        "We learn together.",
        "Wir lernen zusammen.",
        "Was machst du beruflich?"
      ],
      [
        "I am a student.",
        "Ich bin Student.",
        "Ich spreche Deutsch."
      ],
      [
        "I speak a little French.",
        "Ich spreche ein bisschen Französisch.",
        "Ich lerne Französisch."
      ],
      [
        "What do you do for work?",
        "Was machst du beruflich?",
        "Sprichst du Englisch?"
      ],
      [
        "Ich spreche Deutsch.",
        "I speak German.",
        "She is a teacher."
      ],
      [
        "Ich lerne Französisch.",
        "I am learning French.",
        "He is a cook."
      ],
      [
        "Sprichst du Englisch?",
        "Do you speak English?",
        "We learn together."
      ],
      [
        "Ich arbeite in Bern.",
        "I work in Bern.",
        "I am a student."
      ],
      [
        "Sie ist Lehrerin.",
        "She is a teacher.",
        "I speak a little French."
      ],
      [
        "Er ist Koch.",
        "He is a cook.",
        "What do you do for work?"
      ],
      [
        "Wir lernen zusammen.",
        "We learn together.",
        "I speak German."
      ],
      [
        "Ich bin Student.",
        "I am a student.",
        "I am learning French."
      ],
      [
        "Ich spreche ein bisschen Französisch.",
        "I speak a little French.",
        "Do you speak English?"
      ],
      [
        "Was machst du beruflich?",
        "What do you do for work?",
        "I work in Bern."
      ]
    ]
  },
  {
    "id": "a1-en-07",
    "course": "en",
    "title": "Languages and work",
    "theory": "Use the present simple for regular activities. Add -s with he, she or it: she speaks, he works. Use a or an before a singular profession: a teacher, an engineer.",
    "grammar": [
      "I speak, she speaks; I work, he works",
      "I speak German.",
      "I am learning French."
    ],
    "vocabulary": [
      [
        "I speak German.",
        "Ich spreche Deutsch."
      ],
      [
        "I am learning French.",
        "Ich lerne Französisch."
      ],
      [
        "Do you speak English?",
        "Sprichst du Englisch?"
      ],
      [
        "I work in Bern.",
        "Ich arbeite in Bern."
      ],
      [
        "She is a teacher.",
        "Sie ist Lehrerin."
      ],
      [
        "He is a cook.",
        "Er ist Koch."
      ],
      [
        "We learn together.",
        "Wir lernen zusammen."
      ],
      [
        "I am a student.",
        "Ich bin Student."
      ],
      [
        "I speak a little French.",
        "Ich spreche ein bisschen Französisch."
      ],
      [
        "What do you do for work?",
        "Was machst du beruflich?"
      ]
    ],
    "dialogue": [
      "A: What languages do you speak?",
      "B: I speak German and English.",
      "A: What do you do for work?",
      "B: I work in a hotel."
    ],
    "pronunciation": "Practise /w/ in work.",
    "reading": "Nina speaks German and English. She is learning French. She works in a school. Her colleague speaks Italian.",
    "speaking": "Say which languages you speak and what you do for work.",
    "writing": "Write four sentences. Model: I speak German. I work in an office.",
    "exercises": [
      [
        "Ich spreche Deutsch.",
        "I speak German.",
        "I work in Bern."
      ],
      [
        "Ich lerne Französisch.",
        "I am learning French.",
        "She is a teacher."
      ],
      [
        "Sprichst du Englisch?",
        "Do you speak English?",
        "He is a cook."
      ],
      [
        "Ich arbeite in Bern.",
        "I work in Bern.",
        "We learn together."
      ],
      [
        "Sie ist Lehrerin.",
        "She is a teacher.",
        "I am a student."
      ],
      [
        "Er ist Koch.",
        "He is a cook.",
        "I speak a little French."
      ],
      [
        "Wir lernen zusammen.",
        "We learn together.",
        "What do you do for work?"
      ],
      [
        "Ich bin Student.",
        "I am a student.",
        "I speak German."
      ],
      [
        "Ich spreche ein bisschen Französisch.",
        "I speak a little French.",
        "I am learning French."
      ],
      [
        "Was machst du beruflich?",
        "What do you do for work?",
        "Do you speak English?"
      ],
      [
        "I speak German.",
        "Ich spreche Deutsch.",
        "Sie ist Lehrerin."
      ],
      [
        "I am learning French.",
        "Ich lerne Französisch.",
        "Er ist Koch."
      ],
      [
        "Do you speak English?",
        "Sprichst du Englisch?",
        "Wir lernen zusammen."
      ],
      [
        "I work in Bern.",
        "Ich arbeite in Bern.",
        "Ich bin Student."
      ],
      [
        "She is a teacher.",
        "Sie ist Lehrerin.",
        "Ich spreche ein bisschen Französisch."
      ],
      [
        "He is a cook.",
        "Er ist Koch.",
        "Was machst du beruflich?"
      ],
      [
        "We learn together.",
        "Wir lernen zusammen.",
        "Ich spreche Deutsch."
      ],
      [
        "I am a student.",
        "Ich bin Student.",
        "Ich lerne Französisch."
      ],
      [
        "I speak a little French.",
        "Ich spreche ein bisschen Französisch.",
        "Sprichst du Englisch?"
      ],
      [
        "What do you do for work?",
        "Was machst du beruflich?",
        "Ich arbeite in Bern."
      ]
    ]
  },
  {
    "id": "a1-fr-07",
    "course": "fr",
    "title": "Langues et métier",
    "theory": "Les verbes parler et travailler suivent le modèle des verbes en -er. Après être, le nom de métier simple se dit généralement sans article : elle est enseignante.",
    "grammar": [
      "je parle, tu parles; je travaille; profession sans article après être",
      "Je parle allemand.",
      "J’apprends le français."
    ],
    "vocabulary": [
      [
        "Je parle allemand.",
        "Ich spreche Deutsch."
      ],
      [
        "J’apprends le français.",
        "Ich lerne Französisch."
      ],
      [
        "Tu parles anglais ?",
        "Sprichst du Englisch?"
      ],
      [
        "Je travaille à Berne.",
        "Ich arbeite in Bern."
      ],
      [
        "Elle est enseignante.",
        "Sie ist Lehrerin."
      ],
      [
        "Il est cuisinier.",
        "Er ist Koch."
      ],
      [
        "Nous apprenons ensemble.",
        "Wir lernen zusammen."
      ],
      [
        "Je suis étudiant.",
        "Ich bin Student."
      ],
      [
        "Je parle un peu français.",
        "Ich spreche ein bisschen Französisch."
      ],
      [
        "Tu fais quoi comme métier ?",
        "Was machst du beruflich?"
      ]
    ],
    "dialogue": [
      "A: Quelles langues parles-tu ?",
      "B: Je parle allemand et anglais.",
      "A: Tu fais quoi dans la vie ?",
      "B: Je travaille dans un hôtel."
    ],
    "pronunciation": "Dans parle, le e final est muet.",
    "reading": "Nina parle allemand et anglais. Elle apprend le français. Elle travaille dans une école. Son collègue parle italien.",
    "speaking": "Dis quelles langues tu parles et quel métier tu exerces.",
    "writing": "Écris quatre phrases. Modèle : Je parle allemand. Je travaille dans un bureau.",
    "exercises": [
      [
        "Ich spreche Deutsch.",
        "Je parle allemand.",
        "Je travaille à Berne."
      ],
      [
        "Ich lerne Französisch.",
        "J’apprends le français.",
        "Elle est enseignante."
      ],
      [
        "Sprichst du Englisch?",
        "Tu parles anglais ?",
        "Il est cuisinier."
      ],
      [
        "Ich arbeite in Bern.",
        "Je travaille à Berne.",
        "Nous apprenons ensemble."
      ],
      [
        "Sie ist Lehrerin.",
        "Elle est enseignante.",
        "Je suis étudiant."
      ],
      [
        "Er ist Koch.",
        "Il est cuisinier.",
        "Je parle un peu français."
      ],
      [
        "Wir lernen zusammen.",
        "Nous apprenons ensemble.",
        "Tu fais quoi comme métier ?"
      ],
      [
        "Ich bin Student.",
        "Je suis étudiant.",
        "Je parle allemand."
      ],
      [
        "Ich spreche ein bisschen Französisch.",
        "Je parle un peu français.",
        "J’apprends le français."
      ],
      [
        "Was machst du beruflich?",
        "Tu fais quoi comme métier ?",
        "Tu parles anglais ?"
      ],
      [
        "Je parle allemand.",
        "Ich spreche Deutsch.",
        "Sie ist Lehrerin."
      ],
      [
        "J’apprends le français.",
        "Ich lerne Französisch.",
        "Er ist Koch."
      ],
      [
        "Tu parles anglais ?",
        "Sprichst du Englisch?",
        "Wir lernen zusammen."
      ],
      [
        "Je travaille à Berne.",
        "Ich arbeite in Bern.",
        "Ich bin Student."
      ],
      [
        "Elle est enseignante.",
        "Sie ist Lehrerin.",
        "Ich spreche ein bisschen Französisch."
      ],
      [
        "Il est cuisinier.",
        "Er ist Koch.",
        "Was machst du beruflich?"
      ],
      [
        "Nous apprenons ensemble.",
        "Wir lernen zusammen.",
        "Ich spreche Deutsch."
      ],
      [
        "Je suis étudiant.",
        "Ich bin Student.",
        "Ich lerne Französisch."
      ],
      [
        "Je parle un peu français.",
        "Ich spreche ein bisschen Französisch.",
        "Sprichst du Englisch?"
      ],
      [
        "Tu fais quoi comme métier ?",
        "Was machst du beruflich?",
        "Ich arbeite in Bern."
      ]
    ]
  },
  {
    "id": "a1-de-08",
    "course": "de",
    "title": "Erstes Kennenlernen",
    "theory": "Bei W-Fragen folgt auf das Fragewort das konjugierte Verb: Wo wohnen Sie? Bei Ja-Nein-Fragen steht das Verb zuerst: Sprechen Sie Deutsch? Verwende Sie in höflichen Gesprächen.",
    "grammar": [
      "W-Frage: Fragewort + Verb + Subjekt",
      "Guten Tag, ich bin Lea.",
      "Wie heissen Sie?"
    ],
    "vocabulary": [
      [
        "Guten Tag, ich bin Lea.",
        "Hello, I am Lea."
      ],
      [
        "Wie heissen Sie?",
        "What is your name, please?"
      ],
      [
        "Ich wohne in Bern.",
        "I live in Bern."
      ],
      [
        "Woher kommen Sie?",
        "Where are you from?"
      ],
      [
        "Ich spreche Deutsch.",
        "I speak German."
      ],
      [
        "Ich lerne Englisch.",
        "I am learning English."
      ],
      [
        "Ich bin zwanzig Jahre alt.",
        "I am twenty years old."
      ],
      [
        "Ich habe einen Bruder.",
        "I have a brother."
      ],
      [
        "Freut mich, Sie kennenzulernen.",
        "Nice to meet you."
      ],
      [
        "Auf Wiedersehen!",
        "Goodbye!"
      ]
    ],
    "dialogue": [
      "A: Hallo! Ich bin Anna. Wie heisst du?",
      "B: Ich bin Paul. Freut mich!",
      "A: Wo wohnst du?",
      "B: Ich wohne in Bern."
    ],
    "pronunciation": "Achte auf die Satzmelodie bei Fragen.",
    "reading": "Lea besucht einen Sprachkurs in Bern. Sie trifft Paul. Beide stellen sich vor und sprechen über ihre Herkunft und ihre Sprachen.",
    "speaking": "Spiele ein erstes Kennenlernen mit Begrüssung, Name, Herkunft, Wohnort und Abschied.",
    "writing": "Schreibe einen Dialog mit sechs Zeilen. Muster: Guten Tag! – Wie heissen Sie? – Ich heisse Lea. – Wo wohnen Sie? – In Bern. – Auf Wiedersehen!",
    "exercises": [
      [
        "Hello, I am Lea.",
        "Guten Tag, ich bin Lea.",
        "Woher kommen Sie?"
      ],
      [
        "What is your name, please?",
        "Wie heissen Sie?",
        "Ich spreche Deutsch."
      ],
      [
        "I live in Bern.",
        "Ich wohne in Bern.",
        "Ich lerne Englisch."
      ],
      [
        "Where are you from?",
        "Woher kommen Sie?",
        "Ich bin zwanzig Jahre alt."
      ],
      [
        "I speak German.",
        "Ich spreche Deutsch.",
        "Ich habe einen Bruder."
      ],
      [
        "I am learning English.",
        "Ich lerne Englisch.",
        "Freut mich, Sie kennenzulernen."
      ],
      [
        "I am twenty years old.",
        "Ich bin zwanzig Jahre alt.",
        "Auf Wiedersehen!"
      ],
      [
        "I have a brother.",
        "Ich habe einen Bruder.",
        "Guten Tag, ich bin Lea."
      ],
      [
        "Nice to meet you.",
        "Freut mich, Sie kennenzulernen.",
        "Wie heissen Sie?"
      ],
      [
        "Goodbye!",
        "Auf Wiedersehen!",
        "Ich wohne in Bern."
      ],
      [
        "Guten Tag, ich bin Lea.",
        "Hello, I am Lea.",
        "I speak German."
      ],
      [
        "Wie heissen Sie?",
        "What is your name, please?",
        "I am learning English."
      ],
      [
        "Ich wohne in Bern.",
        "I live in Bern.",
        "I am twenty years old."
      ],
      [
        "Woher kommen Sie?",
        "Where are you from?",
        "I have a brother."
      ],
      [
        "Ich spreche Deutsch.",
        "I speak German.",
        "Nice to meet you."
      ],
      [
        "Ich lerne Englisch.",
        "I am learning English.",
        "Goodbye!"
      ],
      [
        "Ich bin zwanzig Jahre alt.",
        "I am twenty years old.",
        "Hello, I am Lea."
      ],
      [
        "Ich habe einen Bruder.",
        "I have a brother.",
        "What is your name, please?"
      ],
      [
        "Freut mich, Sie kennenzulernen.",
        "Nice to meet you.",
        "I live in Bern."
      ],
      [
        "Auf Wiedersehen!",
        "Goodbye!",
        "Where are you from?"
      ]
    ]
  },
  {
    "id": "a1-en-08",
    "course": "en",
    "title": "First conversation",
    "theory": "Use question words such as what and where to ask for information. With live and speak, use do or does in questions. With be, put am, is or are before the subject.",
    "grammar": [
      "Where do you live?; I live in …",
      "Hello, I am Lea.",
      "What is your name, please?"
    ],
    "vocabulary": [
      [
        "Hello, I am Lea.",
        "Guten Tag, ich bin Lea."
      ],
      [
        "What is your name, please?",
        "Wie heissen Sie?"
      ],
      [
        "I live in Bern.",
        "Ich wohne in Bern."
      ],
      [
        "Where are you from?",
        "Woher kommen Sie?"
      ],
      [
        "I speak German.",
        "Ich spreche Deutsch."
      ],
      [
        "I am learning English.",
        "Ich lerne Englisch."
      ],
      [
        "I am twenty years old.",
        "Ich bin zwanzig Jahre alt."
      ],
      [
        "I have a brother.",
        "Ich habe einen Bruder."
      ],
      [
        "Nice to meet you.",
        "Freut mich, Sie kennenzulernen."
      ],
      [
        "Goodbye!",
        "Auf Wiedersehen!"
      ]
    ],
    "dialogue": [
      "A: Hi! I’m Anna. What is your name?",
      "B: I’m Paul. Nice to meet you!",
      "A: Where do you live?",
      "B: I live in Bern."
    ],
    "pronunciation": "Practise rising intonation in yes/no questions.",
    "reading": "Lea joins a language class in Bern. She meets Paul. They introduce themselves and talk about their homes and languages.",
    "speaking": "Role-play a first meeting: greeting, name, origin, home and goodbye.",
    "writing": "Write six lines. Model: Hello! – What is your name? – My name is Lea. – Where do you live? – In Bern. – Goodbye!",
    "exercises": [
      [
        "Guten Tag, ich bin Lea.",
        "Hello, I am Lea.",
        "Where are you from?"
      ],
      [
        "Wie heissen Sie?",
        "What is your name, please?",
        "I speak German."
      ],
      [
        "Ich wohne in Bern.",
        "I live in Bern.",
        "I am learning English."
      ],
      [
        "Woher kommen Sie?",
        "Where are you from?",
        "I am twenty years old."
      ],
      [
        "Ich spreche Deutsch.",
        "I speak German.",
        "I have a brother."
      ],
      [
        "Ich lerne Englisch.",
        "I am learning English.",
        "Nice to meet you."
      ],
      [
        "Ich bin zwanzig Jahre alt.",
        "I am twenty years old.",
        "Goodbye!"
      ],
      [
        "Ich habe einen Bruder.",
        "I have a brother.",
        "Hello, I am Lea."
      ],
      [
        "Freut mich, Sie kennenzulernen.",
        "Nice to meet you.",
        "What is your name, please?"
      ],
      [
        "Auf Wiedersehen!",
        "Goodbye!",
        "I live in Bern."
      ],
      [
        "Hello, I am Lea.",
        "Guten Tag, ich bin Lea.",
        "Ich spreche Deutsch."
      ],
      [
        "What is your name, please?",
        "Wie heissen Sie?",
        "Ich lerne Englisch."
      ],
      [
        "I live in Bern.",
        "Ich wohne in Bern.",
        "Ich bin zwanzig Jahre alt."
      ],
      [
        "Where are you from?",
        "Woher kommen Sie?",
        "Ich habe einen Bruder."
      ],
      [
        "I speak German.",
        "Ich spreche Deutsch.",
        "Freut mich, Sie kennenzulernen."
      ],
      [
        "I am learning English.",
        "Ich lerne Englisch.",
        "Auf Wiedersehen!"
      ],
      [
        "I am twenty years old.",
        "Ich bin zwanzig Jahre alt.",
        "Guten Tag, ich bin Lea."
      ],
      [
        "I have a brother.",
        "Ich habe einen Bruder.",
        "Wie heissen Sie?"
      ],
      [
        "Nice to meet you.",
        "Freut mich, Sie kennenzulernen.",
        "Ich wohne in Bern."
      ],
      [
        "Goodbye!",
        "Auf Wiedersehen!",
        "Woher kommen Sie?"
      ]
    ]
  },
  {
    "id": "a1-fr-08",
    "course": "fr",
    "title": "Première rencontre",
    "theory": "Pour demander une information, utilise comment, où ou d’où. Dans un échange poli, emploie vous : Où habitez-vous ? Dans une conversation familière, tu est possible.",
    "grammar": [
      "D’où venez-vous ?; j’habite à …",
      "Bonjour, je suis Lea.",
      "Comment vous appelez-vous ?"
    ],
    "vocabulary": [
      [
        "Bonjour, je suis Lea.",
        "Guten Tag, ich bin Lea."
      ],
      [
        "Comment vous appelez-vous ?",
        "Wie heissen Sie?"
      ],
      [
        "J’habite à Berne.",
        "Ich wohne in Bern."
      ],
      [
        "D’où venez-vous ?",
        "Woher kommen Sie?"
      ],
      [
        "Je parle allemand.",
        "Ich spreche Deutsch."
      ],
      [
        "J’apprends l’anglais.",
        "Ich lerne Englisch."
      ],
      [
        "J’ai vingt ans.",
        "Ich bin zwanzig Jahre alt."
      ],
      [
        "J’ai un frère.",
        "Ich habe einen Bruder."
      ],
      [
        "Enchantée de vous rencontrer.",
        "Freut mich, Sie kennenzulernen."
      ],
      [
        "Au revoir !",
        "Auf Wiedersehen!"
      ]
    ],
    "dialogue": [
      "A: Salut ! Moi, c’est Anna. Et toi ?",
      "B: Je m’appelle Paul. Enchanté !",
      "A: Où habites-tu ?",
      "B: J’habite à Berne."
    ],
    "pronunciation": "Écoute l’intonation des questions.",
    "reading": "Lea suit un cours de langue à Berne. Elle rencontre Paul. Ils se présentent et parlent de leur origine et de leurs langues.",
    "speaking": "Joue une première rencontre : salutation, nom, origine, domicile et au revoir.",
    "writing": "Écris six répliques. Modèle : Bonjour ! – Comment vous appelez-vous ? – Je m’appelle Lea. – Où habitez-vous ? – À Berne. – Au revoir !",
    "exercises": [
      [
        "Guten Tag, ich bin Lea.",
        "Bonjour, je suis Lea.",
        "D’où venez-vous ?"
      ],
      [
        "Wie heissen Sie?",
        "Comment vous appelez-vous ?",
        "Je parle allemand."
      ],
      [
        "Ich wohne in Bern.",
        "J’habite à Berne.",
        "J’apprends l’anglais."
      ],
      [
        "Woher kommen Sie?",
        "D’où venez-vous ?",
        "J’ai vingt ans."
      ],
      [
        "Ich spreche Deutsch.",
        "Je parle allemand.",
        "J’ai un frère."
      ],
      [
        "Ich lerne Englisch.",
        "J’apprends l’anglais.",
        "Enchantée de vous rencontrer."
      ],
      [
        "Ich bin zwanzig Jahre alt.",
        "J’ai vingt ans.",
        "Au revoir !"
      ],
      [
        "Ich habe einen Bruder.",
        "J’ai un frère.",
        "Bonjour, je suis Lea."
      ],
      [
        "Freut mich, Sie kennenzulernen.",
        "Enchantée de vous rencontrer.",
        "Comment vous appelez-vous ?"
      ],
      [
        "Auf Wiedersehen!",
        "Au revoir !",
        "J’habite à Berne."
      ],
      [
        "Bonjour, je suis Lea.",
        "Guten Tag, ich bin Lea.",
        "Ich spreche Deutsch."
      ],
      [
        "Comment vous appelez-vous ?",
        "Wie heissen Sie?",
        "Ich lerne Englisch."
      ],
      [
        "J’habite à Berne.",
        "Ich wohne in Bern.",
        "Ich bin zwanzig Jahre alt."
      ],
      [
        "D’où venez-vous ?",
        "Woher kommen Sie?",
        "Ich habe einen Bruder."
      ],
      [
        "Je parle allemand.",
        "Ich spreche Deutsch.",
        "Freut mich, Sie kennenzulernen."
      ],
      [
        "J’apprends l’anglais.",
        "Ich lerne Englisch.",
        "Auf Wiedersehen!"
      ],
      [
        "J’ai vingt ans.",
        "Ich bin zwanzig Jahre alt.",
        "Guten Tag, ich bin Lea."
      ],
      [
        "J’ai un frère.",
        "Ich habe einen Bruder.",
        "Wie heissen Sie?"
      ],
      [
        "Enchantée de vous rencontrer.",
        "Freut mich, Sie kennenzulernen.",
        "Ich wohne in Bern."
      ],
      [
        "Au revoir !",
        "Auf Wiedersehen!",
        "Woher kommen Sie?"
      ]
    ]
  }
];

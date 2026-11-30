export type Detail42 = {intro:string[]; goals:string[]; rules:string[][]; sentences:string[][][]; errors:string[][]; quiz:[string,string[],number,string][]};
export const details42: Record<string,Detail42> = {
  "a1-de-01": {
    "intro": [
      "Du lernst, Menschen passend zu begrüssen.",
      "Du lernst, das Verb «sein» zu verwenden."
    ],
    "goals": [
      "Du lernst, Menschen passend zu begrüssen.",
      "Du lernst, das Verb «sein» zu verwenden."
    ],
    "rules": [
      [
        "Die Anrede",
        "Du verwendest «du» bei Freunden, in der Familie und meist bei Kindern. «Sie» ist die höfliche Anrede für Erwachsene, die du nicht gut kennst.",
        "Wie geht es Ihnen?"
      ],
      [
        "Die Begrüssung",
        "«Hallo» ist eine informelle Begrüssung. «Guten Tag» passt auch in formellen Situationen.",
        "Guten Tag, Frau Müller!"
      ],
      [
        "Das Verb sein",
        "Mit dem Verb «sein» beschreibst du einen Zustand oder stellst dich vor. Die Verbform richtet sich nach dem Subjekt.",
        "Ich bin müde."
      ]
    ],
    "sentences": [
      [
        [
          "Subjekt",
          "Ich"
        ],
        [
          "Verb",
          "bin"
        ],
        [
          "Prädikativ",
          "müde."
        ]
      ]
    ],
    "errors": [
      [
        "Ich bist müde.",
        "Ich bin müde.",
        "Zum Subjekt ich gehört die Verbform bin."
      ]
    ],
    "quiz": [
      [
        "Ich ___ hier.",
        [
          "bin",
          "bist"
        ],
        0,
        "Zu ich gehört bin."
      ]
    ]
  },
  "a1-en-01": {
    "intro": [
      "Learn to greet people.",
      "Learn to use the verb be."
    ],
    "goals": [
      "Learn to greet people.",
      "Learn to use the verb be."
    ],
    "rules": [
      [
        "Greetings",
        "Hello is a greeting. Good morning is suitable in both formal and informal situations.",
        "Good morning, Mrs Smith!"
      ],
      [
        "Farewells",
        "Good night is usually used when leaving at night or going to bed.",
        "Good night!"
      ],
      [
        "The verb be",
        "The verb be describes a state or identity. Its form depends on the subject.",
        "I am tired."
      ]
    ],
    "sentences": [
      [
        [
          "Subject",
          "I"
        ],
        [
          "Verb",
          "am"
        ],
        [
          "Subject complement",
          "tired."
        ]
      ]
    ],
    "errors": [
      [
        "I is tired.",
        "I am tired.",
        "Use am with I."
      ]
    ],
    "quiz": [
      [
        "She ___ here.",
        [
          "is",
          "are"
        ],
        0,
        "Use is with she."
      ]
    ]
  },
  "a1-fr-01": {
    "intro": [
      "Tu apprends à saluer une personne.",
      "Tu apprends à utiliser le verbe être."
    ],
    "goals": [
      "Tu apprends à saluer une personne.",
      "Tu apprends à utiliser le verbe être."
    ],
    "rules": [
      [
        "Les salutations",
        "Bonjour convient aux situations formelles et familières. Salut est familier.",
        "Bonjour, Madame !"
      ],
      [
        "Tu et vous",
        "Tu sert à parler à un proche. Vous sert à parler poliment à une personne ou à plusieurs personnes.",
        "Comment allez-vous ?"
      ],
      [
        "Le verbe être",
        "Le verbe être indique un état ou une identité. Sa forme dépend du sujet.",
        "Je suis fatigué."
      ]
    ],
    "sentences": [
      [
        [
          "Sujet",
          "Je"
        ],
        [
          "Verbe",
          "suis"
        ],
        [
          "Attribut du sujet",
          "fatigué."
        ]
      ]
    ],
    "errors": [
      [
        "Je es fatigué.",
        "Je suis fatigué.",
        "Avec je, on utilise suis."
      ]
    ],
    "quiz": [
      [
        "Elle ___ ici.",
        [
          "est",
          "sont"
        ],
        0,
        "Avec elle, on utilise est."
      ]
    ]
  },
  "a1-de-04": {
    "intro": [
      "Du lernst, Namen zu buchstabieren.",
      "Du lernst, höflich um Hilfe zu bitten."
    ],
    "goals": [
      "Du lernst, Namen zu buchstabieren.",
      "Du lernst, höflich um Hilfe zu bitten."
    ],
    "rules": [
      [
        "Das Alphabet",
        "Beim Buchstabieren sprichst du jeden Buchstaben einzeln aus.",
        "Anna: A – N – N – A."
      ],
      [
        "Die W-Frage",
        "Das Fragewort wie fragt nach der Art und Weise. Danach folgt in dieser Frage das konjugierte Verb.",
        "Wie schreibt man das?"
      ],
      [
        "Der Imperativ",
        "Der Imperativ drückt eine Aufforderung aus. In der höflichen Form steht das Verb vor Sie.",
        "Bitte buchstabieren Sie Ihren Namen."
      ]
    ],
    "sentences": [
      [
        [
          "Verb",
          "Buchstabieren"
        ],
        [
          "Subjekt",
          "Sie"
        ],
        [
          "Akkusativobjekt",
          "Ihren Namen."
        ]
      ]
    ],
    "errors": [
      [
        "Bitte Sie buchstabieren.",
        "Bitte buchstabieren Sie.",
        "In der höflichen Aufforderung steht das Verb vor Sie."
      ]
    ],
    "quiz": [
      [
        "Wie ___ man das?",
        [
          "schreibt",
          "schreiben"
        ],
        0,
        "Man verlangt die dritte Person Singular."
      ]
    ]
  },
  "a1-en-04": {
    "intro": [
      "Learn to spell your name.",
      "Learn to ask for spelling politely."
    ],
    "goals": [
      "Learn to spell your name.",
      "Learn to ask for spelling politely."
    ],
    "rules": [
      [
        "Spelling",
        "Say each letter separately when you spell a word.",
        "Anna: A – N – N – A."
      ],
      [
        "Questions with how",
        "How asks about the way something is done. Use do before you and the base form spell after you.",
        "How do you spell that?"
      ],
      [
        "The imperative",
        "Use the base form of the verb to make a request. Please makes it polite.",
        "Please spell your name."
      ]
    ],
    "sentences": [
      [
        [
          "Polite marker",
          "Please"
        ],
        [
          "Verb",
          "spell"
        ],
        [
          "Direct object",
          "your name."
        ]
      ]
    ],
    "errors": [
      [
        "How you spell that?",
        "How do you spell that?",
        "Use do to form this question."
      ]
    ],
    "quiz": [
      [
        "Please ___ your name.",
        [
          "spell",
          "spells"
        ],
        0,
        "Use the base form in an imperative."
      ]
    ]
  },
  "a1-fr-04": {
    "intro": [
      "Tu apprends à épeler ton nom.",
      "Tu apprends à demander de l’aide poliment."
    ],
    "goals": [
      "Tu apprends à épeler ton nom.",
      "Tu apprends à demander de l’aide poliment."
    ],
    "rules": [
      [
        "L’alphabet",
        "Pour épeler un mot, prononce chaque lettre séparément.",
        "Anna : A – N – N – A."
      ],
      [
        "La question avec comment",
        "Comment sert à demander de quelle manière on fait quelque chose.",
        "Comment ça s’écrit ?"
      ],
      [
        "L’impératif",
        "L’impératif sert à donner une consigne. Avec vous, le verbe épeler prend la forme épelez, sans pronom sujet.",
        "Épelez votre nom, s’il vous plaît."
      ]
    ],
    "sentences": [
      [
        [
          "Verbe",
          "Épelez"
        ],
        [
          "COD",
          "votre nom"
        ],
        [
          "Formule de politesse",
          "s’il vous plaît."
        ]
      ]
    ],
    "errors": [
      [
        "Vous épelez votre nom, s’il vous plaît. (consigne à l’impératif)",
        "Épelez votre nom, s’il vous plaît.",
        "À l’impératif, on ne met pas le pronom sujet."
      ]
    ],
    "quiz": [
      [
        "___ votre nom, s’il vous plaît.",
        [
          "Épelez",
          "Épelles"
        ],
        0,
        "La forme polie de l’impératif est épelez."
      ]
    ]
  },
  "a1-de-05": {
    "intro": [
      "Du lernst, Zahlen zu nennen.",
      "Du lernst, dein Alter anzugeben."
    ],
    "goals": [
      "Du lernst, Zahlen zu nennen.",
      "Du lernst, dein Alter anzugeben."
    ],
    "rules": [
      [
        "Das Verb sein",
        "Für das Alter verwendest du das Verb «sein».",
        "Ich bin zehn Jahre alt."
      ],
      [
        "Die Altersangabe",
        "Nach der Zahl steht Jahr im Singular bei eins und Jahre im Plural ab zwei.",
        "Sie ist zwölf Jahre alt."
      ],
      [
        "Die Frage nach dem Alter",
        "Mit «Wie alt» fragst du nach dem Alter.",
        "Wie alt bist du?"
      ]
    ],
    "sentences": [
      [
        [
          "Subjekt",
          "Ich"
        ],
        [
          "Verb",
          "bin"
        ],
        [
          "Prädikativ",
          "zehn Jahre alt."
        ]
      ]
    ],
    "errors": [
      [
        "Ich habe zehn Jahre.",
        "Ich bin zehn Jahre alt.",
        "Im Deutschen verwendet man sein für das Alter."
      ]
    ],
    "quiz": [
      [
        "Er ___ zwölf Jahre alt.",
        [
          "ist",
          "hat"
        ],
        0,
        "Für das Alter brauchst du sein."
      ]
    ]
  },
  "a1-en-05": {
    "intro": [
      "Learn to say numbers.",
      "Learn to give your age."
    ],
    "goals": [
      "Learn to say numbers.",
      "Learn to give your age."
    ],
    "rules": [
      [
        "The verb be",
        "Use the verb be, not have, to give your age.",
        "I am ten years old."
      ],
      [
        "Age expressions",
        "Use year for one and years for two or more. You can omit years old when the meaning is clear.",
        "She is twelve."
      ],
      [
        "Questions about age",
        "How old asks about age. Put the form of be before the subject.",
        "How old are you?"
      ]
    ],
    "sentences": [
      [
        [
          "Subject",
          "I"
        ],
        [
          "Verb",
          "am"
        ],
        [
          "Subject complement",
          "ten years old."
        ]
      ]
    ],
    "errors": [
      [
        "I have ten years.",
        "I am ten years old.",
        "English uses be for age."
      ]
    ],
    "quiz": [
      [
        "He ___ twelve years old.",
        [
          "is",
          "has"
        ],
        0,
        "Use is with he to express age."
      ]
    ]
  },
  "a1-fr-05": {
    "intro": [
      "Tu apprends à dire les nombres.",
      "Tu apprends à indiquer ton âge."
    ],
    "goals": [
      "Tu apprends à dire les nombres.",
      "Tu apprends à indiquer ton âge."
    ],
    "rules": [
      [
        "Le verbe avoir",
        "Pour indiquer l’âge, utilise le verbe avoir et non être.",
        "J’ai dix ans."
      ],
      [
        "Le nom an",
        "On écrit un an au singulier et deux ans au pluriel.",
        "Elle a douze ans."
      ],
      [
        "La question sur l’âge",
        "Quel âge sert à demander l’âge d’une personne.",
        "Quel âge as-tu ?"
      ]
    ],
    "sentences": [
      [
        [
          "Sujet",
          "J’"
        ],
        [
          "Verbe",
          "ai"
        ],
        [
          "COD",
          "dix ans."
        ]
      ]
    ],
    "errors": [
      [
        "Je suis dix ans.",
        "J’ai dix ans.",
        "En français, on utilise avoir pour l’âge."
      ]
    ],
    "quiz": [
      [
        "Elle ___ douze ans.",
        [
          "a",
          "est"
        ],
        0,
        "Le verbe avoir se conjugue a avec elle."
      ]
    ]
  },
  "a1-de-06": {
    "intro": [
      "Du lernst, deine Familie vorzustellen.",
      "Du lernst, Zugehörigkeit auszudrücken."
    ],
    "goals": [
      "Du lernst, deine Familie vorzustellen.",
      "Du lernst, Zugehörigkeit auszudrücken."
    ],
    "rules": [
      [
        "Possessivartikel",
        "Ein Possessivartikel steht vor einem Nomen und zeigt Zugehörigkeit. Im Nominativ verwendest du mein vor maskulinen und neutralen Nomen, meine vor femininen Nomen und im Plural.",
        "Das ist meine Mutter."
      ],
      [
        "Das Verb haben",
        "Das Verb haben drückt hier eine familiäre Beziehung aus. Das Objekt steht im Akkusativ.",
        "Ich habe einen Bruder."
      ],
      [
        "Der Akkusativ",
        "Bei einem maskulinen Nomen wird ein im Akkusativ zu einen.",
        "Ich habe einen Sohn."
      ]
    ],
    "sentences": [
      [
        [
          "Subjekt",
          "Ich"
        ],
        [
          "Verb",
          "habe"
        ],
        [
          "Akkusativobjekt",
          "einen Bruder."
        ]
      ]
    ],
    "errors": [
      [
        "Ich habe ein Bruder.",
        "Ich habe einen Bruder.",
        "Bruder ist maskulin und steht hier im Akkusativ."
      ]
    ],
    "quiz": [
      [
        "Das ist ___ Mutter.",
        [
          "meine",
          "mein"
        ],
        0,
        "Mutter ist feminin."
      ]
    ]
  },
  "a1-en-06": {
    "intro": [
      "Learn to introduce your family.",
      "Learn to express relationships."
    ],
    "goals": [
      "Learn to introduce your family.",
      "Learn to express relationships."
    ],
    "rules": [
      [
        "Possessive determiners",
        "My and your show a relationship or possession. They do not change according to the noun’s gender or number.",
        "This is my mother."
      ],
      [
        "The verb have",
        "Use have with I, you, we and they. Use has with he, she and it.",
        "She has a brother."
      ],
      [
        "Demonstrative this",
        "Use this to introduce one person or thing.",
        "This is my father."
      ]
    ],
    "sentences": [
      [
        [
          "Subject",
          "She"
        ],
        [
          "Verb",
          "has"
        ],
        [
          "Direct object",
          "a brother."
        ]
      ]
    ],
    "errors": [
      [
        "She have a brother.",
        "She has a brother.",
        "Use has with she."
      ]
    ],
    "quiz": [
      [
        "He ___ a sister.",
        [
          "has",
          "have"
        ],
        0,
        "Use has with he."
      ]
    ]
  },
  "a1-fr-06": {
    "intro": [
      "Tu apprends à présenter ta famille.",
      "Tu apprends à exprimer un lien familial."
    ],
    "goals": [
      "Tu apprends à présenter ta famille.",
      "Tu apprends à exprimer un lien familial."
    ],
    "rules": [
      [
        "Les déterminants possessifs",
        "Mon accompagne un nom masculin, ma un nom féminin et mes un nom pluriel. Devant une voyelle ou un h muet, on utilise mon même avec un nom féminin.",
        "C’est mon amie."
      ],
      [
        "Le verbe avoir",
        "Avoir permet ici d’exprimer un lien familial.",
        "J’ai un frère."
      ],
      [
        "Présenter une personne",
        "C’est sert à présenter une personne au singulier.",
        "C’est ma mère."
      ]
    ],
    "sentences": [
      [
        [
          "Sujet",
          "J’"
        ],
        [
          "Verbe",
          "ai"
        ],
        [
          "COD",
          "un frère."
        ]
      ]
    ],
    "errors": [
      [
        "C’est mon mère.",
        "C’est ma mère.",
        "Mère est féminin et commence par une consonne."
      ]
    ],
    "quiz": [
      [
        "Voici ___ parents.",
        [
          "mes",
          "ma"
        ],
        0,
        "Parents est au pluriel."
      ]
    ]
  },
  "a1-de-07": {
    "intro": [
      "Du lernst, über Sprachen und Berufe zu sprechen.",
      "Du lernst, Verben im Präsens zu bilden."
    ],
    "goals": [
      "Du lernst, über Sprachen und Berufe zu sprechen.",
      "Du lernst, Verben im Präsens zu bilden."
    ],
    "rules": [
      [
        "Das Verb sprechen",
        "Bei du und er/sie/es wechselt der Stammvokal von e zu i.",
        "Du sprichst Deutsch."
      ],
      [
        "Das Verb arbeiten",
        "Bei du, er/sie/es und ihr steht vor der Endung ein zusätzliches e.",
        "Er arbeitet in Bern."
      ],
      [
        "Berufe mit sein",
        "Eine einfache Berufsbezeichnung nach sein steht normalerweise ohne Artikel.",
        "Sie ist Lehrerin."
      ]
    ],
    "sentences": [
      [
        [
          "Subjekt",
          "Ich"
        ],
        [
          "Verb",
          "spreche"
        ],
        [
          "Akkusativobjekt",
          "Deutsch."
        ]
      ]
    ],
    "errors": [
      [
        "Du sprechst Deutsch.",
        "Du sprichst Deutsch.",
        "Bei du wechselt e zu i."
      ]
    ],
    "quiz": [
      [
        "Er ___ in Bern.",
        [
          "arbeitet",
          "arbeitt"
        ],
        0,
        "Der Stamm arbeit- braucht hier ein zusätzliches e."
      ]
    ]
  },
  "a1-en-07": {
    "intro": [
      "Learn to talk about languages and jobs.",
      "Learn to use the present simple."
    ],
    "goals": [
      "Learn to talk about languages and jobs.",
      "Learn to use the present simple."
    ],
    "rules": [
      [
        "Present simple",
        "Use the present simple for regular activities. Add -s to speak and work with he, she and it.",
        "She speaks English."
      ],
      [
        "Jobs with be",
        "Use a or an before a singular job title. Choose an before a vowel sound.",
        "He is an engineer."
      ],
      [
        "Language names",
        "Language names begin with a capital letter in English.",
        "I speak French."
      ]
    ],
    "sentences": [
      [
        [
          "Subject",
          "She"
        ],
        [
          "Verb",
          "speaks"
        ],
        [
          "Direct object",
          "English."
        ]
      ]
    ],
    "errors": [
      [
        "She speak English.",
        "She speaks English.",
        "Add -s with she."
      ]
    ],
    "quiz": [
      [
        "He is ___ engineer.",
        [
          "an",
          "a"
        ],
        0,
        "Engineer begins with a vowel sound."
      ]
    ]
  },
  "a1-fr-07": {
    "intro": [
      "Tu apprends à parler des langues et des métiers.",
      "Tu apprends à conjuguer les verbes en -er."
    ],
    "goals": [
      "Tu apprends à parler des langues et des métiers.",
      "Tu apprends à conjuguer les verbes en -er."
    ],
    "rules": [
      [
        "Les verbes en -er",
        "Parler et travailler suivent le modèle régulier au présent. Avec nous, la terminaison est -ons.",
        "Nous parlons français."
      ],
      [
        "Les métiers",
        "Après être, un nom de métier simple s’emploie généralement sans article.",
        "Elle est enseignante."
      ],
      [
        "Les langues",
        "Après parler, le nom de langue peut s’employer sans article.",
        "Je parle allemand."
      ]
    ],
    "sentences": [
      [
        [
          "Sujet",
          "Nous"
        ],
        [
          "Verbe",
          "parlons"
        ],
        [
          "COD",
          "français."
        ]
      ]
    ],
    "errors": [
      [
        "Nous parlez français.",
        "Nous parlons français.",
        "Avec nous, la terminaison est -ons."
      ]
    ],
    "quiz": [
      [
        "Tu ___ à Berne.",
        [
          "travailles",
          "travaillez"
        ],
        0,
        "Avec tu, la terminaison est -es."
      ]
    ]
  },
  "a1-de-08": {
    "intro": [
      "Du lernst, ein erstes Gespräch zu führen.",
      "Du lernst, verschiedene Fragen zu bilden."
    ],
    "goals": [
      "Du lernst, ein erstes Gespräch zu führen.",
      "Du lernst, verschiedene Fragen zu bilden."
    ],
    "rules": [
      [
        "Die W-Frage",
        "Eine W-Frage beginnt mit einem Fragewort. In den Fragen dieser Lektion folgt das konjugierte Verb.",
        "Wo wohnen Sie?"
      ],
      [
        "Die Ja-Nein-Frage",
        "Bei einer Ja-Nein-Frage steht das konjugierte Verb normalerweise zuerst.",
        "Sprechen Sie Deutsch?"
      ],
      [
        "Die höfliche Anrede",
        "Mit Sie sprichst du Erwachsene höflich an. Das Verb hat dieselbe Form wie bei sie im Plural.",
        "Wie heissen Sie?"
      ]
    ],
    "sentences": [
      [
        [
          "Verb",
          "Sprechen"
        ],
        [
          "Subjekt",
          "Sie"
        ],
        [
          "Akkusativobjekt",
          "Deutsch?"
        ]
      ]
    ],
    "errors": [
      [
        "Wo Sie wohnen?",
        "Wo wohnen Sie?",
        "In dieser direkten W-Frage folgt das Verb auf wo."
      ]
    ],
    "quiz": [
      [
        "___ Sie Deutsch?",
        [
          "Sprechen",
          "Sprichst"
        ],
        0,
        "Die höfliche Form Sie verlangt sprechen."
      ]
    ]
  },
  "a1-en-08": {
    "intro": [
      "Learn to have a first conversation.",
      "Learn to ask different kinds of questions."
    ],
    "goals": [
      "Learn to have a first conversation.",
      "Learn to ask different kinds of questions."
    ],
    "rules": [
      [
        "Question words",
        "What asks for information about a thing or name. Where asks about a place.",
        "Where do you live?"
      ],
      [
        "Questions with do",
        "Use do or does before the subject in present simple questions with ordinary verbs.",
        "Do you speak English?"
      ],
      [
        "Questions with be",
        "Put the form of be before the subject in yes-no questions.",
        "Are you a student?"
      ]
    ],
    "sentences": [
      [
        [
          "Auxiliary verb",
          "Do"
        ],
        [
          "Subject",
          "you"
        ],
        [
          "Main verb",
          "speak"
        ],
        [
          "Direct object",
          "English?"
        ]
      ]
    ],
    "errors": [
      [
        "Do you are a student?",
        "Are you a student?",
        "Questions with be do not need do."
      ]
    ],
    "quiz": [
      [
        "Where ___ you live?",
        [
          "do",
          "are"
        ],
        0,
        "Use do with the ordinary verb live."
      ]
    ]
  },
  "a1-fr-08": {
    "intro": [
      "Tu apprends à mener une première conversation.",
      "Tu apprends à poser des questions."
    ],
    "goals": [
      "Tu apprends à mener une première conversation.",
      "Tu apprends à poser des questions."
    ],
    "rules": [
      [
        "Les mots interrogatifs",
        "Où demande un lieu. D’où demande une origine. Comment demande une manière ou un nom avec s’appeler.",
        "D’où venez-vous ?"
      ],
      [
        "L’inversion",
        "Dans une question avec inversion, le verbe précède le pronom sujet. Un trait d’union les relie.",
        "Où habitez-vous ?"
      ],
      [
        "La politesse",
        "Vous permet de s’adresser poliment à une personne. Tu convient à une relation familière.",
        "Comment vous appelez-vous ?"
      ]
    ],
    "sentences": [
      [
        [
          "Mot interrogatif",
          "Où"
        ],
        [
          "Verbe",
          "habitez"
        ],
        [
          "Sujet inversé",
          "-vous ?"
        ]
      ]
    ],
    "errors": [
      [
        "Où habites-vous ?",
        "Où habitez-vous ?",
        "Avec vous, la terminaison est -ez."
      ]
    ],
    "quiz": [
      [
        "D’où ___-vous ?",
        [
          "venez",
          "viens"
        ],
        0,
        "Avec vous, on utilise venez."
      ]
    ]
  },
  "a1-de-03": {
    "intro": [
      "Du lernst, deine Herkunft zu nennen.",
      "Du lernst, deinen Wohnort anzugeben."
    ],
    "goals": [
      "Die Verben kommen und wohnen konjugieren.",
      "Wo und woher unterscheiden.",
      "Ortsangaben mit aus und in bilden."
    ],
    "rules": [
      [
        "Herkunft",
        "Mit dem Verb kommen und der Präposition aus nennst du deine Herkunft.",
        "Ich komme aus Eritrea."
      ],
      [
        "Wohnort",
        "Mit dem Verb wohnen und der Präposition in nennst du deinen Wohnort.",
        "Ich wohne in Bern."
      ],
      [
        "Der Dativ",
        "Die Präposition aus verlangt den Dativ. Bei einem festen Wohnort verlangt in ebenfalls den Dativ.",
        "Ich wohne in der Schweiz."
      ],
      [
        "Verbposition",
        "Im Aussagesatz steht das konjugierte Verb an zweiter Satzgliedposition. In einer direkten W-Frage mit wo oder woher folgt es auf das Fragewort.",
        "Woher kommst du?"
      ]
    ],
    "sentences": [
      [
        [
          "Subjekt",
          "Ich"
        ],
        [
          "Verb",
          "komme"
        ],
        [
          "Herkunftsangabe",
          "aus Eritrea."
        ]
      ],
      [
        [
          "Zeitangabe",
          "Heute"
        ],
        [
          "Verb",
          "wohne"
        ],
        [
          "Subjekt",
          "ich"
        ],
        [
          "Ortsangabe",
          "in Bern."
        ]
      ],
      [
        [
          "Fragewort",
          "Woher"
        ],
        [
          "Verb",
          "kommst"
        ],
        [
          "Subjekt",
          "du?"
        ]
      ]
    ],
    "errors": [
      [
        "Ich wohne in die Schweiz.",
        "Ich wohne in der Schweiz.",
        "Bei einem festen Wohnort steht nach in der Dativ."
      ],
      [
        "Ich kommen aus Eritrea.",
        "Ich komme aus Eritrea.",
        "Bei ich lautet die Verbform komme."
      ]
    ],
    "quiz": [
      [
        "Wir ___ in Bern.",
        [
          "wohnt",
          "wohnen"
        ],
        1,
        "Wir verlangt die Endung -en."
      ],
      [
        "Ich komme ___ Schweiz.",
        [
          "aus der",
          "aus die"
        ],
        0,
        "Aus verlangt den Dativ."
      ]
    ]
  }
};
export const roles42: Record<string,string[][]> = {"a1-de-02": [["Subjekt", "Verb", "Prädikativ"], ["Fragewort", "Verb", "Subjekt"]], "a1-en-02": [["Subject", "Verb", "Subject complement"], ["Question word", "Verb", "Subject"]], "a1-fr-02": [["Sujet", "Verbe pronominal", "Attribut du sujet"], ["Mot interrogatif", "Verbe pronominal", "Sujet inversé"]], "a1-en-03": [["Subject", "Verb", "Place"], ["Question word", "Auxiliary verb", "Subject + main verb"]], "a1-fr-03": [["Sujet", "Verbe", "Lieu"], ["Sujet", "Verbe", "Origine"]]};

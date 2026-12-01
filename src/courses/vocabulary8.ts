export type Entry = {word:string; translation:string; meaning:string; grammar:string; example:string; context:string; second:string; task:string; answer:string};
const parse=(s:string):Entry[]=>s.trim().split('\n').map(line=>{const [word,translation,meaning,grammar,example,context,second,task,answer]=line.split('|');return {word,translation,meaning,grammar,example,context,second,task,answer};});
export const vocabulary8:Record<string,Entry[]>={
'a1-de-01':parse(`
Hallo|Hello|Neutrale bis informelle Begrüssung.|Interjektion; steht oft allein.|Hallo, Anna!|Unter Bekannten ist kein Titel nötig.|Hallo, ich bin neu hier.|___, Anna!|Hallo
Guten Morgen|Good morning|Begrüssung am Morgen.|Verkürzter Wunsch im Akkusativ: einen guten Morgen.|Guten Morgen, Frau Keller!|Mit Nachnamen höflich am Arbeitsplatz.|Guten Morgen, hast du gut geschlafen?|Guten ___, Frau Keller!|Morgen
Guten Tag|Hello / good day|Höfliche Begrüssung tagsüber.|Tag ist maskulin; guten steht im Akkusativ.|Guten Tag, ich habe einen Termin.|Am Empfang ist diese Form passend.|Guten Tag, wie kann ich Ihnen helfen?|Guten ___, ich habe einen Termin.|Tag
Guten Abend|Good evening|Begrüssung am Abend.|Abend ist maskulin; guten ist die gebeugte Form.|Guten Abend, herzlich willkommen!|Begrüssung beim Eintreffen, nicht beim Schlafengehen.|Guten Abend, Herr Meier.|Guten ___, Herr Meier.|Abend
Gute Nacht|Good night|Wunsch vor dem Schlafengehen.|Nacht ist feminin, deshalb gute statt guten.|Gute Nacht, schlaf gut!|Verabschiedung vor dem Schlafen.|Ich gehe ins Bett. Gute Nacht!|Gute ___, schlaf gut!|Nacht
Auf Wiedersehen|Goodbye|Höfliche Verabschiedung.|Feste Wendung; Wiedersehen ist ein substantivierter Infinitiv.|Vielen Dank und auf Wiedersehen!|Passt nach einem Gespräch am Schalter.|Auf Wiedersehen, Frau Keller.|Auf ___, Frau Keller.|Wiedersehen
Tschüss|Bye|Informelle Verabschiedung.|Interjektion ohne Konjugation.|Tschüss, bis morgen!|Unter Freunden und vielen Kollegen üblich.|Ich muss los. Tschüss!|___, bis morgen!|Tschüss
Danke|Thank you|Drückt Dankbarkeit aus.|Feste Kurzform; auch danke für + Akkusativ.|Danke für deine Hilfe.|Die Präposition für nennt den Grund des Dankes.|Gut, danke.|Danke ___ deine Hilfe.|für
Bitte|Please / you're welcome|Höfliche Bitte oder Antwort auf Dank.|Als Partikel unveränderlich.|Wiederholen Sie das bitte.|Bitte macht die Aufforderung höflicher.|Danke! – Bitte!|Wiederholen Sie das ___.|bitte
Entschuldigung|Excuse me|Leitet eine Frage oder Entschuldigung ein.|Feminines Nomen, hier als feste Wendung.|Entschuldigung, ist dieser Platz frei?|Höflich eine fremde Person ansprechen.|Entschuldigung, ich bin zu spät.|___, ist dieser Platz frei?|Entschuldigung
Willkommen|Welcome|Zeigt Freude über die Ankunft.|Adjektiv, in der Begrüssung ohne Endung.|Herzlich willkommen in Bern!|Herzlich verstärkt die freundliche Begrüssung.|Willkommen in unserem Team!|Herzlich ___ in Bern!|willkommen
Wie geht es dir?|How are you?|Frage nach dem Befinden unter Bekannten.|Dir ist Dativ von du; es ist Subjekt.|Hallo, wie geht es dir?|Du-Form für Freunde.|Wie geht es dir heute?|Wie geht es ___? (du)|dir
Wie geht es Ihnen?|How are you? (formal)|Höfliche Frage nach dem Befinden.|Ihnen ist Dativ der Höflichkeitsform Sie.|Guten Tag, wie geht es Ihnen?|Geeignet im formellen Gespräch.|Frau Meier, wie geht es Ihnen heute?|Wie geht es ___? (Sie)|Ihnen
Mir geht es gut.|I'm fine.|Antwort auf eine Frage zum Befinden.|Mir ist Dativ von ich; gut beschreibt den Zustand.|Danke, mir geht es gut.|Eine vollständige Antwort statt nur gut.|Mir geht es heute sehr gut.|___ geht es gut. (ich)|Mir
Bis morgen|See you tomorrow|Verabschiedung mit erwartetem Treffen am nächsten Tag.|Bis + Zeitangabe.|Tschüss, bis morgen!|Nur passend, wenn ein Treffen morgen erwartet wird.|Wir sehen uns morgen. Bis morgen!|Bis ___! (nächster Tag)|morgen
Bis später|See you later|Verabschiedung bei einem späteren Treffen.|Später ist ein Zeitadverb.|Ich gehe kurz einkaufen. Bis später!|Ein Wiedersehen wird später erwartet.|Bis später im Büro!|Bis ___! (later)|später
Freut mich|Nice to meet you|Freundliche Reaktion beim Kennenlernen.|Kurzform von Es freut mich; mich ist Akkusativ.|Ich bin Lea. – Freut mich!|Reaktion nach einer Vorstellung.|Freut mich, Sie kennenzulernen.|Freut ___! (ich)|mich
sich vorstellen|to introduce oneself|Den eigenen Namen oder persönliche Angaben nennen.|Trennbares reflexives Verb: ich stelle mich vor, du stellst dich vor.|Ich stelle mich kurz vor.|Das Verb steht an Position zwei, vor am Ende.|Darf ich mich vorstellen?|Ich stelle ___ vor.|mich
der Name|name|Bezeichnung einer Person.|Maskulines Nomen; mein Name, die Namen.|Mein Name ist Anna.|Mein zeigt Zugehörigkeit an.|Wie ist Ihr Name?|Mein ___ ist Anna.|Name
heissen|to be called|Den Namen angeben.|Ich heisse, du heisst, Sie heissen.|Ich heisse David.|Das Verb steht direkt nach dem Subjekt.|Wie heissen Sie?|Ich ___ David.|heisse
`),
'a1-en-01':parse(`
Hello|Hallo|A neutral greeting.|Interjection; no verb needed.|Hello, Anna!|Suitable for many everyday meetings.|Hello, is anyone here?|___, Anna!|Hello
Hi|Hallo (informell)|A casual greeting.|Interjection used with friends.|Hi, Sam!|Less formal than Hello.|Hi, how are you?|___, Sam! (casual)|Hi
Good morning|Guten Morgen|Greeting in the morning.|Fixed adjective + noun phrase.|Good morning, everyone!|Useful at the start of work.|Good morning, Ms Lee.|Good ___, everyone!|morning
Good afternoon|Guten Tag (nachmittags)|Greeting after midday.|Fixed phrase, not a farewell.|Good afternoon, how can I help?|Polite at a reception desk.|Good afternoon, Mr Brown.|Good ___, Mr Brown!|afternoon
Good evening|Guten Abend|Greeting in the evening.|Use on arrival rather than before sleep.|Good evening, welcome to our hotel.|A polite evening greeting.|Good evening, everyone.|Good ___, welcome!|evening
Good night|Gute Nacht|Farewell before sleep or at night.|Fixed farewell, not normally a greeting.|Good night, sleep well.|Used when leaving or going to bed.|I'm going to bed. Good night!|Good ___, sleep well.|night
Goodbye|Auf Wiedersehen|Neutral farewell.|Interjection, can stand alone.|Goodbye, and thank you.|Suitable after a formal visit.|Goodbye, Ms Lee.|___, Ms Lee! (farewell)|Goodbye
Thank you|Danke|Expresses gratitude.|Thank takes an object: you.|Thank you for your help.|For introduces the reason for thanks.|Thank you very much.|Thank you ___ your help.|for
Please|Bitte|Makes requests polite.|Can appear at the start or end of a request.|Please sit down.|Softens an instruction.|Speak slowly, please.|Speak slowly, ___.|please
Excuse me|Entschuldigung|Gets attention politely.|Fixed expression with object pronoun me.|Excuse me, is this seat free?|Useful before asking a stranger.|Excuse me, where is the station?|Excuse ___, is this seat free?|me
Welcome|Willkommen|Greets someone arriving.|Welcome to + place.|Welcome to our school!|To introduces the destination.|Welcome to Bern!|Welcome ___ Bern!|to
How are you?|Wie geht es dir/Ihnen?|Asks about someone's wellbeing.|Question order: how + are + you.|Hello, how are you?|Common opening in conversation.|How are you today?|How ___ you?|are
I'm fine.|Mir geht es gut.|Says that you are well.|I'm is short for I am.|I'm fine, thank you.|A polite reply to a greeting.|I'm fine today.|I'm ___, thank you. (well)|fine
See you tomorrow|Bis morgen|Farewell before meeting the next day.|Tomorrow is a time adverb.|See you tomorrow at work.|Use when another meeting is expected.|Bye, see you tomorrow!|See you ___! (next day)|tomorrow
See you later|Bis später|Farewell before a later meeting.|Later is a time adverb.|See you later at the café.|Informal farewell.|See you later, Sam.|See you ___! (später)|later
Nice to meet you|Freut mich|Polite phrase when meeting someone.|Short for It is nice to meet you.|I'm Anna. Nice to meet you.|Used at a first introduction.|Nice to meet you, David.|Nice to ___ you.|meet
introduce yourself|sich vorstellen|Tell others who you are.|Reflexive pronoun changes: myself, yourself.|Please introduce yourself.|A teacher may use this instruction.|I want to introduce myself.|Please introduce ___. (you)|yourself
name|Name|Word identifying a person.|Countable noun: a name, names.|My name is Anna.|My shows possession.|What is your name?|My ___ is Anna.|name
I am|Ich bin|Introduces identity or state.|I takes am; contraction I'm.|I am new here.|New describes the speaker.|I am David.|I ___ David.|am
You're welcome|Gern geschehen|Polite response to thanks.|You're is short for you are.|Thank you! – You're welcome.|Here welcome is a response, not a greeting.|You're welcome, Anna.|You're ___!|welcome
`),
'a1-fr-01':parse(`
Bonjour|Guten Tag|Salutation courante pendant la journée.|Interjection, sans conjugaison.|Bonjour, Madame !|Poli avec une personne inconnue.|Bonjour, je suis nouveau ici.|___, Madame !|Bonjour
Salut|Hallo / Tschüss|Salutation ou formule de départ familière.|Interjection réservée aux situations informelles.|Salut, Léa !|Entre amis, sans titre.|Salut, à demain !|___, Léa ! (familier)|Salut
Bonsoir|Guten Abend|Salutation du soir.|Interjection utilisée à l’arrivée.|Bonsoir, Monsieur !|À distinguer de Bonne nuit.|Bonsoir, bienvenue !|___, Monsieur ! (le soir)|Bonsoir
Bonne nuit|Gute Nacht|Souhait avant de dormir.|Nuit est féminin : bonne, pas bon.|Bonne nuit, dors bien !|Formule de départ avant le sommeil.|Je vais dormir. Bonne nuit !|Bonne ___, dors bien !|nuit
Au revoir|Auf Wiedersehen|Formule de départ polie.|Au est la contraction de à + le.|Au revoir, Madame !|Convient à une conversation formelle.|Merci et au revoir !|Au ___, Madame !|revoir
Merci|Danke|Expression de gratitude.|Merci pour + nom indique la raison.|Merci pour votre aide.|Votre est la forme polie de possession.|Merci beaucoup !|Merci ___ votre aide.|pour
Très bien|Sehr gut|Indique un état ou une appréciation positive.|Très intensifie l’adverbe bien.|Je vais très bien, merci.|Réponse à une question sur la santé.|Très bien, on commence !|Je vais très ___.|bien
À bientôt|Bis bald|Formule de départ avec espoir de se revoir.|À + adverbe de temps.|Au revoir, à bientôt !|Sans date précise.|À bientôt, Léa !|À ___ ! (bald)|bientôt
S’il vous plaît|Bitte|Rend une demande polie.|Formule fixe avec vous; entre amis : s’il te plaît.|Répétez, s’il vous plaît.|Adapté à une personne inconnue.|Un café, s’il vous plaît.|S’il vous ___ !|plaît
Excusez-moi|Entschuldigung|Permet d’attirer l’attention poliment.|Impératif de excuser + moi, avec trait d’union.|Excusez-moi, où est la gare ?|Avant une question à un inconnu.|Excusez-moi, je suis en retard.|Excusez-___ !|moi
Bienvenue|Willkommen|Souhait adressé à une personne qui arrive.|Formule fixe; bienvenue à + lieu.|Bienvenue à Berne !|Accueil d’un visiteur.|Bienvenue dans notre équipe !|___ à Berne !|Bienvenue
Comment vas-tu ?|Wie geht es dir?|Question familière sur le bien-être.|Inversion du verbe vas et du sujet tu.|Salut, comment vas-tu ?|Avec un ami ou un enfant.|Comment vas-tu aujourd’hui ?|Comment vas-___ ?|tu
Comment allez-vous ?|Wie geht es Ihnen?|Question polie sur le bien-être.|Inversion allez-vous, avec trait d’union.|Bonjour, comment allez-vous ?|Avec une personne que l’on vouvoie.|Madame, comment allez-vous ?|Comment allez-___ ?|vous
Je vais bien.|Mir geht es gut.|Réponse positive sur son état.|Aller au présent : je vais, tu vas.|Je vais bien, merci.|Bien décrit l’état de la personne.|Aujourd’hui, je vais bien.|Je ___ bien.|vais
À demain|Bis morgen|Formule de départ jusqu’au lendemain.|À + indication temporelle.|Salut, à demain !|Si l’on prévoit de se revoir demain.|À demain au bureau !|À ___ ! (morgen)|demain
À plus tard|Bis später|Formule de départ pour un moment ultérieur.|Plus tard est une expression de temps.|À plus tard au café !|Souvent entre connaissances.|Salut, à plus tard !|À plus ___ !|tard
Enchanté / enchantée|Freut mich|Réaction lors d’une première rencontre.|Adjectif accordé avec la personne qui parle.|Je suis Paul. – Enchantée !|Ici, la personne qui répond est une femme.|Enchanté de vous rencontrer.|Enchanté de vous ___.|rencontrer
se présenter|sich vorstellen|Dire qui l’on est.|Verbe pronominal : je me présente, tu te présentes.|Je me présente : je suis Léa.|Me correspond au sujet je.|Pouvez-vous vous présenter ?|Je ___ présente.|me
le nom|der Name|Mot qui identifie une personne.|Nom masculin : le nom, les noms.|Mon nom est Martin.|Mon indique la possession.|Quel est votre nom ?|Mon ___ est Martin.|nom
s’appeler|heissen|Indiquer son nom.|Verbe pronominal : je m’appelle, tu t’appelles.|Je m’appelle Léa.|Le pronom me devient m’ devant une voyelle.|Comment vous appelez-vous ?|Je m’___ Léa.|appelle
`)};

// Lesson-based bridge: original editorial entries always take precedence.
import type { FoundationLesson } from './foundation';
export function entriesForLesson(lesson: FoundationLesson): Entry[] {
  const curated = vocabulary8[lesson.id];
  if (curated?.length) return curated;
  const seen = new Set<string>();
  const lang = lesson.course;
  return lesson.vocabulary.filter(([word]) => {
    const key = word.normalize('NFC').trim().toLocaleLowerCase();
    if (!key || seen.has(key)) return false;
    seen.add(key); return true;
  }).map(([word, translation]) => {
    const tokens = word.match(/[\p{L}\p{M}\p{N}]+(?:[’'-][\p{L}\p{M}]+)*/gu) ?? [word];
    const answer = [...tokens].sort((a,b) => b.length-a.length)[0];
    const task = word.replace(answer, '___');
    const context = [...lesson.dialogue, lesson.reading].find(line => line.toLocaleLowerCase().includes(word.replace(/[.!?]+$/, '').toLocaleLowerCase()));
    return {word, translation, meaning: translation, grammar: lesson.grammar.join(' · '), example: word, context: context ?? lesson.theory, second: word, task, answer};
  });
}

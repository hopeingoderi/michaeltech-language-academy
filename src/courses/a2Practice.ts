import type { a2Catalog } from './a2Catalog';

export type Challenge = [prompt:string, answer:string, distractor:string, reason:string];
export type Practice = {
  scene:string;
  brief:string;
  turns:Challenge[];
  roles:string[];
  examples:string[][];
  checks:Challenge[];
  letter:string;
  criteria:string[];
};

export const practice: Record<typeof a2Catalog[number]['id'], Practice> = {
  "a2-de-past": {
    scene: "Im Zug nach Hause",
    brief: "Du triffst einen Freund. Erzähle von deinem gestrigen Ausflug nach Bern.",
    turns: [["Wo warst du gestern?", "Ich bin nach Bern gefahren.", "Ich fahre morgen nach Bern.", "Gestern liegt in der Vergangenheit. Morgen beschreibt einen Plan."], ["Und was hast du dort gemacht?", "Ich habe das Museum besucht.", "Ich bin das Museum besucht.", "Besuchen braucht haben, auch wenn du dafür irgendwohin gehst."]],
    roles: ["Zeit", "Hilfsverb", "Person und Ziel", "Partizip"],
    examples: [["Gestern", "bin", "ich nach Bern", "gefahren."], ["Am Samstag", "sind", "wir nach Thun", "gefahren."], ["Danach", "habe", "ich das Schloss", "besucht."], ["Am Morgen","hast","du den Bus","verpasst."], ["Um zehn","seid","ihr in Bern","angekommen."], ["Am Abend","hat","sie uns","abgeholt."]],
    checks: [["Wie beginnt der Satz mit Gestern?", "Gestern bin ich gewandert.", "Gestern ich bin gewandert.", "Gestern besetzt den ersten Platz. Danach folgt bin."], ["Was passt zu wir?", "Wir sind angekommen.", "Wir haben angekommen.", "Ankommen beschreibt das Erreichen eines Ziels. Verwende sein."]],
    letter: "Gestern bin ich mit dem Zug nach Bern gefahren. Dort habe ich das Museum besucht. Danach habe ich am Fluss gegessen. Am Abend bin ich zurückgefahren.",
    criteria: ["Ich nenne Tag, Ziel und Verkehrsmittel.", "Ich verwende «haben» und «sein» im Perfekt.", "Ich erzähle vier Sätze mit «danach» und einer Rückkehr."],
  },
  "a2-de-appointment": {
    scene: "Am Telefon in der Praxis",
    brief: "Du musst am Dienstag arbeiten. Bitte um einen Termin am Freitag nach zwölf Uhr.",
    turns: [["Passt Ihnen Dienstag um neun Uhr?", "Leider nicht. Könnten wir den Termin auf Freitag verschieben?", "Ja, Dienstag passt mir gut.", "Mit leider nicht lehnst du freundlich ab. Auf Freitag nennt den neuen Tag."], ["Am Freitag sind zehn und vierzehn Uhr frei.", "Vierzehn Uhr passt mir. Können Sie mir den Termin bestätigen?", "Zehn Uhr passt mir besser.", "Nur vierzehn Uhr liegt nach zwölf. Eine Bestätigung verhindert Missverständnisse."]],
    roles: ["Höfliche Frage", "Person", "Was und wann", "Infinitiv"],
    examples: [["Könnten", "wir", "den Termin auf Freitag", "verschieben?"], ["Könnten", "Sie", "den Termin um zwei", "bestätigen?"], ["Dürfte", "ich", "am Freitag", "kommen?"]],
    checks: [["Wie nennst du eine Uhrzeit?", "Um vierzehn Uhr.", "Am vierzehn Uhr.", "Um steht vor der Uhrzeit. Am steht vor dem Wochentag."], ["Was beschreibt eine Änderung?", "Wir verschieben den Termin auf Freitag.", "Wir verschieben den Termin seit Freitag.", "Auf nennt das neue Datum. Seit nennt einen Beginn in der Vergangenheit."]],
    letter: "Guten Tag, ich muss am Dienstag arbeiten. Könnten wir meinen Termin auf Freitag um vierzehn Uhr verschieben? Bitte bestätigen Sie mir den neuen Termin. Vielen Dank!",
    criteria: ["Anrede und Grund", "Neuer Tag mit Uhrzeit", "Bitte um Bestätigung"],
  },
  "a2-de-directions": {
    scene: "Vor dem Bahnhof",
    brief: "Hilf einem Gast zur Post. Der Weg führt geradeaus bis zur Ampel und dann nach links.",
    turns: [["Wie komme ich zur Post?", "Gehen Sie zuerst geradeaus bis zur Ampel.", "Biegen Sie sofort links ab.", "Zuerst kommt die Ampel. Sofort würde den Gast zu früh abbiegen lassen."], ["Ich bin jetzt an der Ampel. Und nun?", "Biegen Sie links ab. Die Post ist rechts.", "Gehen Sie zurück zum Bahnhof.", "Links beschreibt die Richtung. Rechts zeigt, auf welcher Seite das Ziel liegt."]],
    roles: ["Verb", "Anrede", "Weg", "Abschluss"],
    examples: [["Biegen", "Sie", "an der Ampel links", "ab."], ["Gehen", "Sie", "bis zur Brücke", "geradeaus."], ["Überqueren", "Sie", "die Strasse", "an der Ampel."]],
    checks: [["Welche Form passt zu Bahnhof?", "Gehen Sie bis zum Bahnhof.", "Gehen Sie bis zur Bahnhof.", "Zu und dem werden zu zum. Vergleiche: zur Ampel, zum Bahnhof."], ["Wo steht ab?", "Biegen Sie am Park ab.", "Ab biegen Sie am Park.", "Bei der Aufforderung trennt sich ab vom Verb und steht am Ende."]],
    letter: "Gehen Sie zuerst bis zur Ampel. Biegen Sie dann links ab. Überqueren Sie die Strasse. Zum Schluss sehen Sie rechts das Café.",
    criteria: ["Vier Schritte", "Abbiegen und Richtung", "Sichtbarer Orientierungspunkt"],
  },
  "a2-de-delay": {
    scene: "Vor der Sitzung",
    brief: "Die Sitzung beginnt um neun Uhr. Dein Zug fällt aus. Du kommst um Viertel nach neun.",
    turns: [["Wo bist du? Wir fangen gleich an.", "Es tut mir leid, ich komme später, weil mein Zug ausfällt.", "Ich bin schon im Büro.", "Die Entschuldigung und der Grund helfen dem Team, die Situation zu verstehen."], ["Sollen wir auf dich warten?", "Fangt bitte ohne mich an. Ich bin um Viertel nach neun da.", "Ich bin um Viertel vor neun da.", "Nach neun bedeutet 9.15 Uhr. Vor neun wäre 8.45 Uhr."]],
    roles: ["Folge", "Verbindung", "Grund", "Verb am Ende"],
    examples: [["Ich komme später,", "weil", "der Zug", "ausfällt."], ["Ich warte,", "weil", "der Bus Verspätung", "hat."], ["Ich rufe an,", "weil", "ich später", "komme."]],
    checks: [["Was folgt auf deshalb?", "Deshalb nehme ich den Bus.", "Deshalb ich nehme den Bus.", "Deshalb steht an erster Stelle. Das Verb folgt direkt."], ["Welche Zeit liegt zehn Minuten nach acht?", "Zehn nach acht.", "Zehn vor acht.", "Nach bedeutet später als die volle Stunde."]],
    letter: "Entschuldigt bitte die Verspätung. Ich komme später, weil mein Zug ausfällt. Ich bin um Viertel nach neun da.",
    criteria: ["Entschuldigung", "Grund mit weil", "Genaue Ankunftszeit"],
  },
  "en2": {
    scene: "On the way home",
    brief: "A friend asks about your trip to York yesterday. You went by train and explored the old town.",
    turns: [["How did you get to York?", "I took the train.", "I’ll take the train tomorrow.", "Did places the question in the past. Took is the past form of take."], ["Did you visit the castle too?", "No, I didn’t. I explored the old town.", "No, I didn’t visited it.", "Didn’t already marks the past. A short answer can end there."]],
    roles: ["Time", "Who", "Past verb", "Detail"],
    examples: [["Yesterday", "I", "took", "the train to York."], ["On Saturday", "we", "visited", "the old town."], ["After lunch", "we", "didn’t visit", "the castle."]],
    checks: [["Ask about the journey.", "Did you take the train?", "Did you took the train?", "Use take after did. Only one verb needs to mark the past."], ["Which sentence is negative?", "We didn’t walk home.", "We didn’t walked home.", "Use the base form walk after didn’t."]],
    letter: "Last Saturday I took the train to York. I visited the old town. I didn’t go to the castle. I bought a postcard for my sister.",
    criteria: ["Four sentences", "A regular and an irregular verb", "A negative sentence"],
  },
  "a2-en-appointment": {
    scene: "A call to the clinic",
    brief: "You work on Tuesday. You need a new appointment on Friday after midday.",
    turns: [["Can you still come on Tuesday at two?", "I’m working then. Could we move it to Friday?", "Yes, Tuesday at two is fine.", "Explain the conflict first. Then use could we to suggest a change."], ["I have Friday at ten or half past two. Which works for you?", "Half past two, please. Could you confirm by text?", "Ten is perfect. See you then.", "Half past two means 2.30. It’s the only time after midday here."]],
    roles: ["Polite opening", "Person", "Base verb", "Details"],
    examples: [["Could", "we", "move", "the appointment to Friday?"], ["Could", "you", "confirm", "the time by text?"], ["Can", "I", "come", "at half past two?"]],
    checks: [["Which phrase confirms both details?", "On Friday at two.", "At Friday on two.", "Use on before a day and at before a clock time."], ["Which question asks for confirmation?", "Could you confirm the time?", "Could you confirming the time?", "Use confirm directly after could you. No -ing is needed."]],
    letter: "Hello, I have an appointment on Tuesday at two. I have to work that afternoon. Could we move it to Friday at half past two? Please confirm by text. Thank you.",
    criteria: ["Original appointment and reason", "Alternative day and time", "Request for confirmation"],
  },
  "a2-en-directions": {
    scene: "Outside the station",
    brief: "Guide a visitor to the library. Walk past the café first, then turn right at the bank.",
    turns: [["Do I turn at the café?", "No, walk past the café to the bank.", "Yes, go into the café.", "Past means continue beyond the café. The bank is the turning point."], ["I’m at the bank. Which way now?", "Turn right. The library is opposite the park.", "Turn left and walk back to the station.", "Give the direction first. Opposite the park helps the visitor recognise the building."]],
    roles: ["Action", "Direction", "Link", "Landmark"],
    examples: [["Turn", "right", "at", "the bank."], ["Walk", "straight ahead", "to", "the lights."], ["Turn", "left", "before", "the bridge."]],
    checks: [["How do you describe a place across the road?", "It’s opposite the café.", "It’s inside the café.", "Opposite means on the other side, facing the café."], ["Which instruction asks someone to continue beyond a shop?", "Walk past the shop.", "Stop at the shop.", "Past means continue. At marks a specific point."]],
    letter: "Leave my house and turn left. Walk past the school. Turn right at the crossing. The shop is opposite the park.",
    criteria: ["Starting point", "Two turns", "A landmark near the shop"],
  },
  "a2-en-delay": {
    scene: "A delayed train",
    brief: "Meet a friend at the cinema at six. Your train is twenty minutes late. Arrange a new meeting point.",
    turns: [["Are you almost here?", "Sorry, my train is delayed, so I’ll be late.", "Yes, I arrived an hour ago.", "So links the delay to its result. Your friend now knows you are still travelling."], ["What time should we meet and where?", "At twenty past six by the ticket desk.", "At twenty to six by the ticket desk.", "Twenty past six is 6.20. Twenty to six is 5.40."]],
    roles: ["First idea", "Link", "Person or thing", "What happens"],
    examples: [["I’m late", "because", "my train", "is delayed."], ["I missed the bus,", "so", "I", "walked."], ["Please wait", "because", "I’m", "nearly there."]],
    checks: [["How do you give the reason?", "I’m late because I missed the bus.", "I’m late so I missed the bus.", "Because introduces what caused the delay."], ["It is six now. When is ten minutes from now?", "At ten past six.", "At ten to six.", "Ten past six is 6.10. Ten to six is 5.50."]],
    letter: "Sorry, I missed my train. I’ll arrive at twenty past six. Can we meet by the ticket desk instead?",
    criteria: ["Apology and reason", "New arrival time", "Meeting place"],
  },
  "a2-fr-past": {
    scene: "Dans le train du retour",
    brief: "Léa, tu rentres de Lausanne. Tu as pris le train et tu as visité le musée. Raconte ta journée.",
    turns: [["Où es-tu allée hier ?", "Je suis allée à Lausanne en train.", "Je vais à Lausanne demain.", "Hier indique le passé. Avec aller, utilise être. Léa écrit allée."], ["Et après, qu’as-tu fait ?", "J’ai visité le musée.", "Je suis visité le musée.", "Visiter se conjugue avec avoir. Le lieu visité vient après le verbe."]],
    roles: ["Moment", "Sujet", "Auxiliaire", "Participe et détail"],
    examples: [["Hier,", "je", "suis", "allée à Lausanne."], ["Dimanche,", "nous", "avons", "visité le musée."], ["Après le repas,", "elles", "sont", "rentrées en train."]],
    checks: [["Quelle phrase parle de deux garçons ?", "Ils sont partis.", "Ils sont parties.", "Avec être, le participe prend ici la marque du masculin pluriel."], ["Comment parler de ton billet ?", "J’ai acheté un billet.", "Je suis acheté un billet.", "Acheter se conjugue avec avoir. Devant ai, je devient j’."]],
    letter: "Samedi, je suis allée à Lausanne en train. J’ai visité le musée. Ensuite, j’ai mangé au bord du lac. Je suis rentrée le soir.",
    criteria: ["Jour et destination", "Moyen de transport", "Une activité au passé composé"],
  },
  "a2-fr-appointment": {
    scene: "Au téléphone avec le cabinet",
    brief: "Tu travailles mardi. Demande un autre rendez-vous vendredi après douze heures.",
    turns: [["Vous venez toujours mardi à dix heures ?", "Je travaille mardi. Pourrions-nous reporter le rendez-vous à vendredi ?", "Oui, mardi me convient très bien.", "Explique ton problème, puis propose une autre date avec pourrions-nous."], ["Vendredi, il reste neuf heures ou quinze heures.", "Quinze heures, merci. Pouvez-vous confirmer par SMS ?", "Neuf heures, merci.", "Quinze heures correspond à trois heures de l’après-midi. Neuf heures est le matin."]],
    roles: ["Demande", "Infinitif", "Objet", "Précision"],
    examples: [["Pourrions-nous", "reporter", "le rendez-vous", "à vendredi ?"], ["Pouvez-vous", "confirmer", "la date", "par SMS ?"], ["Pourrais-je", "changer", "mon rendez-vous", "de mardi ?"]],
    checks: [["Quelle phrase propose un nouveau jour ?", "On peut reporter la visite à vendredi.", "On peut reporter la visite depuis vendredi.", "À indique le nouveau jour. Depuis indique un point de départ dans le passé."], ["Comment préciser une heure ?", "Vendredi à quinze heures.", "Vendredi en quinze heures.", "À indique une heure précise. En quinze heures exprime une durée."]],
    letter: "Bonjour, je dois travailler mardi pendant mon rendez-vous de dix heures. Pourrions-nous le reporter à vendredi à quinze heures ? Merci de me confirmer la date par SMS.",
    criteria: ["Ancien rendez-vous et raison", "Nouvelle date et heure", "Demande de confirmation"],
  },
  "a2-fr-directions": {
    scene: "Devant la gare",
    brief: "Aide une personne à aller au marché. Il faut aller jusqu’au pont, puis tourner à droite.",
    turns: [["Je tourne ici, devant la gare ?", "Non, allez tout droit jusqu’au pont.", "Oui, tournez tout de suite.", "Jusqu’au pont indique où se termine la première étape."], ["Je suis au pont. Et maintenant ?", "Tournez à droite. Le marché est en face de la poste.", "Tournez à gauche et revenez à la gare.", "Donne la direction, puis un repère pour trouver le marché."]],
    roles: ["Ordre", "Action", "Direction", "Repère"],
    examples: [["D’abord,", "allez", "tout droit", "jusqu’au pont."], ["Puis,", "tournez", "à droite", "après le pont."], ["Enfin,", "continuez", "tout droit", "jusqu’à la poste."]],
    checks: [["Quelle forme convient avec gare ?", "Allez jusqu’à la gare.", "Allez jusqu’au gare.", "Gare est féminin. On dit la gare, donc jusqu’à la gare."], ["Comment guider une personne que tu vouvoies ?", "Prenez la première rue.", "Prends la première rue.", "Prenez correspond à vous. Prends correspond à tu."]],
    letter: "D’abord, sortez de la gare. Puis, allez tout droit jusqu’au pont. Tournez à droite. Enfin, entrez dans le café en face de la poste.",
    criteria: ["Quatre étapes", "D’abord, puis et enfin", "Un repère et une direction"],
  },
  "a2-fr-delay": {
    scene: "Avant la réunion",
    brief: "La réunion commence à neuf heures. Ton bus est en panne. Annonce quinze minutes de retard.",
    turns: [["Tu es déjà au bureau ?", "Excuse-moi, je suis en retard parce que mon bus est en panne.", "Oui, je suis dans la salle.", "Parce que explique la cause du retard. Ton collègue comprend pourquoi tu es absent."], ["On commence sans toi ?", "Oui, j’arrive à neuf heures et quart.", "Oui, j’arrive à neuf heures moins le quart.", "Et quart ajoute quinze minutes. Moins le quart enlève quinze minutes."]],
    roles: ["Première idée", "Lien", "Sujet", "Suite"],
    examples: [["Je suis en retard", "parce que", "mon bus", "est en panne."], ["Le train est parti,", "donc", "je", "prends le bus."], ["Je téléphone", "parce que", "je", "vais arriver tard."]],
    checks: [["Comment introduire une conséquence ?", "Le bus est en panne, donc je marche.", "Le bus est en panne parce que je marche.", "La marche est la conséquence de la panne. Utilise donc."], ["Il est neuf heures. Tu arrives à neuf heures dix. Que dis-tu ?", "J’arrive dans dix minutes.", "J’arrive à dix heures.", "Dans dix minutes indique le temps qui reste avant ton arrivée."]],
    letter: "Excuse-moi, mon bus est en panne. J’arrive à neuf heures et quart. On se retrouve devant le café ?",
    criteria: ["Excuses et raison", "Heure d’arrivée", "Lieu de rencontre"],
  },
};

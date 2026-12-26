import type {Unit} from './catalog';

// Each noun is used with its article. German and French frames use feminine singular forms.
const situations={
  de:[
    ['die Besichtigung','Du suchst eine Wohnung. Du sprichst mit der Hausverwaltung.','Worauf achtest du bei der Besichtigung?','Ich frage, welche Kosten zur Miete dazukommen.'],
    ['die Bestellung','Du bist mit Freunden im Café. Ihr möchtet gemeinsam bestellen.','Was klärst du vor der Bestellung?','Ich frage, ob wir getrennt bezahlen können.'],
    ['die Fahrt','Du planst eine Reise mit dem Zug. Am Schalter brauchst du genaue Informationen.','Was prüfst du vor der Fahrt?','Ich schaue nach, wo ich umsteigen muss.'],
    ['die Übergabe','Du beendest deine Schicht. Eine Kollegin übernimmt deine Aufgaben.','Was ist bei der Übergabe wichtig?','Ich sage, welche Aufgaben noch offen sind.'],
    ['die Ausleihe','Du brauchst ein Buch für deinen Kurs. Du bist zum ersten Mal in der Bibliothek.','Was fragst du vor der Ausleihe?','Ich frage, wann ich das Buch zurückgeben muss.'],
    ['die Feier','In deinem Quartier ist ein Fest geplant. Du sprichst mit einer Nachbarin.','Was besprecht ihr vor der Feier?','Wir klären, wann die Musik endet.'],
    ['die Reparatur','Dein Gerät funktioniert nicht mehr. Du gehst zur Werkstatt.','Was möchtest du vor der Reparatur wissen?','Ich möchte wissen, wie viel sie kostet.'],
    ['die Ernte','Du hilfst im Gemeinschaftsgarten. Ihr verteilt die Aufgaben.','Was organisiert ihr für die Ernte?','Wir teilen ein, wer das Gemüse abholt.'],
    ['die Anmeldung','Du möchtest einen Sprachkurs besuchen. Du rufst im Sekretariat an.','Was klärst du vor der Anmeldung?','Ich frage, welches Niveau zu mir passt.'],
    ['die Sendung','Du hilfst beim Lokalradio. Ihr bereitet ein Interview vor.','Was prüft ihr vor der Sendung?','Wir prüfen, ob die Zitate stimmen.']
  ],
  en:[
    ['the viewing','You are looking for a flat. You meet the letting agent.','What will you ask at the viewing?','I want to know which bills I have to pay separately.'],
    ['the order','You are at a café with friends. You want to order together.','What do you check before placing the order?','I ask if we can pay separately.'],
    ['the journey','You are planning a train trip. You speak to someone at the ticket desk.','What do you check before the journey?','I check where I have to change trains.'],
    ['the handover','Your shift is ending. A colleague is taking over.','What matters at the handover?','I tell my colleague which tasks are still open.'],
    ['the book collection','You need a book for class. This is your first visit to the library.','What do you ask when you collect the book?','I ask when I have to return it.'],
    ['the celebration','Your neighbourhood is planning a party. You speak to a neighbour.','What do you discuss before the celebration?','We agree on a time to stop the music.'],
    ['the repair','Your device has stopped working. You take it to a repair shop.','What do you ask before the repair?','I ask how much it will cost.'],
    ['the harvest','You help at a community garden. The team is sharing out jobs.','What do you organise for the harvest?','We decide who will pick up the vegetables.'],
    ['the registration','You want to take a language course. You call the school office.','What do you need to know before you register?','I ask which level is right for me.'],
    ['the broadcast','You volunteer at a local radio station. You are preparing an interview.','What do you check before the broadcast?','We check that the quotations are accurate.']
  ],
  fr:[
    ['la visite','Tu cherches un appartement. Tu parles à la régie.','Que demandes-tu pendant la visite ?','Je demande quels frais je dois payer en plus du loyer.'],
    ['la commande','Tu es au café avec des amis. Vous commandez ensemble.','Que vérifies-tu avant la commande ?','Je demande si on peut payer séparément.'],
    ['la correspondance','Tu prépares un voyage en train. Tu vas au guichet.','Que vérifies-tu pour la correspondance ?','Je regarde où je dois changer de train.'],
    ['la relève','Tu finis ton service. Une collègue prend ta place.','Que dis-tu au moment de la relève ?','Je précise les tâches qui restent à faire.'],
    ['la réservation','Tu as besoin d’un livre pour ton cours. Tu découvres la bibliothèque.','Que demandes-tu avant la réservation ?','Je demande quand je dois rendre le livre.'],
    ['la fête','Ton quartier organise une fête. Tu parles à une voisine.','Que décidez-vous avant la fête ?','Nous fixons une heure pour arrêter la musique.'],
    ['la réparation','Ton appareil ne fonctionne plus. Tu vas à l’atelier.','Que demandes-tu avant la réparation ?','Je demande combien elle va coûter.'],
    ['la récolte','Tu participes à un jardin partagé. Vous répartissez les tâches.','Que préparez-vous pour la récolte ?','Nous décidons qui viendra chercher les légumes.'],
    ['la première séance','Tu veux suivre un cours de langue. Tu appelles le secrétariat.','Que demandes-tu avant la première séance ?','Je demande quel niveau me convient.'],
    ['la diffusion','Tu aides une radio locale. Vous préparez une interview.','Que vérifiez-vous avant la diffusion ?','Nous vérifions que les citations sont exactes.']
  ]
};

// @ is the topic expression. Brackets identify the construction being taught.
const transfer={
  de:[
    '[Stimmt] es, dass @ morgen stattfindet?',
    'Könnten Sie die Angaben zum Thema «@» bitte [wiederholen]?',
    'Zuerst kläre ich den Termin. [Danach] plane ich @.',
    '@ läuft heute [anders als] gestern.',
    'Ich frage nach, [weil] @ noch nicht bestätigt ist.',
    '[Wenn] @ später stattfindet, ändere ich meinen Plan.',
    'Du [solltest] mehr Zeit für @ einplanen.',
    '[Früher] dauerte @ länger.',
    'Weisst du, [ob] @ heute möglich ist?',
    '[Obwohl] @ länger dauert, halten wir am Termin fest.',
    'Mehr Zeit für @ [wäre] eine sinnvolle Alternative.',
    'Die Angaben zum Thema «@» [werden] geprüft.',
    'Die Verzögerung [könnte] @ erschweren.',
    'Wir fragen nach, [um] @ besser zu planen.',
    '[Einerseits] braucht @ Zeit, andererseits erspart sie uns spätere Rückfragen.',
    'Die Sprecherin erklärte, @ [sei] gut vorbereitet.',
    '[Soweit] die Daten reichen, dauert @ im Schnitt länger.',
    '[Nach Prüfung] der Unterlagen gab das Team grünes Licht für @.',
    '[Sofern] der Termin bestätigt wird, kann @ stattfinden.',
    '@ ist geplant. [Daraus folgt nicht], dass sie gesichert ist.',
    'Bei der Planung für @ hat Genauigkeit [Vorrang vor] Tempo.',
    '[Man könnte einwenden], dass für @ zu wenig Zeit bleibe.',
    '@ wurde [schon wieder] verschoben.',
    '[Es wurde beschlossen], @ zu verschieben.',
    'Die [«Verbesserung»] hat die Wartezeit für @ verdoppelt.',
    'Eine einzelne Beschwerde über @ ist [allenfalls] ein Hinweis auf ein grösseres Problem.',
    'Die Debatte über @ dreht sich [nicht so sehr] um Zeit als vielmehr um Vertrauen.',
    '[Wären Sie so freundlich], @ bis morgen zu bestätigen?',
    'Eine Verzögerung ist für @ [nicht ausgeschlossen].',
    '[In den Worten der Autorin] war @ «ein Wendepunkt».'
  ],
  en:[
    '[Is] @ tomorrow?',
    'Could you [repeat] the details about @, please?',
    'First I check the date. [Then] I plan @.',
    '@ is [different from] what I expected.',
    'I am calling [because] @ is still unconfirmed.',
    '[If] @ starts late, I will change my plans.',
    'You [should] allow more time for @.',
    '@ [used to] take longer.',
    'Do you know [whether] @ can go ahead today?',
    '[Although] @ takes longer, we can still finish on time.',
    'Allowing more time for @ [would] be a practical alternative.',
    'The date for @ [is being checked].',
    'The delay [might] complicate @.',
    'We ask for details [in order to] plan @.',
    '@ takes time. [On the other hand], it saves us a second visit.',
    '[According to] the spokesperson, @ is on schedule.',
    '[Within this sample], @ took longer on average.',
    '[Following a review] of the records, the team approved @.',
    'We can proceed with @ [provided that] the date is confirmed.',
    '@ is on the calendar. [It does not follow] that it is guaranteed.',
    'In planning @, accuracy [takes precedence over] speed.',
    '[One might object] that too little time has been allowed for @.',
    '@ has been postponed [again].',
    '[It was decided] to postpone @.',
    'The [“improvement”] doubled the wait for @.',
    'One complaint about @ is [at most] a sign of a wider problem.',
    'The debate about @ is [less about] time than about trust.',
    '[Would you be so kind] as to confirm @ by tomorrow?',
    'A delay to @ is [not impossible].',
    '[In the author’s words], @ was “a turning point”.'
  ],
  fr:[
    '[Est-ce que] @ est prévue pour demain ?',
    'Pourriez-vous [répéter] les détails concernant @ ?',
    'Je vérifie la date. [Ensuite], je prépare @.',
    'Le programme pour @ est [différent] de celui d’hier.',
    'J’appelle [parce que] @ reste à confirmer.',
    '[Si] @ commence en retard, je changerai mes plans.',
    'Tu [devrais] prévoir plus de temps pour @.',
    'Avant, @ [était] plus longue.',
    'Savez-vous [si] @ est possible aujourd’hui ?',
    '[Bien que] @ prenne du temps, nous gardons la date prévue.',
    'Prévoir plus de temps pour @ [serait] une solution réaliste.',
    'Les informations concernant @ [sont vérifiées].',
    'Ce retard [pourrait] compliquer @.',
    'Nous nous renseignons [afin de] préparer @.',
    '[D’une part], @ prend du temps, d’autre part, elle évite un second déplacement.',
    '[Selon] la porte-parole, @ se déroule comme prévu.',
    '[Dans cet échantillon], @ a duré plus longtemps en moyenne.',
    '[Après examen] du dossier, le groupe a approuvé @.',
    'Nous pouvons maintenir @ [à condition que] la date soit confirmée.',
    '@ figure au calendrier. [Il ne s’ensuit pas] qu’elle soit garantie.',
    'Pour @, la précision [prime sur] la rapidité.',
    '[On pourrait objecter] que le délai prévu pour @ est trop court.',
    '@ a [de nouveau] été reportée.',
    '[Il a été décidé] de reporter @.',
    'Cette [« amélioration »] a doublé le temps d’attente pour @.',
    'Une plainte concernant @ est [tout au plus] un indice.',
    'Le débat sur @ relève [moins de] la gestion du temps que de la confiance.',
    '[Auriez-vous la gentillesse] de confirmer @ avant demain ?',
    '[Il n’est pas exclu] que @ soit retardée.',
    '[Selon les termes de] l’autrice, @ a été « un tournant ».'
  ]
};
export function sceneFor({course,topic,level,skill}:Unit){
  const [noun,context,question,reply]=situations[course][topic];
  const frame=transfer[course][{A2:0,B1:4,B2:9,C1:15,C2:22}[level]+skill];
  const sample=frame.replace('@',noun).replace(/^./u,c=>c.toUpperCase());
  return {noun,context,question,reply,sample};
}

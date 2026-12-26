import type { a2Catalog } from './a2Catalog';

type Guide = [term:string, sample:string, meaning:string, contrast:string, tip:string];
export const guides: Record<typeof a2Catalog[number]['id'], Guide[]> = {
  "a2-de-past": [
    ["Das Perfekt", "Gestern [bin] ich nach Bern [gefahren].", "Mit dem Perfekt erzählst du im Gespräch, was schon passiert ist. Du brauchst zwei Teile. Die Form von sein zeigt, wer gefahren ist. Gefahren sagt, was passiert ist.", "Wir [sind] nach Thun [gefahren].", "Tausche ich gegen wir. Aus „bin“ wird „sind“. „Gefahren“ bleibt gleich."],
    ["Das Hilfsverb", "Ich [habe] eine Fahrkarte gekauft.", "Ein Hilfsverb hilft dir, die Zeit zu bilden. Bei kaufen und besuchen verwendest du haben. Bei einer Fahrt von einem Ort zu einem anderen steht hier sein.", "Ich [bin] zum Bahnhof gegangen.", "Frage dich, welches Verb du verwendest. Gehen braucht hier sein, auch wenn du am Bahnhof eine Fahrkarte kaufst."],
    ["Die Satzklammer", "[Gestern] bin ich mit dem Zug gefahren.", "Du kannst die Zeit an den Anfang stellen. Gestern belegt dann den ersten Platz. Das Hilfsverb bin bleibt an zweiter Stelle und ich folgt danach.", "[Ich] bin gestern mit dem Zug gefahren.", "Beginne einmal mit der Zeit und einmal mit der Person. In beiden Sätzen steht gefahren am Ende."],
  ],
  "a2-de-appointment": [
    ["Höflich fragen", "[Könnten wir] den Termin verschieben?", "Du möchtest etwas ändern und brauchst die Zustimmung der anderen Person. „Könnten wir“ klingt besonders höflich und lässt der Person Raum für eine Antwort.", "[Könnten Sie] mir den Termin bestätigen?", "Mit „Könnten wir“ schlägst du eine gemeinsame Änderung vor. Mit „Könnten Sie“ bittest du die andere Person, etwas zu tun."],
    ["Der Infinitiv", "Könnten wir den Termin [verschieben]?", "Der Infinitiv ist die Grundform im Wörterbuch. Könnten passt schon zur Person. Deshalb steht das zweite Verb in der Grundform am Ende.", "Könnten Sie mich morgen [anrufen]?", "Bei anrufen bleiben an und rufen zusammen. Sprich die Frage zuerst ohne morgen, dann mit morgen."],
    ["Tag und Uhrzeit", "Wir verschieben den Termin [auf Freitag].", "Auf nennt den neuen Tag, wenn sich der Termin ändert. Sobald der Termin feststeht, sagst du am für den Tag und um für die genaue Uhrzeit.", "Der Termin ist [am Freitag um zehn Uhr].", "Am beantwortet die Frage An welchem Tag? Um beantwortet die Frage Um wie viel Uhr?"],
  ],
  "a2-de-directions": [
    ["Die höfliche Aufforderung", "[Gehen Sie] geradeaus.", "Du erklärst einer fremden Person den Weg. Beginne mit der Handlung und setze Sie direkt dahinter. So erkennt die Person sofort, was sie tun soll.", "[Überqueren Sie] die Strasse.", "Gib pro Satz nur eine Anweisung. Eine kurze Pause hilft beim Zuhören."],
    ["Trennbare Verben", "[Biegen] Sie an der Ampel links [ab].", "Das Verb heisst abbiegen. In dieser Aufforderung steht biegen am Anfang. Ab schliesst die Anweisung ab. Dazwischen stehen Ort und Richtung.", "[Biegen] Sie nach der Brücke rechts [ab].", "Höre auf den Unterschied zwischen an der Ampel und nach der Brücke. Wann soll die Person abbiegen?"],
    ["Bis zu einem Ziel", "Gehen Sie [bis zur] Ampel.", "Bis zeigt, wo dieser Teil des Weges endet. Nach zu steht der Dativ. Aus zu der Ampel wird zur Ampel.", "Gehen Sie [bis zum] Bahnhof.", "Bei „der Bahnhof“ verbinden sich zu und dem zu „zum“. Auch bei das Museum sagst du bis zum Museum."],
  ],
  "a2-de-delay": [
    ["Der Grund mit weil", "Ich komme später, [weil] der Bus [ausfällt].", "Warum kommst du später? Der Teil mit weil beantwortet diese Frage. Im Nebensatz rückt das Verb ans Ende. Die Teile von ausfallen stehen hier zusammen.", "Ich warte, [weil] der Zug Verspätung [hat].", "Lies zuerst nur den Grund als eigenen Satz. Der Zug hat Verspätung. Mit weil wandert hat ans Ende."],
    ["Die Folge mit deshalb", "Der Bus fällt aus. [Deshalb nehme] ich den Zug.", "Du kennst den Grund schon und erklärst jetzt die Folge. Deshalb steht auf Platz eins. Das Verb nehme folgt direkt, erst dann kommt ich.", "Mein Zug ist verspätet. [Deshalb rufe] ich an.", "Frage Was mache ich jetzt? Die Antwort ist die Folge. Beginne sie mit deshalb."],
    ["Die Ankunftszeit", "Ich komme [in zehn Minuten].", "In beschreibt die Zeit, die noch vergeht. Wenn es jetzt 8.05 Uhr ist, kommst du zehn Minuten später an. Mit um nennst du die Uhrzeit direkt.", "Ich komme [um Viertel nach acht].", "Beide Angaben meinen hier 8.15 Uhr. Viertel vor acht wäre 7.45 Uhr."],
  ],
  "en2": [
    ["A finished action", "Yesterday we [visited] the old town.", "The past simple tells someone what happened at a finished time. For a regular verb like visit, add -ed. The form stays the same for I, she and we.", "Last Saturday I [walked] around the lake.", "Listen to the endings. Visited has an extra syllable. Walked has only one syllable."],
    ["Irregular verbs", "We [took] the train to York.", "Some verbs change their shape in the past. Learn the two forms in a short phrase. Today we take the train. Yesterday we took the train.", "We [went] home by bus.", "Go becomes went. Change the place or the transport and keep went for a finished trip."],
    ["Questions and negatives", "[Did] you [go] to the castle?", "Did carries the past meaning in a question. The next verb returns to its base form, the word you look up in a dictionary. Use go here, even though the answer can be I went.", "No, I [didn’t go] inside.", "Didn’t means did not. It already tells us the time, so go stays in its base form."],
  ],
  "a2-en-appointment": [
    ["A polite request", "[Could we] move my appointment?", "You have a scheduling problem. “Could we” invites the receptionist to find a solution with you. Leave a short pause after explaining the problem, then ask the question.", "[Could you] confirm the time by text?", "“Could we” suggests a shared decision. “Could you” asks the other person to do something for you."],
    ["The base form", "Could we [move] it to Friday?", "The base form is the verb as it appears in the dictionary. After could and the person, use that form without to, -s or -ed. Here move means change the time.", "Could she [come] at two instead?", "Try changing we to she. The verb stays come because could is already there."],
    ["Day or time?", "Can we move it [to Friday]?", "Use to for the new day when you change an appointment. Once you agree, use on to name the day and at for the clock time.", "It’s [on Friday] [at half past two].", "Half past two means 2.30. Repeat both details before you finish the call."],
  ],
  "a2-en-directions": [
    ["Giving an instruction", "[Walk] to the end of the street.", "Begin with the action. You can leave out you because the listener knows who should move. Add please if you want a softer request.", "Please [turn] left at the lights.", "Say one action at a time. Pause before you give the next instruction."],
    ["A landmark", "Walk [past] the café.", "A landmark is a place the listener can recognise. Past means keep moving until the café is behind you. At tells the listener where to change direction.", "Turn right [at] the bank.", "Picture the route. The café stays behind you. The bank is the point where you turn."],
    ["Finding the entrance", "The library is [opposite] the park.", "Opposite means the two places face each other. Imagine standing at the park and looking across the street. Next to means the places are side by side.", "The entrance is [next to] the café.", "Use opposite for the view across the street. Use next to for the nearest neighbour."],
  ],
  "a2-en-delay": [
    ["Giving a reason", "I’m late [because] I missed the bus.", "Start with the problem. Then answer the question Why? The part after because gives the cause. You can use this pattern when you apologise.", "I’m walking [because] the train was cancelled.", "Ask why the person is walking. The answer comes after because."],
    ["Showing the result", "I missed the bus, [so] I’m late.", "Begin with what happened. So introduces what happens next as a result. The same two ideas can be expressed with because in the other order.", "I’m late [because] I missed the bus.", "Say the cause first with so. Then say the result first with because. The situation stays the same."],
    ["Time remaining", "I’ll arrive [in twenty minutes].", "In tells your friend how long to wait. At gives the time on the clock. If it is six now, twenty minutes from now is 6.20.", "I’ll arrive [at twenty past six].", "Past means after the hour. Twenty to six would be 5.40, forty minutes earlier."],
  ],
  "a2-fr-past": [
    ["Le passé composé", "Léa [est allée] à Lausanne.", "Pour raconter une sortie terminée, utilise deux mots. « Est » est une forme du verbe être. Allée indique le déplacement. Ensemble, ils racontent le voyage de Léa.", "Paul [est allé] à Lausanne.", "Écoute les deux phrases. Allée et allé se prononcent de la même façon. Le changement se voit à l’écrit."],
    ["L’accord avec être", "Elles sont [allées] au musée.", "Avec être, le participe passé s’accorde ici avec la personne qui fait le trajet. Pour Léa, écris allée. Pour Léa et Nina, ajoute aussi un s.", "Ils sont [allés] au musée.", "Le s indique plusieurs personnes. Le e de allées indique ici que le groupe est féminin."],
    ["Le choix de l’auxiliaire", "Nous [avons visité] la ville.", "Un auxiliaire est un verbe qui aide à former un temps. Pour visiter ou acheter, utilise avoir. Pour aller, utilise être. Regarde le verbe qui décrit l’action.", "Nous [sommes allés] en ville.", "On peut parler du même lieu avec deux verbes différents. Compare visiter la ville et aller en ville."],
  ],
  "a2-fr-appointment": [
    ["Une demande polie", "[Pourrions-nous] changer la date ?", "Tu proposes un changement à la personne qui gère les rendez-vous. Pourrions-nous permet de demander son accord avec politesse.", "[Pourriez-vous] confirmer la date ?", "Avec nous, tu proposes de décider ensemble. Avec vous, tu demandes une action à ton interlocuteur."],
    ["L’infinitif", "Pourrions-nous [reporter] le rendez-vous ?", "L’infinitif est la forme du dictionnaire. Après pourrions-nous, le deuxième verbe garde cette forme. Reporter signifie choisir une date plus tardive.", "Pourriez-vous [envoyer] un SMS ?", "Reporter et reporté ont le même son final. Remplace reporter par finir pour entendre la forme attendue."],
    ["La nouvelle date", "On reporte la visite [à vendredi].", "Après reporter, à indique la nouvelle date. Quand tu confirmes le rendez-vous, donne le jour, puis ajoute à devant l’heure.", "Le rendez-vous est [vendredi à quinze heures].", "Quinze heures correspond à trois heures de l’après-midi. Répète la date complète avant de raccrocher."],
  ],
  "a2-fr-directions": [
    ["L’impératif", "[Tournez] à droite.", "L’impératif sert à donner une indication. Tu connais déjà vous tournez. Pour guider une personne, commence directement par tournez. Garde la terminaison -ez.", "[Continuez] tout droit.", "Imagine que tu accompagnes la personne. Donne une seule indication avant de faire une pause."],
    ["La limite du trajet", "Allez [jusqu’au] pont.", "Jusqu’à indique où se termine une étape. Pont est masculin. À et le deviennent au. Avec un nom féminin comme gare, on garde à la.", "Allez [jusqu’à la] gare.", "Dis d’abord le nom avec son article. Le pont donne jusqu’au pont. La gare donne jusqu’à la gare."],
    ["Un point de repère", "Le marché est [en face de] la poste.", "Un point de repère est un lieu facile à reconnaître. En face de indique que les deux endroits se font face. À côté de indique qu’ils sont voisins.", "Le café est [à côté de] la poste.", "Imagine une rue. Pour voir le marché, regarde de l’autre côté. Pour trouver le café, regarde juste à côté."],
  ],
  "a2-fr-delay": [
    ["La cause", "Je suis en retard [parce que] le bus est en panne.", "Pourquoi es-tu en retard ? La partie après parce que donne la raison. Commence par le problème, puis explique ce qui s’est passé.", "Je téléphone [parce que] je vais arriver tard.", "Demande pourquoi la personne téléphone. La réponse se trouve après parce que."],
    ["La conséquence", "Le bus est en panne, [donc] je marche.", "Commence par la cause. Donc annonce le résultat ou la décision qui suit. Tu peux garder la même idée et changer l’ordre avec parce que.", "Je marche [parce que] le bus est en panne.", "Avec donc, la panne vient en premier. Avec parce que, on commence ici par la marche."],
    ["Le temps qui reste", "J’arrive [dans quinze minutes].", "Dans indique combien de temps il faut encore attendre. À indique une heure précise. S’il est neuf heures, quinze minutes plus tard il sera neuf heures et quart.", "J’arrive [à neuf heures et quart].", "Et quart ajoute quinze minutes. Moins le quart retire quinze minutes à l’heure annoncée."],
  ],
};

import {lazy,Suspense,useRef,useState} from 'react';
import type {Course} from '../courses/catalog';
import {speechPlayback} from '../audio/speechPlayback';
import './academyInfo.css';

const WordLibrary=lazy(()=>import('./WordLibrary'));
const info={
 de:{
  labels:['Datenschutz','Nutzungsregeln','Hilfe und Lerntipps','Schliessen','Nach oben'],
  panels:[
   [['Dein Konto','Für die Anmeldung verwendet die Academy Supabase. Beim Registrieren gibst du deinen Namen, deine E-Mail-Adresse und ein Passwort an.'],
    ['Dein Lernfortschritt','Abgeschlossene Lektionen, Testergebnisse, Vokabelwiederholungen und Einstufungsergebnisse werden deinem Konto zugeordnet und über Supabase synchronisiert.'],
    ['Auf diesem Gerät','Der Browser speichert unter anderem Anmeldedaten für die Sitzung, Einstellungen und Entwürfe des Einstufungstests. Wenn du die Websitedaten löschst, kannst du lokale Entwürfe verlieren. Dein Konto wird dadurch nicht gelöscht.'],
    ['Website und Audio','GitHub Pages liefert die Website aus. Für die Aussprache nutzt dein Browser die gewählte Stimme. Je nach Gerät und Stimme kann Text an einen externen Sprachdienst übermittelt werden. Gib in Übungen keine vertraulichen Daten ein.']],
   [['Dein Zugang','Nutze dein eigenes Konto und halte dein Passwort geheim. Melde dich auf gemeinsam genutzten Geräten nach dem Lernen ab.'],
    ['Fair lernen','Respektiere die Privatsphäre anderer. Versuche nicht, auf fremde Konten zuzugreifen oder den Betrieb der Academy zu stören.'],
    ['Einstufung','Das Testergebnis hilft dir bei der Kurswahl. Es ist kein offizielles Sprachzertifikat.']],
   [['Wo beginne ich?','Wähle unter Kurse eine Sprache und ein Niveau. Wenn du unsicher bist, starte den Einstufungstest auf der Startseite.'],
    ['Wie übe ich das Sprechen?','Höre eine Zeile im Dialog. Sprich sie nach und ersetze dann eine Person oder eine Zeitangabe.'],
    ['Wie behalte ich neue Wörter?','Wechsle bei den Karten die Richtung und tippe das Wort aus dem Gedächtnis ein. Markiere schwierige Wörter und wiederhole sie vor dem Verlassen der Lektion.'],
    ['Kein Ton?','Prüfe die Lautstärke und die Audioeinstellungen. Wähle eine Stimme für deine Lernsprache und starte die Wiedergabe erneut.']]
  ]},
 en:{
  labels:['Privacy','Use policy','Help and study tips','Close','Back to top'],
  panels:[
   [['Your account','The Academy uses Supabase for sign-in. You provide your name, email address and password when registering.'],
    ['Your progress','Completed lessons, exercise scores, vocabulary reviews and placement results are linked to your account and synced through Supabase.'],
    ['On this device','Your browser stores session information, preferences and placement test drafts. Clearing site data can remove local drafts. It does not delete your account.'],
    ['Website and audio','GitHub Pages serves the website. Your browser reads text using the selected voice. Depending on the device and voice, text may go to an external speech service. Keep confidential details out of exercises.']],
   [['Your account','Use your own account and keep your password private. Sign out after studying on shared devices.'],
    ['Fair use','Respect other learners’ privacy. Do not access other accounts or interfere with the service.'],
    ['Placement','Your test result helps you choose a course. It is not an official language certificate.']],
   [['Where do I start?','Choose a language and level under Courses. If you are unsure, take the placement test on the homepage.'],
    ['How do I practise speaking?','Listen to one line of a dialogue. Repeat it, then change the person or the time.'],
    ['How do I remember new words?','Reverse your flashcards and type each term from memory. Mark difficult words and review them before leaving the lesson.'],
    ['No sound?','Check the volume and audio settings. Choose a voice for your target language and try playback again.']]
  ]},
 fr:{
  labels:['Confidentialité','Règles d’utilisation','Aide et conseils','Fermer','Haut de page'],
  panels:[
   [['Ton compte','L’Academy utilise Supabase pour la connexion. Lors de l’inscription, tu indiques ton nom, ton adresse e-mail et un mot de passe.'],
    ['Ta progression','Les leçons terminées, les scores, les révisions de vocabulaire et les résultats du test de niveau sont associés à ton compte et synchronisés via Supabase.'],
    ['Sur cet appareil','Ton navigateur conserve des informations de session, des préférences et les brouillons du test de niveau. Effacer les données du site peut supprimer ces brouillons sans supprimer ton compte.'],
    ['Site et audio','GitHub Pages héberge le site. Ton navigateur utilise la voix sélectionnée. Selon la voix et l’appareil, le texte peut être transmis à un service vocal externe. Évite les informations confidentielles dans les exercices.']],
   [['Ton accès','Utilise ton propre compte et garde ton mot de passe secret. Déconnecte-toi après avoir utilisé un appareil partagé.'],
    ['Respect des autres','Respecte la vie privée des autres. Ne tente pas d’accéder à leur compte ni de perturber le fonctionnement du site.'],
    ['Niveau','Le résultat du test t’aide à choisir un cours. Il ne constitue pas un certificat officiel de langue.']],
   [['Par où commencer ?','Choisis une langue et un niveau dans les cours. En cas de doute, passe le test de niveau sur la page d’accueil.'],
    ['Comment travailler l’oral ?','Écoute une phrase du dialogue. Répète-la en changeant la personne ou le moment.'],
    ['Comment retenir les mots ?','Inverse les cartes et écris le mot de mémoire. Marque les mots difficiles et révise-les avant de quitter la leçon.'],
    ['Pas de son ?','Vérifie le volume et les réglages audio. Choisis une voix pour la langue étudiée et relance la lecture.']]
  ]}
};
export function AcademyInfo({lang,course="de",compact=false}:{lang:Course;course?:Course;compact?:boolean}){
 const library=useRef<HTMLDialogElement>(null);
 const [opened,open]=useState(false);
 const title={de:'Wortschatz A1–C2',en:'Vocabulary A1–C2',fr:'Vocabulaire A1–C2'}[lang];
 const ref=useRef<HTMLDialogElement>(null);
 const [panel,set]=useState(0);
 const {labels,panels}=info[lang];
 return <div className="academy-info" lang={lang}>
  {labels.slice(0,compact?2:3).map((s,i)=><button key={s} type="button" aria-haspopup="dialog" onClick={()=>{
    speechPlayback.stop();set(i);ref.current?.showModal();ref.current?.scrollTo(0,0);
  }}>{s}</button>)}
  {!compact && <button type="button" aria-haspopup="dialog" onClick={()=>{speechPlayback.stop();open(true);library.current?.showModal()}}>{title}</button>}
  {!compact && <button type="button" onClick={()=>{document.querySelector<HTMLElement>('.mt-header-brand')?.focus();window.scrollTo(0,0)}}>{labels[4]} ↑</button>}
  <dialog ref={ref} aria-labelledby="academy-info-title">
   <div className="info-top"><h2 id="academy-info-title">{labels[panel]}</h2>
    <button type="button" onClick={()=>ref.current?.close()}>{labels[3]} ×</button></div>
   {panels[panel].map(([title,body])=><section key={title}><h3>{title}</h3><p>{body}</p></section>)}
  </dialog>
  {!compact && <dialog className="wl-dialog" ref={library} aria-labelledby="wl-title" onClose={()=>{speechPlayback.stop();open(false)}}>
    <div className="info-top"><h2 id="wl-title">{title}</h2><button type="button" onClick={()=>library.current?.close()}>{labels[3]} ×</button></div>
    {opened&&<Suspense fallback={<progress/>}><WordLibrary course={course} lang={lang}/></Suspense>}
  </dialog>}
 </div>;
}

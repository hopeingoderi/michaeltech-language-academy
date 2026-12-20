import React from 'react';
import type { PlacementCourse, Level } from './placementBank';
import type { PlacementResult } from './placementEngine';
import type { PlacementDraft } from './placementDraft';
import { LEVELS } from './placementBank';
import type { PlacementSnapshot } from './placementProfile';

export const recommendationsCopy = {
  de: {
    title:'Dein persönlicher Lernweg', intro:'Deine letzten Einstufungen helfen dir, auf einer passenden Stufe zu beginnen.',
    test:'Einstufungstest', resume:'Test fortsetzen', viewResult:'Ergebnis anzeigen', paused:'Pausierter Test', passed:'Bestanden', early:'Vorzeitig abgeschlossen', retake:'Erneut testen', recommended:'Empfohlener Einstieg', noResult:'Noch keine abgeschlossene Einstufung',
    notAvailable:'Lektionen dieser Stufe sind noch nicht verfügbar.', open:'Empfohlenen Kurs öffnen', browse:'Alle Stufen ansehen',
    loading:'Einstufungsergebnisse werden geladen…', syncing:'Einstufungsergebnisse werden synchronisiert…',
    ready:'Einstufungsdaten aktuell', error:'Einstufung konnte nicht vollständig synchronisiert werden.',
    retry:'Erneut synchronisieren', advisory:'Vorläufige Lernempfehlung, keine offizielle Zertifizierung.',
    unknown:'Noch keine bestätigte Einstufung', last:'Letzter Test',
  },
  en: {
    title:'Your personal learning path', intro:'Your latest placement results help you start at a suitable level.',
    test:'Placement test', resume:'Resume test', viewResult:'View result', paused:'Paused test', passed:'Passed', early:'Finished early', retake:'Retake test', recommended:'Recommended starting level', noResult:'No completed assessment yet',
    notAvailable:'Lessons at this level are not available yet.', open:'Open recommended course', browse:'Browse all levels',
    loading:'Loading placement results…', syncing:'Synchronizing placement results…',
    ready:'Placement data up to date', error:'Placement results could not be fully synchronized.',
    retry:'Retry synchronization', advisory:'Provisional learning recommendation, not an official certificate.',
    unknown:'No confirmed assessment yet', last:'Last test',
  },
  fr: {
    title:'Votre parcours personnalisé', intro:'Les résultats de vos derniers tests vous aident à commencer au niveau adapté.',
    test:'Test de positionnement', resume:'Reprendre le test', viewResult:'Voir le résultat', paused:'Test en pause', passed:'Réussi', early:'Terminé avant la fin', retake:'Refaire le test', recommended:'Niveau de départ conseillé', noResult:'Aucun test terminé',
    notAvailable:'Les leçons de ce niveau ne sont pas encore disponibles.', open:'Ouvrir le cours recommandé', browse:'Voir tous les niveaux',
    loading:'Chargement des résultats…', syncing:'Synchronisation des résultats…',
    ready:'Données de positionnement à jour', error:'Les résultats des tests n’ont pas pu être entièrement synchronisés.',
    retry:'Réessayer la synchronisation', advisory:'Recommandation provisoire, non équivalente à un certificat officiel.',
    unknown:'Pas encore de résultat confirmé', last:'Dernier test',
  },
} as const;

export function PlacementSyncNotice({language,profile,onRetry}: {language:PlacementCourse;profile:PlacementSnapshot;onRetry:()=>void}) {
  const t = recommendationsCopy[language];
  return <div className="mt-placement-sync" data-state={profile.state}>
    <span role="status">{t[profile.state]}{profile.pendingCount > 0 ? ` · ${profile.pendingCount}` : ''}</span>
    {profile.state === 'error' && <button type="button" className="secondary" onClick={onRetry}>{t.retry}</button>}
  </div>;
}
export function PlacementRecommendation({language,result,profile,available,draft}: {language:PlacementCourse;result?:PlacementResult;profile:PlacementSnapshot;available:(level:Level)=>boolean;draft?:PlacementDraft | null}) {
  const t = recommendationsCopy[language];
  return <div className="mt-path-recommendation">
    {result ? <>
      <div><span>{t.recommended}</span><strong>{result.recommended}</strong></div>
      <small>{t.last}: {new Date(result.completedAt).toLocaleDateString(language === 'de' ? 'de-CH' : language === 'fr' ? 'fr-CH' : 'en-GB')}</small>
      {result.completion === 'early' && <small>{t.early} · {t.passed}: {result.highestPassed}</small>}
      {!available(result.recommended) && <small>{t.notAvailable}</small>}
    </> : <span>{profile.state === 'ready' ? t.noResult : profile.state === 'error' ? t.unknown : t.loading}</span>}
    {draft?.kind === 'active' && <small className="mt-path-draft">{t.paused}: {LEVELS[draft.stage]} · {draft.answers.length + 1}/6{draft.scores.length > 0 ? ` · ${t.passed}: ${draft.scores[draft.scores.length-1].level}` : ''}</small>}
  </div>;
}

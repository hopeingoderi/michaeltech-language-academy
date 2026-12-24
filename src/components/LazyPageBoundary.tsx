import { Component, Suspense, type ReactNode } from 'react';
import type { Lang } from '../content';

const messages = {
  de: { loading:'Inhalte werden geladen …', error:'Dieser Bereich konnte nicht geladen werden. Prüfe deine Internetverbindung.', back:'Zurück', reload:'Seite neu laden' },
  en: { loading:'Loading content …', error:'This section could not be loaded. Check your internet connection.', back:'Back', reload:'Reload page' },
  fr: { loading:'Chargement du contenu …', error:'Impossible de charger cette section. Vérifie ta connexion Internet.', back:'Retour', reload:'Recharger la page' }
};

type Props = { language:Lang; onBack:()=>void; children:ReactNode };

class PageErrorBoundary extends Component<Props,{failed:boolean}> {
  state = {failed:false};
  static getDerivedStateFromError() {return {failed:true};}
  render() {
    const t=messages[this.props.language];
    if(!this.state.failed) return this.props.children;
    return <section className="tile" role="alert">
      <h2>{t.error}</h2>
      <button type="button" className="secondary" onClick={this.props.onBack}>{t.back}</button>{' '}
      <button type="button" className="primary" onClick={()=>window.location.reload()}>{t.reload}</button>
    </section>;
  }
}

// Only the requested page suspends. The header and main navigation stay usable.
export default function LazyPageBoundary({language,onBack,children}:Props) {
  return <PageErrorBoundary language={language} onBack={onBack}>
    <Suspense fallback={<section className="tile" role="status" aria-live="polite" aria-busy="true"><p>{messages[language].loading}</p></section>}>
      {children}
    </Suspense>
  </PageErrorBoundary>;
}

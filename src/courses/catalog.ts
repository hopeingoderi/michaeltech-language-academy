export const languages = ['de', 'en', 'fr'] as const;
export type Course = typeof languages[number];
export const levels = ['A1','A2','B1','B2','C1','C2'] as const;
export const targets = [40,40,50,60,70,80];
export const names = {de:{de:'Deutsch',en:'Englisch',fr:'Französisch'},en:{de:'German',en:'English',fr:'French'},fr:{de:'Allemand',en:'Anglais',fr:'Français'}};
export const topics = {
 de:['Begrüssung, Familie, Präsens','Alltag, Perfekt, Modalverben','Erfahrungen, Nebensätze, Meinungen','Argumentation, Passiv, Konjunktiv II','Fachsprache, indirekte Rede, Stil','Nuancen, Rhetorik, komplexe Texte'],
 en:['Greetings, family, present simple','Daily life, past simple, comparisons','Experiences, opinions, conditionals','Argumentation, passive voice, reported speech','Academic language, register, cohesion','Nuance, rhetoric, complex texts'],
 fr:['Salutations, famille, présent','Vie quotidienne, passé composé, comparaisons','Expériences, opinions, imparfait','Argumentation, subjonctif, discours indirect','Langue académique, registre, cohésion','Nuances, rhétorique, textes complexes']
};

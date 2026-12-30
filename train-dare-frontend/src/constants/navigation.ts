/** Identifiants partagés entre la navigation et le footer. */
export const SECTION_IDS = [
  'accueil',
  'apropos',
  'programmes',
  'coaching',
  'temoignages',
  'blog',
  'faq',
  'carriere',
  'contact',
] as const;

export type SectionId = (typeof SECTION_IDS)[number];

/** Les autres destinations restent des sections de l'accueil. */
export const PAGE_PATHS: Record<string, string> = {
  accueil: '/',
  apropos: '/a-propos',
  programmes: '/programmes',
  coaching: '/coaching',
  blog: '/blog',
  contact: '/contact',
};

/** Libellés affichés dans le menu et le footer */
export const SECTION_LABELS: Record<string, string> = {
  accueil: 'Accueil',
  apropos: 'À propos',
  programmes: 'Programmes',
  coaching: 'Coaching',
  temoignages: 'Témoignages',
  blog: 'Blog',
  faq: 'FAQ',
  carriere: 'Carrière',
  contact: 'Contact',
};

/** Sections visibles dans la barre de navigation (sans temoignages et faq) */
export const NAV_SECTION_IDS = SECTION_IDS.filter(
  (s) => s !== 'temoignages' && s !== 'faq'
);

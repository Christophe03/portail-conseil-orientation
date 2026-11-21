// Choices offered by the « Je trouve ma formation » search. No data import:
// safe to use in client components (home hero form).

/** Séries du Bac, les plus fréquentes d'abord. */
export const SERIES_OPTIONS = [
  { value: 'tse', label: 'TSE — Sciences Exactes' },
  { value: 'tsexp', label: 'TSEXP — Sciences Expérimentales' },
  { value: 'tss', label: 'TSS — Sciences Sociales' },
  { value: 'tll', label: 'TLL — Lettres et Langues' },
  { value: 'tseco', label: 'TSECO — Sciences Économiques' },
  { value: 'tal', label: 'TAL — Arts et Lettres' },
  { value: 'cf', label: 'CF — Comptabilité et Finance' },
  { value: 'gc', label: 'GC — Génie Civil' },
  { value: 'gco', label: 'GCO — Génie Civil Ouvrages' },
  { value: 'gm', label: 'GM — Génie Mécanique' },
  { value: 'gmi', label: 'GMI — Génie Mécanique Industriel' },
  { value: 'geln', label: 'GELN — Génie Électrique (Électronique)' },
  { value: 'gen', label: 'GEN — Génie Électrique (Électrotechnique)' },
] as const;

/** Domaines d'études. `key` renvoie aux mots-clés de DOMAIN_KEYWORDS (cos-data-matcher). */
export const DOMAIN_OPTIONS = [
  { value: 'sante', key: 'santé', label: 'Santé & Médecine' },
  { value: 'informatique', key: 'informatique', label: 'Informatique & Numérique' },
  { value: 'gestion', key: 'gestion', label: 'Gestion, Commerce & Finance' },
  { value: 'droit', key: 'droit', label: 'Droit & Sciences politiques' },
  { value: 'genie', key: 'génie', label: 'Génie & Technique' },
  { value: 'agronomie', key: 'agronomie', label: 'Agriculture & Environnement' },
  { value: 'mines', key: 'mines', label: 'Mines, Géologie & Énergie' },
  { value: 'enseignement', key: 'enseignement', label: 'Enseignement' },
  { value: 'lettres', key: 'lettres', label: 'Lettres, Langues & Sciences humaines' },
  { value: 'journalisme', key: 'journalisme', label: 'Journalisme & Communication' },
] as const;

export const CITY_OPTIONS = ['Bamako', 'Kati', 'Ségou', 'Sikasso', 'Kayes', 'Mopti', 'Gao', 'Koutiala', 'Kita', 'Tombouctou'] as const;

export function serieLabel(value?: string) {
  return SERIES_OPTIONS.find((s) => s.value === value)?.label;
}

export function domainOption(value?: string) {
  return DOMAIN_OPTIONS.find((d) => d.value === value);
}

/** Entrée de l'index de recherche globale (/search-index.json). Clés courtes : index plus léger. */
export type SearchKind = 'page' | 'metier' | 'domaine' | 'serie' | 'publique' | 'faculte' | 'licence' | 'privee';
export type SearchEntry = { k: SearchKind; t: string; s?: string; u: string };

import priveesData from '@/data/universites_privees.json';
import seriesMaliData from '@/data/series_mali.json';
import { slugify } from '@/lib/utils';
import { normalizeCity } from '@/lib/cities';
import { DOMAIN_KEYWORDS, extractFees, fold, hasKeyword } from '@/lib/cos-data-matcher';
import { domainOption } from '@/lib/orientation-options';

type Licence = { nom: string; debouche?: string[] };
type Faculte = { nom: string; abre?: string; condition?: string; frais?: string; licence?: Licence[] };
type SerieGroupe = { nom: string; universite?: { nom: string; fac?: Faculte[] }[] };
type Privee = {
  ID: string;
  Nom: string;
  Sigle?: string;
  Localisation?: string;
  Adresse?: string;
  Contact?: string | number;
};

const seriesMali = seriesMaliData as unknown as SerieGroupe[];
const privees = priveesData as unknown as Privee[];

export type PublicFaculteResult = {
  abre?: string;
  nom: string;
  condition?: string;
  frais?: string;
  licences: { nom: string; debouches: string[] }[];
};

export type PublicResult = {
  nom: string;
  url: string;
  groupe: string;
  facultes: PublicFaculteResult[];
};

export type PrivateResult = {
  id: string;
  nom: string;
  sigle?: string;
  ville: string;
  contact?: string;
  url: string;
};

export type OrientationQuery = { serie?: string; domaine?: string; ville?: string };

export function privateSlug(u: { ID: string; Nom: string; Sigle?: string }) {
  return `${u.Sigle ? slugify(u.Sigle) : slugify(u.Nom)}-${slugify(u.ID || u.Nom)}`;
}

/**
 * Formations accessibles pour une série, un domaine et une ville.
 * - Publiques : universités du groupe de la série, réduites aux facultés dont une licence
 *   (ou le nom de la faculté) correspond au domaine.
 * - Privées : seul le nom indique le domaine (pas de filières dans les données) ; filtrées par ville.
 */
export function findFormations({ serie, domaine, ville }: OrientationQuery) {
  const domainKey = domainOption(domaine)?.key;
  const keywords = domainKey ? DOMAIN_KEYWORDS[domainKey] || [] : [];
  const matchesDomain = (text: string) => keywords.length === 0 || keywords.some((kw) => hasKeyword(fold(text), kw));
  const foldedSerie = serie ? fold(serie) : '';

  const publiques: PublicResult[] = [];
  const seen = new Set<string>();

  for (const groupe of seriesMali) {
    if (foldedSerie && !hasKeyword(fold(groupe.nom), foldedSerie)) continue;

    for (const univ of groupe.universite || []) {
      if (!univ.nom || seen.has(univ.nom)) continue;

      const facultes: PublicFaculteResult[] = [];
      for (const fac of univ.fac || []) {
        const facMatches = matchesDomain(`${fac.nom} ${fac.abre || ''}`);
        const licences = (fac.licence || [])
          .filter((l) => facMatches || matchesDomain(l.nom))
          .map((l) => ({ nom: l.nom.trim(), debouches: (l.debouche || []).map((d) => d.trim()).filter(Boolean) }));
        if (licences.length === 0 && !facMatches) continue;
        facultes.push({
          abre: fac.abre,
          nom: fac.nom,
          condition: fac.condition?.trim(),
          frais: extractFees(fac.frais),
          licences,
        });
      }
      if (facultes.length === 0) continue;

      // « Université de Ségou » n'est pas à Bamako : respecter la ville demandée quand le nom l'indique
      if (ville) {
        const otherCity = ['Ségou', 'Kati', 'Sikasso', 'Kayes', 'Mopti', 'Gao', 'Tombouctou', 'Koutiala', 'Kita', 'Koulikoro']
          .find((c) => hasKeyword(fold(univ.nom), c));
        if (otherCity && otherCity !== ville) continue;
        if (!otherCity && ville !== 'Bamako') continue;
      }

      seen.add(univ.nom);
      publiques.push({
        nom: univ.nom,
        url: `/universites/publiques/${slugify(groupe.nom)}/${slugify(univ.nom)}`,
        groupe: groupe.nom,
        facultes,
      });
    }
  }

  // Les universités avec le plus de licences correspondantes d'abord
  publiques.sort(
    (a, b) =>
      b.facultes.reduce((n, f) => n + f.licences.length, 0) - a.facultes.reduce((n, f) => n + f.licences.length, 0)
  );

  const privateResults: PrivateResult[] = [];
  if (keywords.length > 0 || ville) {
    for (const u of privees) {
      if (!u.Nom) continue;
      if (keywords.length > 0 && !matchesDomain(`${u.Nom} ${u.Sigle || ''}`)) continue;
      const city = normalizeCity(u.Localisation);
      if (ville && city !== ville) continue;
      privateResults.push({
        id: u.ID,
        nom: u.Nom.trim(),
        sigle: u.Sigle?.trim(),
        ville: city,
        contact: u.Contact ? String(u.Contact).trim() : undefined,
        url: `/universites/privees/${privateSlug(u)}`,
      });
    }
  }

  return { publiques, privees: privateResults };
}

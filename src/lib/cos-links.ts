import seriesMaliData from '@/data/series_mali.json';
import seriesData from '@/data/series.json';
import priveesData from '@/data/universites_privees.json';
import { slugify } from '@/lib/utils';
import { privateSlug } from '@/lib/orientation';
import { METIERS } from '@/lib/metiers';

// Les modèles recopient parfois mal un lien du contexte (mot oublié dans le slug) : l'élève tombe alors
// sur une page introuvable. On vérifie chaque lien interne d'une réponse contre les vraies pages du site.

const STATIC_PAGES = [
  '/', '/orientation', '/universites', '/universites/publiques', '/universites/privees', '/universites/series',
  '/bourses', '/inscription', '/test-orientation', '/metiers', '/download', '/support', '/about', '/docs', '/features', '/privacy',
];

let validPaths: Set<string> | null = null;

function getValidPaths(): Set<string> {
  if (validPaths) return validPaths;
  const paths = new Set<string>(STATIC_PAGES);
  for (const g of seriesMaliData as unknown as { nom: string; universite?: { nom: string }[] }[]) {
    const groupe = `/universites/publiques/${slugify(g.nom)}`;
    paths.add(groupe);
    for (const u of g.universite || []) paths.add(`${groupe}/${slugify(u.nom)}`);
  }
  for (const s of seriesData as unknown as { abre: string }[]) paths.add(`/universites/series/${slugify(s.abre)}`);
  for (const p of priveesData as unknown as { ID: string; Nom: string; Sigle?: string }[]) {
    if (p.Nom) paths.add(`/universites/privees/${privateSlug(p)}`);
  }
  for (const m of METIERS) paths.add(`/metiers/${m.slug}`);
  validPaths = paths;
  return paths;
}

function tokens(slug: string) {
  return new Set(slug.split(/[-/]/).filter((t) => t.length > 2));
}

/** Page existante la plus proche d'un lien abîmé, si la ressemblance est nette ; sinon null. */
function closestPath(path: string): string | null {
  const parent = path.slice(0, path.lastIndexOf('/'));
  const wanted = tokens(path.slice(path.lastIndexOf('/') + 1));
  if (wanted.size === 0) return null;
  let best: string | null = null;
  let bestScore = 0;
  for (const candidate of Array.from(getValidPaths())) {
    if (candidate.slice(0, candidate.lastIndexOf('/')) !== parent) continue;
    const have = tokens(candidate.slice(candidate.lastIndexOf('/') + 1));
    let common = 0;
    wanted.forEach((t) => {
      if (have.has(t)) common += 1;
    });
    const score = common / Math.max(wanted.size, have.size);
    if (score > bestScore) {
      bestScore = score;
      best = candidate;
    }
  }
  return bestScore >= 0.6 ? best : null;
}

/**
 * Corrige les liens internes Markdown d'une réponse : lien valide → inchangé ; lien abîmé mais
 * reconnaissable → corrigé ; lien inconnu → texte simple (pas de page 404).
 */
export function sanitizeInternalLinks(markdown: string): string {
  const valid = getValidPaths();
  return markdown.replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, (full, label: string, href: string) => {
    const [pathWithQuery, hash = ''] = href.split('#');
    const [path, query = ''] = pathWithQuery.split('?');
    const clean = path.length > 1 ? path.replace(/\/+$/, '') : path;
    if (valid.has(clean)) return full;
    const fixed = closestPath(clean);
    if (fixed) return `[${label}](${fixed}${query ? `?${query}` : ''}${hash ? `#${hash}` : ''})`;
    return label;
  });
}

import { NextResponse } from 'next/server';
import seriesData from '@/data/series.json';
import seriesMaliData from '@/data/series_mali.json';
import priveesData from '@/data/universites_privees.json';
import { facultyAnchor, slugify } from '@/lib/utils';
import { normalizeCity } from '@/lib/cities';
import { privateSlug } from '@/lib/orientation';
import { METIERS } from '@/lib/metiers';
import { DOMAIN_OPTIONS, type SearchEntry } from '@/lib/orientation-options';

// Static index for the header search: built once at build time, fetched by the
// browser only when the search dialog opens.
export const dynamic = 'force-static';


type Serie = { abre: string; nom: string };
type Faculte = { nom: string; abre?: string; licence?: { nom: string }[] };
type Groupe = { nom: string; universite?: { nom: string; fac?: Faculte[] }[] };
type Privee = { ID: string; Nom: string; Sigle?: string; Localisation?: string };

export function GET() {
  const entries: SearchEntry[] = [];

  for (const d of DOMAIN_OPTIONS) {
    entries.push({ k: 'domaine', t: d.label, s: 'Toutes les formations du domaine', u: `/orientation?domaine=${d.value}` });
  }

  entries.push(
    { k: 'page', t: 'Bourse nationale : simulateur et démarches', s: 'CENOU · MONCENOU', u: '/bourses' },
    { k: 'page', t: 'S’inscrire sur Campus Mali', s: 'Préinscription pas à pas', u: '/inscription' },
    { k: 'page', t: 'Test d’orientation : je ne sais pas quoi choisir', s: '5 questions', u: '/test-orientation' },
  );

  for (const m of METIERS) {
    entries.push({ k: 'metier', t: m.nom, s: 'Métier · études qui y mènent', u: `/metiers/${m.slug}` });
  }

  for (const s of seriesData as unknown as Serie[]) {
    entries.push({ k: 'serie', t: `${s.abre} — ${s.nom}`, s: 'Série du Bac', u: `/universites/series/${slugify(s.abre)}` });
  }

  const seenUniv = new Set<string>();
  const seenLicence = new Set<string>();
  for (const groupe of seriesMaliData as unknown as Groupe[]) {
    for (const univ of groupe.universite || []) {
      const univUrl = `/universites/publiques/${slugify(groupe.nom)}/${slugify(univ.nom)}`;
      if (!seenUniv.has(univ.nom)) {
        seenUniv.add(univ.nom);
        entries.push({ k: 'publique', t: univ.nom.trim(), s: 'Université publique', u: univUrl });
        for (const fac of univ.fac || []) {
          entries.push({
            k: 'faculte',
            t: fac.abre ? `${fac.abre} — ${fac.nom.trim()}` : fac.nom.trim(),
            s: univ.nom.trim(),
            u: `${univUrl}#${facultyAnchor(fac)}`,
          });
        }
      }
      for (const fac of univ.fac || []) {
        for (const lic of fac.licence || []) {
          const key = `${lic.nom}|${fac.abre || fac.nom}`;
          if (seenLicence.has(key)) continue;
          seenLicence.add(key);
          entries.push({
            k: 'licence',
            t: lic.nom.trim(),
            s: `${fac.abre || fac.nom} · ${univ.nom.trim()}`,
            u: `${univUrl}#${facultyAnchor(fac)}`,
          });
        }
      }
    }
  }

  for (const p of priveesData as unknown as Privee[]) {
    if (!p.Nom) continue;
    entries.push({ k: 'privee', t: p.Nom.trim(), s: `École privée · ${normalizeCity(p.Localisation)}`, u: `/universites/privees/${privateSlug(p)}` });
  }

  return NextResponse.json(entries, {
    headers: { 'Cache-Control': 'public, max-age=3600, s-maxage=86400' },
  });
}

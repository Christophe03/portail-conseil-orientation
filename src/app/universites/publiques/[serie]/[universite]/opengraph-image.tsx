import series from '@/data/series_mali.json';
import { slugify } from '@/lib/utils';
import { extractFees } from '@/lib/cos-data-matcher';
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/lib/og-image';

// Runtime edge : la version Node de @vercel/og ne trouve pas sa police sous Windows.
export const runtime = 'edge';
export const alt = 'Université publique du Mali : facultés, conditions d’accès et frais';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

type Groupe = { nom: string; universite?: { nom: string; fac?: { frais?: string }[] }[] };

export default function Image({ params }: { params: { serie: string; universite: string } }) {
  const groupe = (series as unknown as Groupe[]).find((g) => slugify(g.nom) === params.serie);
  const univ = groupe?.universite?.find((u) => slugify(u.nom) === params.universite);
  if (!groupe || !univ) {
    return renderOgImage({ kicker: 'Université publique', title: 'Universités publiques du Mali' });
  }

  const facs = univ.fac || [];
  const fees = facs
    .map((f) => extractFees(f.frais))
    .filter((x): x is string => Boolean(x && /FCFA$/.test(x)))
    .map((x) => Number(x.replace(/\D/g, '')))
    .filter((n) => n > 0);
  const minFee = fees.length ? `inscription dès ${String(Math.min(...fees)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} FCFA` : '';

  return renderOgImage({
    kicker: 'Université publique',
    title: univ.nom,
    subtitle: [`Bac ${groupe.nom}`, `${facs.length} faculté${facs.length > 1 ? 's' : ''} et instituts`, minFee].filter(Boolean).join(' · '),
  });
}

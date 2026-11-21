import { findMetierFormations, getMetier } from '@/lib/metiers';
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/lib/og-image';

// Runtime edge : la version Node de @vercel/og ne trouve pas sa police sous Windows.
export const runtime = 'edge';
export const alt = 'Métier : les études qui y mènent au Mali';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image({ params }: { params: { slug: string } }) {
  const metier = getMetier(params.slug);
  if (!metier) {
    return renderOgImage({ kicker: 'Métiers', title: 'Quel métier, quelles études au Mali ?' });
  }

  const n = findMetierFormations(metier).length;
  return renderOgImage({
    kicker: 'Métier',
    title: `Devenir ${metier.nom.toLowerCase()}`,
    subtitle: `${n} formation${n > 1 ? 's' : ''} publique${n > 1 ? 's' : ''} au Mali · séries, conditions d’accès et frais`,
  });
}

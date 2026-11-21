import privees from '@/data/universites_privees.json';
import { normalizeCity } from '@/lib/cities';
import { slugify } from '@/lib/utils';
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/lib/og-image';

// Runtime edge : la version Node de @vercel/og ne trouve pas sa police sous Windows.
export const runtime = 'edge';
export const alt = 'École privée agréée au Mali : adresse et contacts';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

type Privee = { ID: string; Nom: string; Sigle?: string; Localisation?: string };

export default function Image({ params }: { params: { slug: string } }) {
  const ecole = (privees as unknown as Privee[]).find(
    (u) => u.Nom && `${u.Sigle ? slugify(u.Sigle) : slugify(u.Nom)}-${slugify(u.ID || u.Nom)}` === params.slug
  );
  if (!ecole) {
    return renderOgImage({ kicker: 'École privée agréée', title: 'Universités et écoles privées du Mali' });
  }

  return renderOgImage({
    kicker: 'École privée agréée',
    title: ecole.Nom.trim(),
    subtitle: `${normalizeCity(ecole.Localisation)} · adresse, téléphone et WhatsApp`,
  });
}

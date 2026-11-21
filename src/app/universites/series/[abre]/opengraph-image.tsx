import series from '@/data/series.json';
import { slugify } from '@/lib/utils';
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/lib/og-image';

// Runtime edge : la version Node de @vercel/og ne trouve pas sa police sous Windows.
export const runtime = 'edge';
export const alt = 'Série du Bac au Mali : universités accessibles et débouchés';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

type Serie = { abre: string; nom: string };

export default function Image({ params }: { params: { abre: string } }) {
  const serie = (series as unknown as Serie[]).find((s) => slugify(s.abre) === params.abre);
  if (!serie) {
    return renderOgImage({ kicker: 'Séries du Bac', title: 'Les séries du Bac au Mali' });
  }

  return renderOgImage({
    kicker: `Série ${serie.abre}`,
    title: serie.nom,
    subtitle: 'Universités accessibles, matières et débouchés après le Bac',
  });
}

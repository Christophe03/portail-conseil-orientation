import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/lib/og-image';

// Runtime edge : la version Node de @vercel/og ne trouve pas sa police sous Windows (chemin mal converti).
export const runtime = 'edge';
export const alt ="Conseil d'Orientation Mali — Où étudier après le Bac au Mali ?";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    kicker: 'Orientation après le Bac',
    title: 'Où étudier après le Bac au Mali ?',
    subtitle: 'Universités publiques et privées, conditions d’accès, frais et bourse CENOU.',
  });
}

import { ImageResponse } from 'next/og';

// Gabarit commun des images de partage (WhatsApp, Facebook, X, Google Discover) : 1200×630.
export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = 'image/png';

type OgProps = {
  /** Petite ligne au-dessus du titre (ex. « Université publique »). */
  kicker: string;
  title: string;
  /** Une ligne d'information utile (frais, séries, contact…). */
  subtitle?: string;
};

function clamp(text: string, max: number) {
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
}

export function renderOgImage({ kicker, title, subtitle }: OgProps) {
  const shortTitle = clamp(title, 90);
  const titleSize = shortTitle.length > 60 ? 56 : shortTitle.length > 36 ? 66 : 78;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'linear-gradient(135deg, #0e3a6a 0%, #13508F 55%, #3B9DF8 100%)',
          color: 'white',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              background: 'rgba(255,255,255,0.16)',
              border: '2px solid rgba(255,255,255,0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 30,
              fontWeight: 800,
            }}
          >
            CO
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 30, fontWeight: 800 }}>Conseil d’Orientation Mali</div>
            <div style={{ fontSize: 20, color: '#cfe6ff' }}>Orientation post-bac gratuite</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div
            style={{
              display: 'flex',
              alignSelf: 'flex-start',
              fontSize: 24,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: 2,
              color: '#0e3a6a',
              background: '#ffffff',
              borderRadius: 999,
              padding: '8px 22px',
            }}
          >
            {clamp(kicker, 40)}
          </div>
          <div style={{ fontSize: titleSize, fontWeight: 800, lineHeight: 1.08, letterSpacing: -1 }}>{shortTitle}</div>
          {subtitle && <div style={{ fontSize: 30, color: '#e3f0ff', lineHeight: 1.3 }}>{clamp(subtitle, 110)}</div>}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 24, color: '#cfe6ff' }}>
          <div style={{ display: 'flex' }}>Universités · Bourses · Campus Mali · Conseiller IA</div>
          <div style={{ display: 'flex', fontWeight: 700, color: '#ffffff' }}>conseil-orientation-mali.com</div>
        </div>
      </div>
    ),
    OG_SIZE
  );
}

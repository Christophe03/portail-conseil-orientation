import { track as vercelTrack } from '@vercel/analytics';

type Props = Record<string, string | number | boolean | null>;

/**
 * Événement de mesure produit (recherche sans résultat, simulation de bourse…).
 * Envoyé à Vercel Analytics et, s'il est configuré, à Google Analytics.
 * Ne jamais y mettre de donnée personnelle (nom, téléphone, moyenne exacte).
 */
export function trackEvent(name: string, props: Props = {}) {
  try {
    vercelTrack(name, props);
  } catch {
    // la mesure ne doit jamais casser l'interface
  }
  try {
    const gtag = (window as unknown as { gtag?: (event: string, eventName: string, params: Props) => void }).gtag;
    gtag?.('event', name, props);
  } catch {
    // idem
  }
}

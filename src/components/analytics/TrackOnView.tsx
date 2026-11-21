'use client';

import { useEffect } from 'react';
import { trackEvent } from '@/lib/track';

/** Envoie un événement de mesure à l'affichage d'une page serveur (ex. résultats /orientation). */
export function TrackOnView({ name, props }: { name: string; props: Record<string, string | number | boolean | null> }) {
  const key = JSON.stringify(props);
  useEffect(() => {
    trackEvent(name, JSON.parse(key));
  }, [name, key]);
  return null;
}

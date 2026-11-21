'use client';

import { useEffect } from 'react';

/**
 * Défile jusqu'à l'ancre de l'URL (#fac-fst…) une fois la page hydratée.
 * Le navigateur le fait seul au premier rendu, mais Next peut remettre le scroll en haut ensuite.
 */
export function ScrollToHash() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }));
    return () => cancelAnimationFrame(frame);
  }, []);

  return null;
}

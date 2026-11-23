'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { ChatLauncher } from '@/components/chat/ChatLauncher';

// Bannière et préférences cookies : utiles, mais pas pour le premier affichage. On les charge
// quand le navigateur est libre, pour ne pas allonger le temps de blocage du JavaScript (TBT).
const CookieBanner = dynamic(() => import('@/components/ui/CookieBanner').then((m) => m.CookieBanner), { ssr: false });
const CookiePreferences = dynamic(() => import('@/components/ui/CookiePreferences').then((m) => m.CookiePreferences), {
  ssr: false,
});

/** Widgets globaux non essentiels au premier rendu : COS (au clic) et cookies (au repos). */
export function DeferredWidgets() {
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    // Safari ne connaît pas requestIdleCallback : repli sur un simple délai
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(() => setIdle(true), { timeout: 3000 });
      return () => window.cancelIdleCallback(id);
    }
    const t = window.setTimeout(() => setIdle(true), 1500);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <>
      <ChatLauncher />
      {idle && (
        <>
          <CookieBanner />
          <CookiePreferences />
        </>
      )}
    </>
  );
}

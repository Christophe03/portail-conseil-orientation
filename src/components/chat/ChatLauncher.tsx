'use client';

import { useCallback, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { Bot } from 'lucide-react';

// Le widget COS (framer-motion, rendu Markdown, logique d'envoi) n'est téléchargé qu'au premier
// clic : il ne pèse plus sur l'affichage initial des pages.
const loadChatWidget = () => import('@/components/chat/ChatWidget');
const ChatWidget = dynamic(() => loadChatWidget().then((m) => m.ChatWidget), { ssr: false });

/** Bouton léger (CSS seul) qui charge puis ouvre COS. Même apparence que le bouton du widget. */
export function ChatLauncher() {
  const [loaded, setLoaded] = useState(false);

  const open = useCallback(() => setLoaded(true), []);
  // Précharger le code dès que l'intention est probable (survol, focus clavier)
  const prefetch = useCallback(() => {
    loadChatWidget().catch(() => undefined);
  }, []);

  // D'autres éléments du site peuvent demander l'ouverture de COS
  useEffect(() => {
    if (loaded) return;
    window.addEventListener('open-cos-chatbot', open);
    return () => window.removeEventListener('open-cos-chatbot', open);
  }, [loaded, open]);

  if (loaded) return <ChatWidget defaultOpen />;

  return (
    <div className="no-index fixed bottom-5 right-5 z-50 sm:bottom-6 sm:right-6">
      <button
        type="button"
        onClick={open}
        onMouseEnter={prefetch}
        onFocus={prefetch}
        onTouchStart={prefetch}
        aria-label="Ouvrir COS, le conseiller d'orientation IA"
        title="COS · Conseiller d'orientation IA"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-white/40 bg-gradient-to-tr from-[#13508F] to-[#3B9DF8] text-white shadow-2xl shadow-[#13508F]/40 transition-transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-[#3B9DF8]/40 active:scale-95 sm:h-16 sm:w-16"
      >
        <Bot className="h-7 w-7 text-white drop-shadow-md transition-transform duration-200 group-hover:scale-110 sm:h-8 sm:w-8" aria-hidden="true" />
        <span className="absolute right-1 top-1 flex h-3.5 w-3.5 sm:right-1.5 sm:top-1.5" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
          <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-[#13508F] bg-emerald-400" />
        </span>
      </button>
    </div>
  );
}

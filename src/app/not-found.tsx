import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page introuvable',
  robots: { index: false, follow: true },
};

const LINKS = [
  { href: '/orientation', label: 'Trouver ma formation', text: 'Par série du Bac et domaine' },
  { href: '/universites', label: 'Universités', text: 'Publiques et écoles privées agréées' },
  { href: '/bourses', label: 'Bourse CENOU', text: 'Barème et simulateur' },
  { href: '/metiers', label: 'Métiers', text: 'Les études qui y mènent' },
];

/** Page 404 : répond avec un vrai statut 404 et propose les accès principaux au lieu d'une impasse. */
export default function NotFound() {
  return (
    <div className="min-h-[70vh] bg-slate-50/70 dark:bg-[#0a192f] pt-28 pb-16 sm:pt-36">
      <div className="container-custom max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-wider text-[#3B9DF8] mb-2">Erreur 404</p>
        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight">
          Cette page n’existe pas ou a changé d’adresse
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
          L’établissement ou la page que vous cherchez n’est plus à cette adresse. Utilisez la recherche (loupe en haut de l’écran)
          ou repartez de l’une de ces rubriques :
        </p>
        <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="flex h-full flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#112240] p-4 shadow-card hover:border-[#13508F]/40 dark:hover:border-[#3B9DF8]/40 transition-colors"
              >
                <span className="font-bold text-slate-900 dark:text-white">{l.label}</span>
                <span className="text-sm text-slate-600 dark:text-slate-300">{l.text}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/" className="mt-6 inline-flex text-sm font-semibold text-[#13508F] dark:text-[#3B9DF8] hover:underline">
          ← Retour à l’accueil
        </Link>
      </div>
    </div>
  );
}

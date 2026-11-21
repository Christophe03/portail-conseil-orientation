import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import { METIERS, findMetierFormations } from '@/lib/metiers';
import { BreadcrumbStructuredData } from '@/components/seo/StructuredData';

export const metadata: Metadata = {
  title: 'Métiers et études au Mali — Quelle formation pour quel métier ?',
  description:
    'Médecin, développeur, comptable, juriste, enseignant, agronome… Pour chaque métier, les licences publiques qui y mènent au Mali, les séries du Bac acceptées, les conditions d’accès et les frais.',
  alternates: { canonical: '/metiers' },
};

export default function MetiersPage() {
  const items = METIERS.map((m) => ({ ...m, count: findMetierFormations(m).length })).filter((m) => m.count > 0);

  return (
    <div className="min-h-screen bg-slate-50/70 dark:bg-[#0a192f] pt-24 pb-16 sm:pt-32 sm:pb-24">
      <BreadcrumbStructuredData items={[{ name: 'Accueil', item: '/' }, { name: 'Métiers', item: '/metiers' }]} />
      <div className="container-custom max-w-5xl">
        <header className="mb-6">
          <p className="text-xs font-bold uppercase tracking-wider text-[#3B9DF8] mb-2">Du métier à la formation</p>
          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight">Quel métier veux-tu faire ?</h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
            Choisis un métier : tu vois les licences qui y mènent au Mali, les séries acceptées, les conditions d’accès et les frais.
            Tu hésites encore ? <Link href="/test-orientation" className="font-semibold text-[#13508F] dark:text-[#3B9DF8] hover:underline">Fais le test d’orientation</Link>.
          </p>
        </header>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {items.map((m) => (
            <li key={m.slug}>
              <Link
                href={`/metiers/${m.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#112240] p-4 shadow-card hover:border-[#13508F]/40 dark:hover:border-[#3B9DF8]/40 transition-colors"
              >
                <span className="flex items-center justify-between gap-2 font-bold text-slate-900 dark:text-white group-hover:text-[#13508F] dark:group-hover:text-[#3B9DF8]">
                  {m.nom}
                  <ArrowRightIcon className="h-4 w-4 flex-shrink-0 transition-transform group-hover:translate-x-1" />
                </span>
                <span className="mt-1 text-sm text-slate-600 dark:text-slate-300">{m.intro}</span>
                <span className="mt-2 text-xs font-semibold text-[#3B9DF8]">{m.count} formation{m.count > 1 ? 's' : ''} publique{m.count > 1 ? 's' : ''}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

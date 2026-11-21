import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowRightIcon, BanknotesIcon, CheckBadgeIcon } from '@heroicons/react/24/outline';
import { METIERS, findMetierFormations, getMetier } from '@/lib/metiers';
import { domainOption } from '@/lib/orientation-options';
import { BreadcrumbStructuredData } from '@/components/seo/StructuredData';

export function generateStaticParams() {
  return METIERS.map((m) => ({ slug: m.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const metier = getMetier(params.slug);
  if (!metier) return { title: 'Métier introuvable', robots: { index: false } };
  const title = `Devenir ${metier.nom.toLowerCase()} au Mali — Études, séries et universités`;
  const description = `${metier.intro} Les licences publiques qui y mènent au Mali, les séries du Bac acceptées, les conditions d’accès et les frais d’inscription.`;
  return { title, description, alternates: { canonical: `/metiers/${metier.slug}` }, openGraph: { title, description, url: `/metiers/${metier.slug}` } };
}

const VISIBLE = 12;

export default function MetierPage({ params }: { params: { slug: string } }) {
  const metier = getMetier(params.slug);
  if (!metier) notFound();

  const formations = findMetierFormations(metier);
  const series = Array.from(new Set(formations.flatMap((f) => f.series)));
  const domaine = domainOption(metier.domaine);

  return (
    <div className="min-h-screen bg-slate-50/70 dark:bg-[#0a192f] pt-24 pb-16 sm:pt-32 sm:pb-24">
      <BreadcrumbStructuredData
        items={[
          { name: 'Accueil', item: '/' },
          { name: 'Métiers', item: '/metiers' },
          { name: metier.nom, item: `/metiers/${metier.slug}` },
        ]}
      />
      <div className="container-custom max-w-4xl">
        <nav aria-label="Fil d'Ariane" className="mb-4 flex flex-wrap items-center gap-y-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          <Link href="/" className="hover:text-[#13508F]">Accueil</Link>
          <span className="mx-2">/</span>
          <Link href="/metiers" className="hover:text-[#13508F]">Métiers</Link>
          <span className="mx-2">/</span>
          <span className="font-medium text-slate-900 dark:text-white">{metier.nom}</span>
        </nav>

        <header className="mb-6">
          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight">Devenir {metier.nom.toLowerCase()}</h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">{metier.intro}</p>
        </header>

        <section aria-labelledby="en-bref" className="mb-8 rounded-2xl border border-[#13508F]/20 dark:border-[#3B9DF8]/25 bg-white dark:bg-[#112240] p-4 sm:p-6 shadow-card">
          <h2 id="en-bref" className="text-base sm:text-lg font-black text-slate-900 dark:text-white mb-3">En bref</h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-slate-50 dark:bg-[#0a192f] p-3">
              <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Séries du Bac qui y mènent</dt>
              <dd className="mt-1 font-bold text-slate-900 dark:text-white">{series.length ? series.join(' · ') : '—'}</dd>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-[#0a192f] p-3">
              <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Formations publiques</dt>
              <dd className="mt-1 font-bold text-slate-900 dark:text-white">{formations.length} licence{formations.length > 1 ? 's' : ''} ou diplôme{formations.length > 1 ? 's' : ''}</dd>
            </div>
          </dl>
        </section>

        <section aria-labelledby="formations">
          <h2 id="formations" className="text-lg sm:text-xl font-black text-slate-900 dark:text-white mb-4">Où étudier dans le public</h2>
          <ul className="space-y-3">
            {formations.slice(0, VISIBLE).map((f) => (
              <li key={`${f.universite}-${f.faculte}-${f.licence}`} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#112240] p-4 shadow-card">
                <p className="font-bold text-slate-900 dark:text-white">{f.licence}</p>
                <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">{f.faculte} — {f.universite}</p>
                <div className="mt-2 flex flex-col sm:flex-row sm:flex-wrap gap-1.5 sm:gap-x-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  {f.condition && (
                    <span className="flex items-start gap-1.5">
                      <CheckBadgeIcon className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-600" />
                      <span><span className="font-semibold">Accès :</span> {f.condition}</span>
                    </span>
                  )}
                  {f.frais && (
                    <span className="flex items-start gap-1.5">
                      <BanknotesIcon className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-600" />
                      <span><span className="font-semibold">Inscription :</span> {f.frais}</span>
                    </span>
                  )}
                </div>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  Séries : {f.series.join(' · ')} · Débouchés : {f.debouches.slice(0, 4).join(', ')}
                </p>
                <Link href={f.url} className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#13508F] dark:text-[#3B9DF8] hover:underline">
                  Voir la faculté <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </li>
            ))}
          </ul>
          {formations.length > VISIBLE && (
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold text-[#13508F] dark:text-[#3B9DF8]">
                Voir les {formations.length - VISIBLE} autres formations
              </summary>
              <ul className="mt-3 space-y-2">
                {formations.slice(VISIBLE).map((f) => (
                  <li key={`${f.universite}-${f.faculte}-${f.licence}`} className="text-sm">
                    <Link href={f.url} className="font-semibold text-slate-900 dark:text-white hover:underline">{f.licence}</Link>
                    <span className="text-slate-500 dark:text-slate-400"> — {f.faculte}, {f.universite}</span>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </section>

        {domaine && (
          <aside className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-[#13508F] p-5 text-white">
            <p className="text-sm sm:text-base">Écoles privées et autres formations du domaine <strong>{domaine.label}</strong></p>
            <Link href={`/orientation?domaine=${domaine.value}`} className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-[#13508F] whitespace-nowrap">
              Voir les formations <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </aside>
        )}
      </div>
    </div>
  );
}

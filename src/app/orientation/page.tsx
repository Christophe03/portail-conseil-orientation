import Link from 'next/link';
import type { Metadata } from 'next';
import {
  AcademicCapIcon,
  ArrowRightIcon,
  BanknotesIcon,
  BuildingOffice2Icon,
  CheckBadgeIcon,
  MapPinIcon,
  PhoneIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';
import { findFormations } from '@/lib/orientation';
import { CITY_OPTIONS, DOMAIN_OPTIONS, SERIES_OPTIONS, domainOption, serieLabel } from '@/lib/orientation-options';
import { OrientationForm } from '@/components/orientation/OrientationForm';
import { TrackOnView } from '@/components/analytics/TrackOnView';
import { BreadcrumbStructuredData, FAQStructuredData } from '@/components/seo/StructuredData';

const ORIENTATION_FAQS = [
  {
    question: 'Comment choisir sa formation après le Bac au Mali ?',
    answer:
      "Sélectionnez votre série du Baccalauréat (TSE, TSExp, TSECO, TSS, TLL, TAL, etc.) et le domaine qui vous attire sur Conseil d'Orientation Mali. Vous obtenez immédiatement la liste des universités publiques (avec conditions d'accès et frais d'État) et des écoles privées agréées correspondantes.",
  },
  {
    question: 'Quelle est la différence entre université publique et école privée au Mali ?',
    answer:
      "Les universités publiques maliennes (USTTB, USJPB, USSGB, ULSHB, etc.) sont accessibles via Campus Mali avec des frais d'inscription fixés par l'État et ouvrent droit à la bourse CENOU selon le barème. Les écoles et instituts privés agréés proposent des inscriptions directes avec des frais de scolarité propres à chaque établissement.",
  },
];

export const metadata: Metadata = {
  title: 'Trouver ma formation après le Bac',
  description:
    'Indiquez votre série et le domaine qui vous attire : universités publiques et écoles privées du Mali, conditions d\'accès et frais d\'inscription.',
  alternates: { canonical: '/orientation' },
};

type SearchParams = { serie?: string; domaine?: string; ville?: string };

const PRIVATE_LIMIT = 24;

function pick<T extends string>(value: string | undefined, allowed: readonly T[]): T | undefined {
  return value && (allowed as readonly string[]).includes(value) ? (value as T) : undefined;
}

function firstPhone(contact?: string) {
  const digits = (contact?.split(/[/;,]/)[0] || '').replace(/\D/g, '');
  const local = digits.startsWith('223') && digits.length === 11 ? digits.slice(3) : digits;
  return local.length === 8 ? local : undefined;
}

export default function OrientationPage({ searchParams }: { searchParams: SearchParams }) {
  const serie = pick(searchParams.serie, SERIES_OPTIONS.map((s) => s.value));
  const domaine = pick(searchParams.domaine, DOMAIN_OPTIONS.map((d) => d.value));
  const ville = pick(searchParams.ville, CITY_OPTIONS);
  const hasQuery = Boolean(serie || domaine);

  const { publiques, privees } = hasQuery ? findFormations({ serie, domaine, ville }) : { publiques: [], privees: [] };
  const domainLabel = domainOption(domaine)?.label;
  const criteria = [serie && serieLabel(serie)?.split(' — ')[0], domainLabel, ville].filter(Boolean).join(' · ');
  const directoryHref = '/universites/privees';

  return (
    <div className="min-h-screen bg-slate-50/70 dark:bg-[#0a192f] pt-24 pb-16 sm:pt-32 sm:pb-24">
      <BreadcrumbStructuredData
        items={[
          { name: 'Accueil', item: '/' },
          { name: 'Trouver ma formation', item: '/orientation' },
        ]}
      />
      <FAQStructuredData faqs={ORIENTATION_FAQS} />
      <div className="container-custom max-w-5xl">
        <header className="mb-6 sm:mb-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#3B9DF8] mb-2">Orientation post-bac</p>
          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight">
            Trouver ma formation
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
            Indiquez votre série et le domaine qui vous attire : vous voyez où vous inscrire, à quelles conditions et pour combien.
          </p>
        </header>

        <OrientationForm serie={serie} domaine={domaine} ville={ville} showCity />

        {!hasQuery && (
          <section className="mt-8" aria-labelledby="popular-title">
            <h2 id="popular-title" className="text-sm font-bold text-slate-700 dark:text-slate-200 mb-3">
              Ou commencez par un domaine :
            </h2>
            <div className="flex flex-wrap gap-2">
              {DOMAIN_OPTIONS.map((d) => (
                <Link
                  key={d.value}
                  href={`/orientation?domaine=${d.value}`}
                  className="px-3.5 py-2 rounded-xl text-sm font-semibold bg-white dark:bg-[#112240] border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#13508F] hover:text-[#13508F] dark:hover:text-[#3B9DF8] transition-colors"
                >
                  {d.label}
                </Link>
              ))}
            </div>
          </section>
        )}

        {hasQuery && (
          <>
            <TrackOnView
              name="orientation_search"
              props={{ serie: serie || 'toutes', domaine: domaine || 'tous', ville: ville || 'tout', publiques: publiques.length, privees: privees.length }}
            />
            <p className="mt-6 mb-6 text-sm text-slate-600 dark:text-slate-300" role="status">
              <span className="font-bold text-slate-900 dark:text-white">{criteria}</span> :{' '}
              <span className="font-bold text-[#13508F] dark:text-[#3B9DF8]">{publiques.length}</span> université(s) publique(s)
              {' · '}
              <span className="font-bold text-[#13508F] dark:text-[#3B9DF8]">{privees.length}</span> école(s) privée(s)
            </p>

            {/* Universités publiques */}
            <section aria-labelledby="public-title" className="mb-10">
              <h2 id="public-title" className="flex items-center gap-2 text-lg sm:text-xl font-black text-slate-900 dark:text-white mb-1">
                <AcademicCapIcon className="w-5 h-5 text-[#13508F] dark:text-[#3B9DF8]" />
                Universités publiques
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-4">
                Frais d’inscription fixés par l’État. Conditions d’accès officielles.
              </p>

              {publiques.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-6 text-sm text-slate-600 dark:text-slate-300">
                  Aucune université publique ne propose ce domaine pour {serie ? 'cette série' : 'ces critères'}
                  {ville ? ` à ${ville}` : ''}. Essayez sans la ville, ou un domaine voisin.
                </div>
              ) : (
                <div className="space-y-4">
                  {publiques.map((u) => (
                    <article
                      key={u.url}
                      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#112240] p-4 sm:p-6 shadow-card"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                        <h3 className="min-w-0 text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                          <Link href={u.url} className="hover:text-[#13508F] dark:hover:text-[#3B9DF8] hover:underline">
                            {u.nom}
                          </Link>
                        </h3>
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-[#0a192f] text-slate-600 dark:text-slate-300">
                          Séries {u.groupe}
                        </span>
                      </div>

                      <ul className="space-y-3">
                        {u.facultes.map((f) => (
                          <li key={`${u.url}-${f.abre || f.nom}`} className="rounded-xl bg-slate-50 dark:bg-[#0a192f] border border-slate-100 dark:border-slate-800 p-3 sm:p-4">
                            <p className="text-sm font-bold text-slate-900 dark:text-white">
                              {f.abre && <span className="text-[#13508F] dark:text-[#3B9DF8]">{f.abre} · </span>}
                              {f.nom}
                            </p>
                            <div className="mt-2 flex flex-col sm:flex-row sm:flex-wrap gap-1.5 sm:gap-x-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                              {f.condition && (
                                <span className="flex items-start gap-1.5">
                                  <CheckBadgeIcon className="w-4 h-4 mt-0.5 flex-shrink-0 text-emerald-600" />
                                  <span><span className="font-semibold">Accès :</span> {f.condition}</span>
                                </span>
                              )}
                              {f.frais && (
                                <span className="flex items-start gap-1.5">
                                  <BanknotesIcon className="w-4 h-4 mt-0.5 flex-shrink-0 text-amber-600" />
                                  <span><span className="font-semibold">Inscription :</span> {f.frais}</span>
                                </span>
                              )}
                            </div>
                            {f.licences.length > 0 && (
                              <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Licences">
                                {f.licences.map((l) => (
                                  <li
                                    key={l.nom}
                                    className="text-xs px-2.5 py-1 rounded-lg bg-white dark:bg-[#112240] border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                                  >
                                    {l.nom}
                                  </li>
                                ))}
                              </ul>
                            )}
                          </li>
                        ))}
                      </ul>

                      <Link
                        href={u.url}
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#13508F] dark:text-[#3B9DF8] hover:underline"
                      >
                        Voir la fiche complète et les débouchés
                        <ArrowRightIcon className="w-4 h-4" />
                      </Link>
                    </article>
                  ))}
                </div>
              )}
            </section>

            {/* Écoles privées */}
            <section aria-labelledby="private-title">
              <h2 id="private-title" className="flex items-center gap-2 text-lg sm:text-xl font-black text-slate-900 dark:text-white mb-1">
                <BuildingOffice2Icon className="w-5 h-5 text-[#13508F] dark:text-[#3B9DF8]" />
                Écoles privées agréées
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-4">
                {domainLabel
                  ? "Sélection d'après le nom de l'établissement. Les frais varient : appelez l'école pour connaître le montant exact."
                  : "Les frais varient : appelez l'école pour connaître le montant exact."}
              </p>

              {privees.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-6 text-sm text-slate-600 dark:text-slate-300">
                  {domainLabel || ville
                    ? 'Aucune école privée ne correspond à ces critères. '
                    : 'Choisissez un domaine ou une ville pour voir les écoles privées. '}
                  <Link href={directoryHref} className="font-semibold text-[#13508F] dark:text-[#3B9DF8] hover:underline">
                    Parcourir l’annuaire des 192 écoles privées
                  </Link>
                </div>
              ) : (
                <>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {privees.slice(0, PRIVATE_LIMIT).map((p) => {
                      const phone = firstPhone(p.contact);
                      return (
                        <li
                          key={p.id}
                          className="min-w-0 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#112240] p-4 shadow-card flex flex-col gap-2"
                        >
                          <Link href={p.url} className="text-sm font-bold text-slate-900 dark:text-white hover:text-[#13508F] dark:hover:text-[#3B9DF8] hover:underline leading-snug">
                            {p.nom}
                          </Link>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                            <span className="inline-flex items-center gap-1">
                              <MapPinIcon className="w-3.5 h-3.5 text-[#3B9DF8]" />
                              {p.ville}
                            </span>
                            {phone && (
                              <a href={`tel:+223${phone}`} className="inline-flex items-center gap-1 font-semibold text-[#13508F] dark:text-[#3B9DF8] hover:underline">
                                <PhoneIcon className="w-3.5 h-3.5" />
                                +223 {phone.replace(/(\d{2})(?=\d)/g, '$1 ')}
                              </a>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                  {privees.length > PRIVATE_LIMIT && (
                    <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
                      {privees.length - PRIVATE_LIMIT} autres écoles correspondent.{' '}
                      <Link href={directoryHref} className="font-semibold text-[#13508F] dark:text-[#3B9DF8] hover:underline">
                        Voir l’annuaire complet
                      </Link>
                    </p>
                  )}
                </>
              )}
            </section>

            <aside className="mt-10 rounded-2xl bg-[#13508F] text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
              <div className="flex items-start gap-3">
                <SparklesIcon className="w-6 h-6 flex-shrink-0 text-[#7cc5fb]" />
                <p className="text-sm sm:text-base">
                  Une question précise (moyenne, concours, bourse) ? Posez-la à <strong>COS</strong>, le conseiller IA, en bas à droite de l’écran.
                </p>
              </div>
              <Link
                href={serie ? `/universites/series/${serie}` : '/universites/series'}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white text-[#13508F] px-4 py-2.5 text-sm font-semibold hover:bg-slate-100 whitespace-nowrap"
              >
                {serie ? `Fiche de la série ${serie.toUpperCase()}` : 'Guide des séries du Bac'}
              </Link>
            </aside>
          </>
        )}
      </div>
    </div>
  );
}

import Link from 'next/link';
import {
  AcademicCapIcon,
  ArrowRightIcon,
  BanknotesIcon,
  BookOpenIcon,
  BriefcaseIcon,
  BuildingOffice2Icon,
  LightBulbIcon,
} from '@heroicons/react/24/outline';
import privees from '@/data/universites_privees.json';
import { DOMAIN_OPTIONS } from '@/lib/orientation-options';

const privateCount = (privees as unknown as { Nom?: string }[]).filter((u) => u.Nom?.trim()).length;

const entries = [
  {
    href: '/universites/publiques',
    icon: AcademicCapIcon,
    title: 'Universités publiques',
    text: "Conditions d'accès, frais d'inscription fixés par l'État et licences, classés par série.",
  },
  {
    href: '/universites/privees',
    icon: BuildingOffice2Icon,
    title: `${privateCount} écoles privées agréées`,
    text: 'Adresse, téléphone et WhatsApp pour contacter directement chaque établissement.',
  },
  {
    href: '/universites/series',
    icon: BookOpenIcon,
    title: 'Séries du Bac',
    text: 'Ce que chaque série ouvre comme portes après le baccalauréat.',
  },
  {
    href: '/bourses',
    icon: BanknotesIcon,
    title: 'Ai-je droit à la bourse ?',
    text: 'Calculez vos points en 30 secondes et préparez votre demande MONCENOU.',
  },
  {
    href: '/test-orientation',
    icon: LightBulbIcon,
    title: 'Je ne sais pas quoi choisir',
    text: 'Cinq questions pour découvrir les domaines qui vous ressemblent.',
  },
  {
    href: '/metiers',
    icon: BriefcaseIcon,
    title: 'Du métier à la formation',
    text: 'Médecin, développeur, juriste… les études qui y mènent au Mali.',
  },
];

/** Accès directs juste sous le hero : les trois portes d'entrée et les domaines les plus demandés. */
export function QuickAccessSection() {
  return (
    <section aria-labelledby="quick-access-title" className="py-12 sm:py-16 bg-white dark:bg-[#0a192f] border-y border-slate-200/70 dark:border-slate-800">
      <div className="container-custom">
        <h2 id="quick-access-title" className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-6">
          Par où commencer ?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {entries.map(({ href, icon: Icon, title, text }) => (
            <Link
              key={href}
              href={href}
              className="group flex items-start gap-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-[#112240] p-4 sm:p-5 hover:border-[#13508F]/40 dark:hover:border-[#3B9DF8]/40 transition-colors"
            >
              <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-[#13508F]/10 dark:bg-[#3B9DF8]/15 text-[#13508F] dark:text-[#3B9DF8]">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white group-hover:text-[#13508F] dark:group-hover:text-[#3B9DF8]">
                  {title}
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
                <span className="mt-1 block text-sm text-slate-600 dark:text-slate-300">{text}</span>
              </span>
            </Link>
          ))}
        </div>

        <h3 className="text-sm font-bold text-slate-700 dark:text-slate-200 mb-3">Les formations par domaine</h3>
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

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-[#112240] px-4 py-3.5 text-sm">
          <p className="text-slate-700 dark:text-slate-200">
            <strong className="text-slate-900 dark:text-white">Nouveau à l’université ?</strong> Comprenez le{' '}
            <strong>Système LMD</strong> (Licence classique vs Pro, Master, Doctorat, UE, modules et crédits).
          </p>
          <Link
            href="/systeme-lmd"
            className="inline-flex items-center gap-1.5 font-bold text-logo-deep dark:text-logo-sky hover:underline whitespace-nowrap"
          >
            Lire le guide LMD
            <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

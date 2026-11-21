import {
  AcademicCapIcon,
  ArrowTrendingUpIcon,
  CalendarDaysIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  GiftIcon,
  SparklesIcon,
  SunIcon,
  XCircleIcon,
} from '@heroicons/react/24/outline';
import { BONUS, BOURSE_SERIES_BONUS, MOYENNE_TRANCHES, SCOLARITE_OPTIONS, SEUIL_DEMI_BOURSE } from '@/lib/bourse';

const MAX_CRITERE = 5;
const MAX_TOTAL =
  Math.max(...MOYENNE_TRANCHES.map((t) => t.points)) +
  Math.max(...SCOLARITE_OPTIONS.map((s) => s.points)) +
  BONUS.serieScientifique +
  BONUS.fille +
  BONUS.orphelin;

function pts(n: number) {
  return `${n} pt${n > 1 ? 's' : ''}`;
}

/** Pastille de points : plus le barème rapporte, plus elle est appuyée. */
function PointsPill({ value, bonus = false }: { value: number; bonus?: boolean }) {
  const tone = bonus
    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300'
    : value === 0
      ? 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
      : value >= MAX_CRITERE
        ? 'bg-[#13508F] text-white dark:bg-[#3B9DF8]'
        : 'bg-[#13508F]/10 text-[#13508F] dark:bg-[#3B9DF8]/15 dark:text-[#7cc5fb]';
  return (
    <span className={`inline-flex min-w-[3.25rem] justify-center rounded-lg px-2 py-1 text-xs font-black tabular-nums ${tone}`}>
      {bonus ? '+' : ''}
      {pts(value)}
    </span>
  );
}

function CritereHeader({ numero, title, max }: { numero: number; title: string; max: string }) {
  return (
    <div className="mb-3 flex items-start justify-between gap-3">
      <h3 className="flex items-center gap-2.5 text-sm sm:text-base font-bold leading-snug text-slate-900 dark:text-white">
        <span
          aria-hidden="true"
          className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-[#13508F] text-xs font-black text-white dark:bg-[#3B9DF8]"
        >
          {numero}
        </span>
        {title}
      </h3>
      <span className="flex-shrink-0 whitespace-nowrap rounded-full border border-slate-200 dark:border-slate-700 px-2 py-0.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
        {max}
      </span>
    </div>
  );
}

/** Ligne « critère → points » avec une jauge proportionnelle au maximum du critère. */
function EchelleLigne({ label, value }: { label: string; value: number }) {
  return (
    <li className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1.5">
      <span className="text-sm text-slate-700 dark:text-slate-200">
        {label}
        <span className="sr-only"> : </span>
      </span>
      <PointsPill value={value} />
      <span className="col-span-2 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800" aria-hidden="true">
        <span className="block h-full rounded-full bg-[#3B9DF8]" style={{ width: `${(value / MAX_CRITERE) * 100}%` }} />
      </span>
    </li>
  );
}

const cardClass = 'rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-[#0a192f] p-4 sm:p-5';

const RESULTATS = [
  {
    seuil: `Moins de ${SEUIL_DEMI_BOURSE} points`,
    titre: 'Pas de bourse à l’entrée',
    icon: XCircleIcon,
    tone: 'border-red-200 bg-red-50 text-red-900 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-100',
    iconTone: 'text-red-500',
  },
  {
    seuil: `${SEUIL_DEMI_BOURSE} points`,
    titre: 'Demi-bourse',
    icon: CheckCircleIcon,
    tone: 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-100',
    iconTone: 'text-amber-500',
  },
  {
    seuil: `${SEUIL_DEMI_BOURSE + 1} points et plus`,
    titre: 'Bourse entière',
    icon: SparklesIcon,
    tone: 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-100',
    iconTone: 'text-emerald-500',
  },
];

const REGLES = [
  {
    icon: ArrowTrendingUpIcon,
    titre: 'Passage en classe supérieure',
    texte: 'Une demi-bourse devient une bourse entière ; un étudiant sans bourse obtient une demi-bourse.',
  },
  {
    icon: ExclamationTriangleIcon,
    titre: 'Redoublement',
    texte: 'Il entraîne la perte d’une demi-bourse.',
    alerte: true,
  },
  {
    icon: GiftIcon,
    titre: 'Trousseaux',
    texte: 'Versés à tous les étudiants réguliers maliens inscrits, boursiers ou non.',
  },
  {
    icon: SunIcon,
    titre: 'Allocations de vacances',
    texte: 'Versées aux boursiers et demi-boursiers.',
  },
];

/** Barème d'attribution de la bourse nationale, présenté comme une grille de points à additionner. */
export function BaremeBourse() {
  return (
    <section
      aria-labelledby="bareme-title"
      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#112240] p-4 sm:p-6 shadow-card"
    >
      <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 id="bareme-title" className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
            Le barème d’attribution
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Additionnez les points des quatre critères. Il faut <strong>{SEUIL_DEMI_BOURSE} points</strong> pour une demi-bourse.
          </p>
        </div>
        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Maximum : {MAX_TOTAL} points</p>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div className={cardClass}>
          <CritereHeader numero={1} title="Moyenne au baccalauréat" max={`jusqu’à ${pts(MAX_CRITERE)}`} />
          <ul className="space-y-3">
            {MOYENNE_TRANCHES.map((t) => (
              <EchelleLigne key={t.value} label={t.label} value={t.points} />
            ))}
          </ul>
        </div>

        <div className={cardClass}>
          <CritereHeader numero={2} title="Années au secondaire" max={`jusqu’à ${pts(MAX_CRITERE)}`} />
          <ul className="space-y-3">
            {SCOLARITE_OPTIONS.map((s) => (
              <EchelleLigne key={s.value} label={`${s.value} ans${s.value === '3' ? ' (sans redoubler)' : ''}`} value={s.points} />
            ))}
          </ul>
          <p className="mt-3 flex items-start gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <CalendarDaysIcon className="mt-px h-4 w-4 flex-shrink-0" aria-hidden="true" />
            Chaque redoublement au lycée coûte des points : le parcours le plus court rapporte le plus.
          </p>
        </div>

        <div className={`${cardClass} md:col-span-2`}>
          <CritereHeader numero={3} title="Bonifications" max="cumulables" />
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {[
              { label: 'Bachelière', detail: 'genre féminin', value: BONUS.fille },
              { label: 'Orphelin(e)', detail: 'de père ou de mère', value: BONUS.orphelin },
              { label: 'Série scientifique', detail: 'ou technique', value: BONUS.serieScientifique },
            ].map((b) => (
              <li
                key={b.label}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#112240] px-3 py-2.5"
              >
                <span className="min-w-0 text-sm">
                  <span className="block font-semibold text-slate-900 dark:text-white">{b.label}</span>
                  <span className="block text-xs text-slate-500 dark:text-slate-400">{b.detail}</span>
                  <span className="sr-only"> : </span>
                </span>
                <PointsPill value={b.value} bonus />
              </li>
            ))}
          </ul>
          <div className="mt-3">
            <p className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <AcademicCapIcon className="h-4 w-4" aria-hidden="true" />
              Séries qui donnent droit au bonus de {pts(BONUS.serieScientifique)} :
            </p>
            <ul className="flex flex-wrap gap-1.5" aria-label="Séries scientifiques et techniques">
              {BOURSE_SERIES_BONUS.map((s) => (
                <li
                  key={s}
                  className="rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#112240] px-2 py-0.5 text-xs font-bold text-slate-700 dark:text-slate-200"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={`${cardClass} md:col-span-2`}>
          <CritereHeader numero={4} title="Résultat selon votre total" max={`sur ${MAX_TOTAL} points`} />
          <ol className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {RESULTATS.map((r) => (
              <li key={r.titre} className={`flex items-center gap-3 rounded-xl border p-3 ${r.tone}`}>
                <r.icon className={`h-7 w-7 flex-shrink-0 ${r.iconTone}`} aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-xs font-semibold opacity-80">
                    {r.seuil}
                    <span className="sr-only"> : </span>
                  </span>
                  <span className="block text-sm font-black">{r.titre}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="mt-5 border-t border-slate-100 dark:border-slate-800 pt-5">
        <h3 className="mb-3 text-sm sm:text-base font-bold text-slate-900 dark:text-white">Pendant vos études</h3>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {REGLES.map((r) => (
            <li key={r.titre} className="flex items-start gap-3">
              <span
                className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl ${
                  r.alerte
                    ? 'bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-300'
                    : 'bg-[#13508F]/10 text-[#13508F] dark:bg-[#3B9DF8]/15 dark:text-[#7cc5fb]'
                }`}
              >
                <r.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0 text-sm">
                <span className="block font-semibold text-slate-900 dark:text-white">{r.titre}</span>
                <span className="block text-slate-600 dark:text-slate-300">{r.texte}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

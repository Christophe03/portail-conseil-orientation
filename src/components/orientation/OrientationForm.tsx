import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { CITY_OPTIONS, DOMAIN_OPTIONS, SERIES_OPTIONS } from '@/lib/orientation-options';

type Props = {
  serie?: string;
  domaine?: string;
  ville?: string;
  /** Affiche le choix de la ville (page résultats). */
  showCity?: boolean;
  /** Variante accueil : intitulés plus courts, bouton pleine largeur. */
  variant?: 'page' | 'hero';
};

const selectClass =
  'w-full min-h-[48px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0a192f] px-3.5 text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#3B9DF8]';

/**
 * Formulaire « Je trouve ma formation ». Simple GET vers /orientation : fonctionne sans JavaScript,
 * et l'URL des résultats peut être partagée telle quelle (WhatsApp).
 */
export function OrientationForm({ serie, domaine, ville, showCity = false, variant = 'page' }: Props) {
  const isHero = variant === 'hero';

  return (
    <form
      action="/orientation"
      method="get"
      className={`rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#112240] shadow-card ${isHero ? 'p-3 sm:p-4' : 'p-4 sm:p-5'}`}
    >
      <div
        className={`grid grid-cols-1 gap-3 sm:items-end ${
          isHero ? 'sm:grid-cols-2 sm:[&>button]:col-span-2' : showCity ? 'md:grid-cols-[1fr_1fr_0.8fr_auto] sm:grid-cols-2' : 'sm:grid-cols-[1fr_1fr_auto]'
        }`}
      >
        <label className="block min-w-0">
          <span className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">Ma série du Bac</span>
          <select name="serie" defaultValue={serie || ''} className={selectClass}>
            <option value="">Toutes les séries</option>
            {SERIES_OPTIONS.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </label>

        <label className="block min-w-0">
          <span className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">Domaine qui m’intéresse</span>
          <select name="domaine" defaultValue={domaine || ''} className={selectClass}>
            <option value="">Tous les domaines</option>
            {DOMAIN_OPTIONS.map((d) => (
              <option key={d.value} value={d.value}>{d.label}</option>
            ))}
          </select>
        </label>

        {showCity && (
          <label className="block min-w-0">
            <span className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">Ville</span>
            <select name="ville" defaultValue={ville || ''} className={selectClass}>
              <option value="">Tout le Mali</option>
              {CITY_OPTIONS.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </label>
        )}

        <button
          type="submit"
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-logo-deep px-5 text-sm font-bold text-white shadow-sm hover:bg-logo-deepHover dark:bg-logo-sky dark:hover:bg-logo-skyHover transition-colors whitespace-nowrap"
        >
          <MagnifyingGlassIcon className="h-5 w-5" aria-hidden="true" />
          Voir mes formations
        </button>
      </div>
      {isHero && (
        <p className="mt-2.5 text-xs text-slate-500 dark:text-slate-400">
          Sélectionnez au moins votre série ou un domaine pour afficher les établissements correspondants.
        </p>
      )}
    </form>
  );
}

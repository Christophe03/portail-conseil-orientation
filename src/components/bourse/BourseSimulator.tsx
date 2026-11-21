'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircleIcon, ExclamationTriangleIcon, XCircleIcon } from '@heroicons/react/24/outline';
import {
  BOURSE_SERIES_ALL,
  MOYENNE_TRANCHES,
  SCOLARITE_OPTIONS,
  simulateBourse,
  type BourseResult,
} from '@/lib/bourse';
import { trackEvent } from '@/lib/track';

const selectClass =
  'w-full min-h-[48px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0a192f] px-3.5 text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#3B9DF8]';

const VERDICT = {
  aucune: {
    title: 'Pas de bourse avec ce profil',
    text: "Moins de 6 points : la bourse n'est pas attribuée à l'entrée. Les étudiants sans bourse qui passent en classe supérieure peuvent ensuite obtenir une demi-bourse.",
    icon: XCircleIcon,
    tone: 'border-red-200 bg-red-50 text-red-900 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-100',
  },
  demi: {
    title: 'Demi-bourse possible',
    text: 'Exactement 6 points : la demi-bourse est attribuée aux nouveaux bacheliers dans ce cas.',
    icon: CheckCircleIcon,
    tone: 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-100',
  },
  entiere: {
    title: 'Bourse entière possible',
    text: 'Plus de 6 points : vous remplissez les critères de la bourse entière.',
    icon: CheckCircleIcon,
    tone: 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-100',
  },
} as const;

export function BourseSimulator() {
  const [serie, setSerie] = useState('');
  const [moyenne, setMoyenne] = useState('');
  const [scolarite, setScolarite] = useState('');
  const [fille, setFille] = useState(false);
  const [orphelin, setOrphelin] = useState(false);
  const [result, setResult] = useState<BourseResult | null>(null);
  const [missing, setMissing] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!serie || !moyenne || !scolarite) {
      setMissing(true);
      setResult(null);
      return;
    }
    setMissing(false);
    const r = simulateBourse({ serie, moyenne, scolarite, fille, orphelin });
    setResult(r);
    // Uniquement le verdict : aucune donnée personnelle n'est envoyée
    trackEvent('bourse_simulation', { verdict: r.verdict });
  };

  const verdict = result ? VERDICT[result.verdict] : null;

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#112240] p-4 sm:p-6 shadow-card">
      <form onSubmit={onSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-3" noValidate>
        <label className="block min-w-0">
          <span className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">Série du Bac</span>
          <select value={serie} onChange={(e) => setSerie(e.target.value)} className={selectClass} required>
            <option value="">Choisir…</option>
            {BOURSE_SERIES_ALL.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </label>
        <label className="block min-w-0">
          <span className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">Moyenne au Bac</span>
          <select value={moyenne} onChange={(e) => setMoyenne(e.target.value)} className={selectClass} required>
            <option value="">Choisir…</option>
            {MOYENNE_TRANCHES.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </label>
        <label className="block min-w-0">
          <span className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">Années au secondaire</span>
          <select value={scolarite} onChange={(e) => setScolarite(e.target.value)} className={selectClass} required>
            <option value="">Choisir…</option>
            {SCOLARITE_OPTIONS.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </label>

        <fieldset className="sm:col-span-3 flex flex-col sm:flex-row gap-2 sm:gap-6 pt-1">
          <legend className="sr-only">Situation</legend>
          <label className="flex min-h-[44px] items-center gap-2.5 text-sm text-slate-700 dark:text-slate-200">
            <input type="checkbox" checked={fille} onChange={(e) => setFille(e.target.checked)} className="h-5 w-5 rounded accent-[#13508F]" />
            Je suis une bachelière (+1 point)
          </label>
          <label className="flex min-h-[44px] items-center gap-2.5 text-sm text-slate-700 dark:text-slate-200">
            <input type="checkbox" checked={orphelin} onChange={(e) => setOrphelin(e.target.checked)} className="h-5 w-5 rounded accent-[#13508F]" />
            Orphelin(e) de père ou de mère (+2 points)
          </label>
        </fieldset>

        <button
          type="submit"
          className="sm:col-span-3 inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#13508F] px-5 text-sm font-bold text-white hover:bg-[#0e3a6a] dark:bg-[#3B9DF8] dark:hover:bg-[#2589ec] transition-colors"
        >
          Calculer mes points
        </button>
      </form>

      <div aria-live="polite" className="mt-4">
        {missing && (
          <p className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-100">
            <ExclamationTriangleIcon className="h-5 w-5 flex-shrink-0" />
            Choisissez votre série, votre moyenne et vos années au secondaire.
          </p>
        )}

        {result && verdict && (
          <div className={`rounded-xl border p-4 ${verdict.tone}`}>
            <p className="flex items-center gap-2 text-base font-black">
              <verdict.icon className="h-6 w-6 flex-shrink-0" />
              {verdict.title} · {result.points} point{result.points > 1 ? 's' : ''}
            </p>
            <p className="mt-1 text-sm">{verdict.text}</p>
            <ul className="mt-3 space-y-1 text-sm">
              {result.detail.map((d) => (
                <li key={d.label} className="flex justify-between gap-3">
                  <span>{d.label}</span>
                  <span className="font-bold whitespace-nowrap">+{d.points}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs opacity-80">
              Simulation indicative selon le barème ci-dessous. Seul le CENOU attribue la bourse après étude de votre dossier.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

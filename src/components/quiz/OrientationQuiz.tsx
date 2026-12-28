'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeftIcon, ArrowPathIcon, ArrowRightIcon } from '@heroicons/react/24/outline';
import { DOMAIN_OPTIONS, SERIES_OPTIONS } from '@/lib/orientation-options';
import { trackEvent } from '@/lib/track';

type Domain = (typeof DOMAIN_OPTIONS)[number]['value'];
type Choice = { label: string; scores: Partial<Record<Domain, number>> };
type Question = { id: string; title: string; hint?: string; multi?: boolean; choices: Choice[] };

// Chaque réponse donne des points aux domaines d'études qui y correspondent.
const QUESTIONS: Question[] = [
  {
    id: 'matieres',
    title: 'Quelles matières aimes-tu le plus ?',
    hint: 'Plusieurs réponses possibles.',
    multi: true,
    choices: [
      { label: 'Mathématiques', scores: { informatique: 2, genie: 2, gestion: 1, mines: 1 } },
      { label: 'Physique-Chimie', scores: { genie: 2, mines: 2, sante: 1 } },
      { label: 'Biologie (SVT)', scores: { sante: 3, agronomie: 2 } },
      { label: 'Français, langues', scores: { lettres: 3, journalisme: 2, enseignement: 1 } },
      { label: 'Histoire-géo, philosophie', scores: { droit: 2, lettres: 2, journalisme: 1 } },
      { label: 'Économie', scores: { gestion: 3, droit: 1 } },
      { label: 'Dessin technique, atelier', scores: { genie: 3 } },
      { label: 'Informatique', scores: { informatique: 3 } },
    ],
  },
  {
    id: 'activite',
    title: 'Ce que tu aimerais faire chaque jour',
    choices: [
      { label: 'Soigner et aider les gens', scores: { sante: 3 } },
      { label: 'Construire, réparer, concevoir des machines', scores: { genie: 3, mines: 1 } },
      { label: 'Gérer des chiffres, un budget, une entreprise', scores: { gestion: 3 } },
      { label: 'Défendre, argumenter, faire respecter les règles', scores: { droit: 3 } },
      { label: 'Expliquer et transmettre des connaissances', scores: { enseignement: 3, lettres: 1 } },
      { label: 'Créer des applications, des sites, des systèmes', scores: { informatique: 3 } },
      { label: 'Informer, écrire, communiquer', scores: { journalisme: 3, lettres: 1 } },
      { label: 'Travailler la terre, l’eau, les animaux', scores: { agronomie: 3 } },
    ],
  },
  {
    id: 'lieu',
    title: 'Où te vois-tu travailler ?',
    choices: [
      { label: 'Hôpital, laboratoire, pharmacie', scores: { sante: 2, mines: 1 } },
      { label: 'Chantier, usine, atelier', scores: { genie: 2, mines: 1 } },
      { label: 'Bureau, banque, administration', scores: { gestion: 2, droit: 1 } },
      { label: 'Tribunal, cabinet, ministère', scores: { droit: 2 } },
      { label: 'École, lycée, université', scores: { enseignement: 2 } },
      { label: 'Devant un ordinateur, en équipe tech', scores: { informatique: 2 } },
      { label: 'Radio, télévision, rédaction', scores: { journalisme: 2 } },
      { label: 'Sur le terrain, en plein air', scores: { agronomie: 2, mines: 1 } },
    ],
  },
  {
    id: 'etudes',
    title: 'Combien de temps veux-tu étudier ?',
    choices: [
      { label: '3 ans (licence), pour travailler vite', scores: { gestion: 1, informatique: 1, enseignement: 1 } },
      { label: '5 ans (master ou ingénieur)', scores: { genie: 1, informatique: 1, droit: 1, mines: 1 } },
      { label: '7 ans ou plus, ça ne me fait pas peur', scores: { sante: 2 } },
      { label: 'Je ne sais pas encore', scores: {} },
    ],
  },
];

const DOMAIN_WHY: Record<Domain, string> = {
  sante: 'Tu es attiré par le soin et les sciences du vivant.',
  informatique: 'Tu aimes la logique, les ordinateurs et créer des outils.',
  gestion: 'Tu es à l’aise avec les chiffres et l’organisation.',
  droit: 'Tu aimes argumenter et faire respecter les règles.',
  genie: 'Tu aimes comprendre comment les choses fonctionnent et les construire.',
  agronomie: 'Tu veux agir sur le terrain, pour la nature et l’alimentation.',
  mines: 'Les sciences de la Terre et de l’énergie t’intéressent.',
  enseignement: 'Tu aimes expliquer et transmettre.',
  lettres: 'Les langues, les idées et la société te passionnent.',
  journalisme: 'Tu aimes informer, écrire et communiquer.',
};

export function OrientationQuiz() {
  const [serie, setSerie] = useState('');
  const [step, setStep] = useState(0); // 0 = série, 1..n = questions, n+1 = résultat
  const [answers, setAnswers] = useState<Record<string, number[]>>({});

  const total = QUESTIONS.length;
  const question = step >= 1 && step <= total ? QUESTIONS[step - 1] : null;
  const selected = question ? answers[question.id] || [] : [];

  const ranking = useMemo(() => {
    const scores = new Map<Domain, number>();
    for (const q of QUESTIONS) {
      for (const idx of answers[q.id] || []) {
        for (const [dom, pts] of Object.entries(q.choices[idx].scores)) {
          scores.set(dom as Domain, (scores.get(dom as Domain) || 0) + (pts || 0));
        }
      }
    }
    return Array.from(scores.entries()).filter(([, s]) => s > 0).sort((a, b) => b[1] - a[1]).slice(0, 3);
  }, [answers]);

  const toggle = (idx: number) => {
    if (!question) return;
    setAnswers((prev) => {
      const current = prev[question.id] || [];
      if (!question.multi) return { ...prev, [question.id]: [idx] };
      return { ...prev, [question.id]: current.includes(idx) ? current.filter((i) => i !== idx) : [...current, idx] };
    });
  };

  const next = () => {
    const nextStep = step + 1;
    setStep(nextStep);
    if (nextStep === total + 1) trackEvent('quiz_complete', { top: ranking[0]?.[0] || 'aucun', serie: serie || 'inconnue' });
  };

  const restart = () => {
    setAnswers({});
    setSerie('');
    setStep(0);
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#112240] p-4 sm:p-6 shadow-card">
      {step <= total && (
        <div className="mb-4 flex items-center gap-3" aria-hidden="true">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-[#0a192f]">
            <div className="h-full rounded-full bg-[#13508F] dark:bg-[#3B9DF8] transition-all" style={{ width: `${(step / (total + 1)) * 100}%` }} />
          </div>
          <span className="text-xs font-semibold text-slate-500">{step + 1}/{total + 1}</span>
        </div>
      )}

      {step === 0 && (
        <div>
          <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">Quelle est ta série ?</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Pour te proposer les formations auxquelles tu as accès.</p>
          <div className="mt-4 grid grid-cols-1 min-[420px]:grid-cols-2 sm:grid-cols-3 gap-2">
            {[{ value: '', label: 'Pas encore de série' }, ...SERIES_OPTIONS].map((s) => (
              <button
                key={s.value || 'none'}
                type="button"
                onClick={() => setSerie(s.value)}
                aria-pressed={serie === s.value}
                className={`min-h-[48px] rounded-xl border px-3 py-2 text-left text-sm font-semibold transition-colors ${
                  serie === s.value
                    ? 'border-[#13508F] bg-[#13508F] text-white'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#13508F]'
                }`}
              >
                {s.label.split(' — ')[0]}
                {s.value && <span className="block text-[11px] font-normal opacity-80">{s.label.split(' — ')[1]}</span>}
              </button>
            ))}
          </div>
        </div>
      )}

      {question && (
        <div>
          <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">{question.title}</h2>
          {question.hint && <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{question.hint}</p>}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
            {question.choices.map((c, idx) => {
              const on = selected.includes(idx);
              return (
                <button
                  key={c.label}
                  type="button"
                  onClick={() => toggle(idx)}
                  aria-pressed={on}
                  className={`min-h-[48px] rounded-xl border px-4 py-2.5 text-left text-sm font-semibold transition-colors ${
                    on
                      ? 'border-[#13508F] bg-[#13508F] text-white'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#13508F]'
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {step <= total && (
        <div className="mt-5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 text-sm font-semibold text-slate-600 dark:text-slate-300 disabled:opacity-0"
          >
            <ArrowLeftIcon className="h-4 w-4" /> Retour
          </button>
          <button
            type="button"
            onClick={next}
            disabled={!!question && selected.length === 0}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#13508F] px-5 text-sm font-bold text-white disabled:opacity-40 dark:bg-[#3B9DF8]"
          >
            {step === total ? 'Voir mes résultats' : 'Continuer'}
            <ArrowRightIcon className="h-4 w-4" />
          </button>
        </div>
      )}

      {step === total + 1 && (
        <div aria-live="polite">
          <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">Les domaines qui te ressemblent</h2>
          {ranking.length === 0 ? (
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Pas assez de réponses pour te conseiller. Recommence en choisissant ce qui te plaît le plus.</p>
          ) : (
            <ol className="mt-4 space-y-3">
              {ranking.map(([dom], i) => {
                const opt = DOMAIN_OPTIONS.find((d) => d.value === dom)!;
                const params = new URLSearchParams({ domaine: dom, ...(serie ? { serie } : {}) });
                return (
                  <li key={dom} className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0a192f] p-4">
                    <p className="text-base font-bold text-slate-900 dark:text-white">
                      <span className="text-[#3B9DF8]">{i + 1}.</span> {opt.label}
                    </p>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{DOMAIN_WHY[dom]}</p>
                    <Link href={`/orientation?${params.toString()}`} className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#13508F] dark:text-[#3B9DF8] hover:underline">
                      Voir où étudier {serie ? `avec le bac ${serie.toUpperCase()}` : ''}
                      <ArrowRightIcon className="h-4 w-4" />
                    </Link>
                  </li>
                );
              })}
            </ol>
          )}
          <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
            Ce test donne des pistes, pas une décision. Parles-en avec tes professeurs, ta famille ou pose tes questions à COS, le conseiller IA.
          </p>
          <button type="button" onClick={restart} className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:underline">
            <ArrowPathIcon className="h-4 w-4" /> Recommencer
          </button>
        </div>
      )}
    </div>
  );
}

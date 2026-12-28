'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';
import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline';
import type { SearchEntry, SearchKind } from '@/lib/orientation-options';
import { trackEvent } from '@/lib/track';

const KIND_LABEL: Record<SearchKind, string> = {
  page: 'Guide',
  metier: 'Métier',
  domaine: 'Domaine',
  serie: 'Série',
  publique: 'Université publique',
  faculte: 'Faculté',
  licence: 'Licence',
  privee: 'École privée',
};

// Ordre d'affichage à pertinence égale : ce qu'un élève cherche le plus souvent d'abord
const KIND_WEIGHT: Record<SearchKind, number> = { page: 0, metier: 0, domaine: 1, serie: 2, publique: 3, licence: 4, faculte: 5, privee: 6 };

const SUGGESTIONS = ['Informatique', 'Médecine', 'Droit', 'TSE', 'USTTB', 'Kati'];
const MAX_RESULTS = 20;

function fold(text: string) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

type IndexedEntry = SearchEntry & { title: string; haystack: string };

let indexPromise: Promise<IndexedEntry[]> | null = null;
function loadIndex() {
  if (!indexPromise) {
    indexPromise = fetch('/search-index.json')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((entries: SearchEntry[]) =>
        entries.map((e) => ({ ...e, title: fold(e.t), haystack: fold(`${e.t} ${e.s || ''}`) }))
      )
      .catch((err) => {
        indexPromise = null; // permettre un nouvel essai
        throw err;
      });
  }
  return indexPromise;
}

function search(index: IndexedEntry[], query: string): IndexedEntry[] {
  const tokens = fold(query).split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];
  const scored: { e: IndexedEntry; score: number }[] = [];
  for (const e of index) {
    if (!tokens.every((t) => e.haystack.includes(t))) continue;
    let score = KIND_WEIGHT[e.k];
    if (tokens.every((t) => e.title.includes(t))) score -= 10; // correspondance dans le titre
    if (e.title.startsWith(tokens[0])) score -= 5;
    if (new RegExp(`(^|[^a-z0-9])${tokens[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z0-9]|$)`).test(e.title)) score -= 3;
    scored.push({ e, score });
  }
  return scored.sort((a, b) => a.score - b.score).slice(0, MAX_RESULTS).map((x) => x.e);
}

export function GlobalSearch({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState<IndexedEntry[] | null>(null);
  const [error, setError] = useState(false);
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setMounted(true), []);

  const openSearch = useCallback(() => {
    setOpen(true);
    setError(false);
    loadIndex().then(setIndex).catch(() => setError(true));
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    setQuery('');
    setActive(0);
    triggerRef.current?.focus();
  }, []);

  // Ctrl/Cmd + K ou « / » ouvre la recherche
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
      if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !typing)) {
        e.preventDefault();
        openSearch();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openSearch]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  const results = useMemo(() => (index ? search(index, query) : []), [index, query]);
  useEffect(() => setActive(0), [query]);

  // Mesure : recherches sans résultat (une fois la saisie arrêtée), pour savoir quelles données manquent
  const noResult = Boolean(index && query.trim().length >= 3 && results.length === 0);
  useEffect(() => {
    if (!noResult) return;
    const timer = window.setTimeout(() => trackEvent('search_no_result', { q: query.trim().toLowerCase().slice(0, 40) }), 1200);
    return () => window.clearTimeout(timer);
  }, [noResult, query]);

  const go = (url: string) => {
    close();
    // router.push perd l'ancre (#fac-…) lors d'un changement de page : navigation classique dans ce cas
    if (url.includes('#')) window.location.assign(url);
    else router.push(url);
  };

  const onInputKey = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === 'Enter' && results[active]) {
      e.preventDefault();
      go(results[active].u);
    }
  };

  const dialog = open ? (
    <div className="fixed inset-0 z-[110] flex items-start justify-center p-3 pt-[8vh] sm:p-6 sm:pt-[12vh]">
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm dark:bg-black/80" onClick={close} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Rechercher sur le portail"
        className="relative w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-[#112240] border border-slate-200 dark:border-slate-700"
      >
        <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-700 px-4">
          <MagnifyingGlassIcon className="h-5 w-5 flex-shrink-0 text-slate-400" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onInputKey}
            placeholder="Université, licence, métier, série, ville…"
            aria-label="Rechercher"
            aria-controls="global-search-results"
            aria-activedescendant={results[active] ? `gs-${active}` : undefined}
            className="min-w-0 flex-1 bg-transparent py-4 text-base [&::-webkit-search-cancel-button]:hidden text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-white"
          />
          <button type="button" onClick={close} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Fermer la recherche">
            <XMarkIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-2">
          {error && <p className="p-4 text-sm text-red-600">Recherche indisponible. Vérifiez votre connexion et réessayez.</p>}
          {!error && !index && <p className="p-4 text-sm text-slate-500">Chargement…</p>}

          {index && !query.trim() && (
            <div className="p-3">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">Essayez</p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setQuery(s)}
                    className="rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-200 dark:bg-[#0a192f] dark:text-slate-200"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {index && query.trim() && results.length === 0 && (
            <div className="p-4 text-sm text-slate-600 dark:text-slate-300">
              Aucun résultat pour « {query} ».{' '}
              <button type="button" onClick={() => go('/orientation')} className="font-semibold text-[#13508F] dark:text-[#3B9DF8] hover:underline">
                Chercher par série et domaine
              </button>
            </div>
          )}

          {results.length > 0 && (
            <ul id="global-search-results" role="listbox" aria-label="Résultats">
              {results.map((r, i) => (
                <li key={`${r.k}-${r.u}-${r.t}`} id={`gs-${i}`} role="option" aria-selected={i === active}>
                  <button
                    type="button"
                    onClick={() => go(r.u)}
                    onMouseEnter={() => setActive(i)}
                    className={`flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                      i === active ? 'bg-[#13508F]/10 dark:bg-[#3B9DF8]/15' : ''
                    }`}
                  >
                    <span className="mt-0.5 w-24 flex-shrink-0 text-[11px] font-bold uppercase tracking-wide text-logo-deep dark:text-logo-sky">
                      {KIND_LABEL[r.k]}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-slate-900 dark:text-white">{r.t}</span>
                      {r.s && <span className="block truncate text-xs text-slate-500 dark:text-slate-400">{r.s}</span>}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  ) : null;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={openSearch}
        onMouseEnter={() => loadIndex().catch(() => undefined)}
        aria-haspopup="dialog"
        className={
          compact
            ? 'p-2.5 rounded-xl text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors'
            : 'inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-800/50 px-3 py-2 text-sm text-slate-500 dark:text-slate-300 hover:border-[#13508F]/40 transition-colors'
        }
      >
        <MagnifyingGlassIcon className={compact ? 'h-6 w-6' : 'h-4 w-4'} aria-hidden="true" />
        {compact ? <span className="sr-only">Rechercher</span> : <span className="sr-only xl:not-sr-only">Rechercher</span>}
      </button>
      {mounted && dialog ? createPortal(dialog, document.body) : null}
    </>
  );
}

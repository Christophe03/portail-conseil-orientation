// Barème d'attribution de la bourse nationale (nouveaux bacheliers), repris tel quel de
// l'application mobile Conseil d'Orientation (écrans « Demande de bourse » et
// « Calcul d'éligibilité »). Une seule source pour la page /bourses et le simulateur.
// La décision finale appartient au CENOU : le simulateur reste indicatif.

export const BOURSE_SERIES_BONUS = ['TSE', 'TSEXP', 'TSECO', 'MTI', 'MTE', 'MTGC', 'GMI', 'GCO', 'GEN', 'GM', 'GELN', 'GEL', 'CF', 'GC'] as const;
export const BOURSE_SERIES_ALL = [...BOURSE_SERIES_BONUS.slice(0, 3), 'TLL', 'TAL', 'TSS', ...BOURSE_SERIES_BONUS.slice(3)] as const;

export const MOYENNE_TRANCHES = [
  { value: '10-10.5', label: '10,00 à 10,50', points: 0 },
  { value: '10.51-11.5', label: '10,51 à 11,50', points: 2 },
  { value: '11.51-13.5', label: '11,51 à 13,50', points: 3 },
  { value: '13.51+', label: '13,51 et plus', points: 5 },
] as const;

export const SCOLARITE_OPTIONS = [
  { value: '3', label: '3 ans au secondaire (sans redoubler)', points: 5 },
  { value: '4', label: '4 ans au secondaire', points: 3 },
  { value: '5', label: '5 ans ou plus au secondaire', points: 0 },
] as const;

export const BONUS = { serieScientifique: 2, fille: 1, orphelin: 2 } as const;

/** Seuils : moins de 6 points → pas de bourse ; 6 → demi-bourse ; 7 et plus → bourse entière. */
export const SEUIL_DEMI_BOURSE = 6;

export type BourseInput = {
  serie: string;
  moyenne: string;
  scolarite: string;
  fille: boolean;
  orphelin: boolean;
};

export type BourseResult = {
  points: number;
  detail: { label: string; points: number }[];
  verdict: 'aucune' | 'demi' | 'entiere';
};

export function simulateBourse(input: BourseInput): BourseResult {
  const detail: { label: string; points: number }[] = [];
  const tranche = MOYENNE_TRANCHES.find((t) => t.value === input.moyenne);
  const scolarite = SCOLARITE_OPTIONS.find((s) => s.value === input.scolarite);
  const isScientific = (BOURSE_SERIES_BONUS as readonly string[]).includes(input.serie);

  detail.push({ label: `Moyenne au Bac (${tranche?.label ?? '—'})`, points: tranche?.points ?? 0 });
  detail.push({ label: `Scolarité (${scolarite?.label ?? '—'})`, points: scolarite?.points ?? 0 });
  detail.push({ label: isScientific ? `Série scientifique ou technique (${input.serie})` : `Série ${input.serie || '—'}`, points: isScientific ? BONUS.serieScientifique : 0 });
  if (input.fille) detail.push({ label: 'Bachelière (genre féminin)', points: BONUS.fille });
  if (input.orphelin) detail.push({ label: 'Orphelin(e) de père ou de mère', points: BONUS.orphelin });

  const points = detail.reduce((sum, d) => sum + d.points, 0);
  const verdict = points < SEUIL_DEMI_BOURSE ? 'aucune' : points === SEUIL_DEMI_BOURSE ? 'demi' : 'entiere';
  return { points, detail, verdict };
}

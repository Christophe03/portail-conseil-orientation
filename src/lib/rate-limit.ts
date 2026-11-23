// Limiteur de débit en mémoire (fenêtre glissante) pour protéger le quota Gemini de /api/chat.
//
// Limite connue : sur Vercel, chaque instance serverless a sa propre mémoire. Un abus réparti sur
// plusieurs instances n'est donc freiné que partiellement. Pour une limite stricte et partagée,
// brancher un stockage externe (Upstash Redis / Vercel KV) avec la même interface `check`.

type Window = { limit: number; ms: number };

const hits = new Map<string, number[]>();
let lastSweep = Date.now();

function sweep(now: number, maxMs: number) {
  // Nettoyage périodique pour que la Map ne grossisse pas indéfiniment
  if (now - lastSweep < 60_000) return;
  lastSweep = now;
  hits.forEach((times, key) => {
    const kept = times.filter((t) => now - t < maxMs);
    if (kept.length === 0) hits.delete(key);
    else hits.set(key, kept);
  });
}

/**
 * Enregistre une requête pour `key` et indique si elle dépasse l'une des fenêtres.
 * Une requête refusée n'est pas comptée (l'utilisateur n'est pas pénalisé davantage).
 */
export function checkRateLimit(key: string, windows: Window[]): { ok: true } | { ok: false; retryAfterSec: number } {
  const now = Date.now();
  const maxMs = Math.max(...windows.map((w) => w.ms));
  sweep(now, maxMs);

  const times = (hits.get(key) || []).filter((t) => now - t < maxMs);
  for (const w of windows) {
    const inWindow = times.filter((t) => now - t < w.ms);
    if (inWindow.length >= w.limit) {
      const oldest = inWindow[0];
      return { ok: false, retryAfterSec: Math.max(1, Math.ceil((oldest + w.ms - now) / 1000)) };
    }
  }
  times.push(now);
  hits.set(key, times);
  return { ok: true };
}

/** Adresse IP du client derrière le proxy Vercel. */
export function clientIp(headers: Headers): string {
  const forwarded = headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return headers.get('x-real-ip')?.trim() || 'inconnue';
}

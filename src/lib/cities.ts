// City helpers shared by the private-school directory (client) and the
// orientation search (server). No data import here, so it stays cheap to
// ship to the browser.

const bamakoRegex = /(bamako|hamdallaye|aci|sogoniko|sébénikoro|djélibougou|quinzambougou|boulkassoumbougou|banankabougou|magnambougou|niamakoro|hippodrome|bacodjicoroni|kalabancoura|kalabancoro|yirimadio|sotuba|sénou|kabala)/i;

/** « Bamako-Hamdallaye ACI 2000 » → « Bamako », « Kati-Sangarebougou » → « Kati » … */
export function normalizeCity(loc?: unknown): string {
  const str = String(loc || '').trim();
  if (!str) return 'Non renseignée';
  const l = str.toLowerCase();
  if (bamakoRegex.test(l)) return 'Bamako';
  if (l.includes('kati')) return 'Kati';
  if (l.includes('ségou') || l.includes('segou')) return 'Ségou';
  if (l.includes('kayes')) return 'Kayes';
  if (l.includes('sikasso')) return 'Sikasso';
  if (l.includes('mopti')) return 'Mopti';
  if (l.includes('gao')) return 'Gao';
  if (l.includes('tombouctou')) return 'Tombouctou';
  if (l.includes('koutiala')) return 'Koutiala';
  if (l.includes('kita')) return 'Kita';
  if (l.includes('koulikoro')) return 'Koulikoro';
  return str;
}

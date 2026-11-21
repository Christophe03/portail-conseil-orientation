import priveesData from '@/data/universites_privees.json';
import seriesMaliData from '@/data/series_mali.json';
import { slugify } from '@/lib/utils';

export interface GroundingUniversity {
  id: string;
  nom: string;
  sigle?: string;
  type: 'privée' | 'publique';
  localisation: string;
  contact?: string;
  site?: string;
  url: string;
  descriptionFiliere?: string;
  /** Universités publiques : facultés pertinentes avec conditions d'accès, frais et licences. */
  facultes?: {
    faculte: string;
    condition?: string;
    frais?: string;
    licences: string[];
  }[];
}

type PriveeJSON = {
  ID: string;
  Type?: string;
  Nom: string;
  Sigle?: string;
  Localisation?: string;
  Adresse?: string;
  Contact?: string;
  Mail?: string;
  Site?: string;
};

type SerieMaliJSON = {
  nom: string;
  universite?: {
    nom: string;
    fac?: {
      nom: string;
      abre?: string;
      condition?: string;
      frais?: string;
      licence?: { nom: string; debouche?: string[] }[];
    }[];
  }[];
};

const privees = priveesData as unknown as PriveeJSON[];
const seriesMali = seriesMaliData as unknown as SerieMaliJSON[];

/**
 * Table de correspondance Métier -> Domaines de recherche
 */
export const CAREER_DOMAIN_MAP: Record<string, string[]> = {
  comptable: ['gestion', 'comptabilité', 'finance', 'commerce', 'management', 'entreprise', 'banque'],
  gestionnaire: ['gestion', 'commerce', 'management', 'finance', 'entreprise'],
  banquier: ['finance', 'banque', 'gestion', 'commerce'],
  marketeur: ['marketing', 'commerce', 'communication'],
  médecin: ['santé', 'médecine', 'biologie', 'pharmacie', 'médical'],
  docteur: ['santé', 'médecine', 'biologie'],
  infirmier: ['santé', 'infirmier', 'médical'],
  'sage-femme': ['santé', 'sage-femme', 'médical'],
  pharmacien: ['santé', 'pharmacie', 'biologie'],
  avocat: ['droit', 'juridique', 'justice'],
  juriste: ['droit', 'juridique'],
  magistrat: ['droit', 'justice'],
  informaticien: ['informatique', 'technologie', 'génie logiciel', 'réseau', 'cyber'],
  développeur: ['informatique', 'génie logiciel', 'code', 'programmeur'],
  programmeur: ['informatique', 'génie logiciel', 'code'],
  ingénieur: ['génie', 'technologie', 'ingénierie', 'informatique', 'mines'],
  enseignant: ['enseignement', 'éducation', 'lettres', 'sciences'],
  professeur: ['enseignement', 'éducation'],
  agronome: ['agronomie', 'agriculture', 'élevage', 'environnement']
};

/**
 * Normalise la requête utilisateur :
 * - Corrige les fautes de frappe courantes (Bamacko -> Bamako, universite -> université, etc.)
 * - Traite les séries du BAC avec numéros (tse2 -> tse, tss1 -> tss)
 * - Étend les métiers en leurs domaines d'études correspondants
 * - Décodes les abréviations SMS
 */
export function normalizeUserQuery(userMessage: string): string {
  let q = userMessage.toLowerCase().trim();

  // 1. Correction des fautes et orthographes courantes
  const typoFixes: [RegExp, string][] = [
    [/\bbamacko\b/gi, 'bamako'],
    [/\bsebou\b/gi, 'ségou'],
    [/\buniversite\b/gi, 'université'],
    [/\bcomptabilite\b/gi, 'comptabilité'],
    [/\bmedecin\b/gi, 'médecin'],
    [/\bingenieur\b/gi, 'ingénieur'],
    [/\bdeveloppeur\b/gi, 'développeur'],
    [/\bpharmacien\b/gi, 'pharmacien'],
    [/\binfirmiere?\b/gi, 'infirmier']
  ];

  typoFixes.forEach(([regex, val]) => {
    q = q.replace(regex, val);
  });

  // 2. Traitement des séries avec chiffres (ex: TSS2 -> TSS, TSE1 -> TSE, TLL2 -> TLL)
  q = q.replace(/\b(tss|tse|tll|tal|tseco|tsexp|gco|cf|gmi|gc|gm|geln|gen)\d+\b/gi, '$1');

  // 3. Extension des séries complètes
  const seriesExpansions: [RegExp, string][] = [
    [/\b(terminale?\s+)?sciences?\s+exp[eé]rimentales?\b/gi, 'tse tsexp'],
    [/\b(terminale?\s+)?langues?\s+et\s+lettres?\b/gi, 'tll'],
    [/\b(terminale?\s+)?arts?\s+et\s+lettres?\b/gi, 'tal'],
    [/\b(terminale?\s+)?sciences?\s+sociales?\b/gi, 'tss'],
    [/\b(terminale?\s+)?sciences?\s+[eé]conomiques?\b/gi, 'tseco'],
    [/\b(gestion\s+et\s+comptabilit[eé]|comptabilit[eé]\s+finance)\b/gi, 'gco cf'],
    [/\bg[eé]nie\s+informatique\b/gi, 'gmi informatique'],
    [/\bg[eé]nie\s+civil\b/gi, 'gc génie civil'],
    [/\bg[eé]nie\s+m[eé]canique\b/gi, 'gm génie mécanique'],
    [/\bg[eé]nie\s+[eé]lectronique\b/gi, 'geln génie électronique'],
    [/\bg[eé]nie\s+[eé]nerg[eé]tique\b/gi, 'gen génie énergétique']
  ];

  seriesExpansions.forEach(([regex, val]) => {
    q = q.replace(regex, `$1${val}`);
  });

  // 4. Mapping des métiers vers les domaines
  Object.keys(CAREER_DOMAIN_MAP).forEach((career) => {
    if (new RegExp(`\\b${career}s?\\b`, 'i').test(q)) {
      const domains = CAREER_DOMAIN_MAP[career].join(' ');
      q += ` ${domains}`;
    }
  });

  // 5. Dictionnaire d'abréviations SMS et salutations
  const smsMap: [RegExp, string][] = [
    [/\bslt\b/gi, 'salut'],
    [/\bhello\b/gi, 'bonjour'],
    [/\bhi\b/gi, 'salut'],
    [/\bhey\b/gi, 'salut'],
    [/\bbjr\b/gi, 'bonjour'],
    [/\bbsr\b/gi, 'bonsoir'],
    [/\bmrc\b/gi, 'merci'],
    [/\b(cv|sva)\b/gi, 'ça va'],
    [/\bkow[eé]\b/gi, 'bonjour'],
    [/\bkof[eé]\b/gi, 'bonjour'],
    [/\bunivs?\b/gi, 'université'],
    [/\bfacs?\b/gi, 'faculté'],
    [/\bstp\b/gi, "s'il te plaît"],
    [/\bsvp\b/gi, "s'il vous plaît"]
  ];

  smsMap.forEach(([regex, val]) => {
    q = q.replace(regex, val);
  });

  return q;
}

/** Minuscule + suppression des accents, pour comparer « Ségou » et « segou ». */
export function fold(text: string): string {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

/** Test d'un mot-clé en mot entier (évite que « ia » corresponde à « social »). */
export function hasKeyword(foldedText: string, keyword: string): boolean {
  const kw = fold(keyword).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(^|[^a-z0-9])${kw}([^a-z0-9]|$)`).test(foldedText);
}

/** « Frais d’inscription cinq mille (5 000) Fcfa; … » → « 5 000 FCFA » */
export function extractFees(frais?: string): string | undefined {
  if (!frais) return undefined;
  const amount = frais.match(/\(([\d\s .]+)\)\s*f\s?cfa/i) || frais.match(/(\d[\d\s .]*)\s*f\s?cfa/i);
  return amount ? `${amount[1].trim()} FCFA` : frais.trim().slice(0, 90);
}

// Mots-clés de localisation
export const CITY_KEYWORDS: Record<string, string[]> = {
  bamako: ['bamako', 'aci', 'hamdallaye', 'sogoniko', 'sébénikoro', 'djélibougou', 'quinzambougou', 'boulkassoumbougou', 'banankabougou', 'magnambougou', 'niamakoro', 'hippodrome', 'bacodjicoroni', 'djicoroni', 'kalabancoura', 'kalabancoro', 'yirimadio', 'sotuba', 'sénou', 'kabala', 'daoudabougou', 'badalabougou', 'lafiabougou', 'missira', 'faladié'],
  kati: ['kati'],
  ségou: ['ségou'],
  kayes: ['kayes'],
  sikasso: ['sikasso'],
  mopti: ['mopti'],
  gao: ['gao'],
  tombouctou: ['tombouctou'],
  koutiala: ['koutiala'],
  kita: ['kita'],
  koulikoro: ['koulikoro', 'katibougou']
};

// Mots-clés de domaines (recherchés dans les noms d'établissements, facultés, licences et débouchés)
export const DOMAIN_KEYWORDS: Record<string, string[]> = {
  santé: ['santé', 'médecine', 'pharmacie', 'infirmier', 'infirmière', 'sage-femme', 'médical', 'médicale', 'odonto-stomatologie', 'socio sanitaires', 'paramédical'],
  informatique: ['informatique', 'génie logiciel', 'réseau', 'réseaux', 'cyber', 'cybersécurité', 'programmeur', 'programmation', 'développeur', 'data', 'numérique', 'télécommunications', 'digital'],
  gestion: ['gestion', 'commerce', 'finance', 'finances', 'comptabilité', 'management', 'business', 'marketing', 'banque', 'entreprise', 'comptable', 'économie', 'économiques', 'audit'],
  droit: ['droit', 'juridique', 'juridiques', 'justice', 'avocat', 'sciences politiques'],
  journalisme: ['journalisme', 'communication', 'presse', 'média', 'médias'],
  agronomie: ['agronomie', 'agriculture', 'agricole', 'élevage', 'environnement', 'forestières', 'halieutique', 'aquaculture', 'agro-business'],
  mines: ['mines', 'géologie', 'pétrole', 'énergie', 'pétrolier', 'minière'],
  génie: ['génie civil', 'génie électrique', 'génie mécanique', 'électrotechnique', 'électronique', 'mécanique', 'bâtiment', 'btp', 'industriel', 'industrielle'],
  enseignement: ['enseignement', 'éducation', 'maîtres', 'enseignant'],
  lettres: ['lettres', 'langues', 'anglais', 'linguistique', 'histoire', 'géographie', 'sociologie', 'philosophie', 'psychologie']
};

const SERIES_KEYWORDS = ['tse', 'tsexp', 'tss', 'tal', 'tll', 'tseco', 'gco', 'cf', 'gc', 'gm', 'gmi', 'geln', 'gen'];

const MAX_RESULTS = 8;

/**
 * Recherche les universités (privées et publiques) correspondant au message utilisateur.
 * Les critères détectés (série, domaine, ville) se cumulent : un établissement doit satisfaire
 * TOUS les critères exprimés, pas seulement l'un d'eux.
 * Prend en compte l'historique récent de la conversation pour le contexte (ex: "et à Kayes ?").
 */
export function findRelevantUniversities(
  userMessage: string,
  historyMessages: any[] = []
): GroundingUniversity[] {
  let combinedQuery = userMessage;

  // Si le message utilisateur est très court (ex: "et à Kayes ?"), on y ajoute le contexte des messages précédents
  if (userMessage.trim().length < 25 && historyMessages.length > 1) {
    const previousUserMessages = historyMessages
      .filter((m: any) => m.role === 'user' || m.role === 'human')
      .map((m: any) => String(m.content || ''))
      .join(' ');
    combinedQuery = `${previousUserMessages} ${userMessage}`;
  }

  const query = normalizeUserQuery(combinedQuery);
  if (!query) return [];
  const foldedQuery = fold(query);

  const matchedSeries = SERIES_KEYWORDS.filter((s) => hasKeyword(foldedQuery, s));

  // On privilégie la dernière ville mentionnée (« et à Kayes ? »)
  const foldedLastMessage = fold(normalizeUserQuery(userMessage));
  const citiesIn = (text: string) =>
    Object.keys(CITY_KEYWORDS).filter((city) => CITY_KEYWORDS[city].some((kw) => hasKeyword(text, kw)));
  const citiesInLastMessage = citiesIn(foldedLastMessage);
  const detectedCities = citiesInLastMessage.length > 0 ? citiesInLastMessage : citiesIn(foldedQuery);

  const detectedDomains = Object.keys(DOMAIN_KEYWORDS).filter((dom) =>
    DOMAIN_KEYWORDS[dom].some((kw) => hasKeyword(foldedQuery, kw))
  );
  const matchesDomain = (foldedText: string) =>
    detectedDomains.some((dom) => DOMAIN_KEYWORDS[dom].some((kw) => hasKeyword(foldedText, kw)));
  const matchesCity = (foldedText: string) =>
    detectedCities.some((city) => CITY_KEYWORDS[city].some((kw) => hasKeyword(foldedText, kw)));

  const namedMatches: GroundingUniversity[] = [];
  const publicMatches: GroundingUniversity[] = [];
  const privateMatches: GroundingUniversity[] = [];
  const seenIds = new Set<string>();

  // 1. Universités publiques : filtrées par série, puis par domaine au niveau des facultés et licences
  for (const serie of seriesMali) {
    const isSerieMatch = matchedSeries.length === 0 || matchedSeries.some((ms) => hasKeyword(fold(serie.nom), ms));

    for (const univ of serie.universite || []) {
      if (!univ.nom) continue;
      const publicId = `PUB-${slugify(univ.nom)}`;
      if (seenIds.has(publicId)) continue;

      const foldedName = fold(univ.nom);
      const isNamed = foldedQuery.includes(foldedName);
      if (!isNamed && !isSerieMatch) continue;
      // Sans série ni domaine, lister des publiques n'apporte rien de ciblé
      if (!isNamed && matchedSeries.length === 0 && detectedDomains.length === 0) continue;

      // Les publiques n'ont pas d'adresse dans les données : on n'écarte que si une autre ville que Bamako
      // est demandée et qu'elle n'apparaît pas dans le nom (ex. « Université de Ségou »).
      const otherCities = detectedCities.filter((c) => c !== 'bamako');
      if (!isNamed && otherCities.length > 0 && !otherCities.some((c) => CITY_KEYWORDS[c].some((kw) => hasKeyword(foldedName, kw)))) continue;
      // « à Bamako » : écarter les universités dont le nom désigne une autre ville (ex. « Université de Ségou »)
      const namesOtherCity = Object.keys(CITY_KEYWORDS)
        .filter((c) => c !== 'bamako' && !detectedCities.includes(c))
        .some((c) => CITY_KEYWORDS[c].some((kw) => hasKeyword(foldedName, kw)));
      if (!isNamed && detectedCities.length > 0 && namesOtherCity) continue;

      const faculties = univ.fac || [];
      // Les débouchés citent souvent des métiers transverses (« informatique », « santé ») : on ne regarde
      // que l'intitulé de la licence pour rester pertinent.
      const licenceText = (l: { nom: string }) => fold(l.nom);
      const relevantFacs = detectedDomains.length === 0
        ? faculties
        : faculties.filter((f) =>
            matchesDomain(fold(`${f.nom} ${f.abre || ''}`)) || (f.licence || []).some((l) => matchesDomain(licenceText(l)))
          );
      if (!isNamed && relevantFacs.length === 0) continue;

      const shownFacs = (relevantFacs.length > 0 ? relevantFacs : faculties).slice(0, 3);
      const facultes = shownFacs.map((f) => ({
        faculte: f.abre ? `${f.abre} (${f.nom})` : f.nom,
        condition: f.condition?.trim(),
        frais: extractFees(f.frais),
        licences: (f.licence || [])
          .filter((l) => detectedDomains.length === 0 || matchesDomain(licenceText(l)))
          .slice(0, 3)
          .map((l) => l.nom.trim()),
      }));

      seenIds.add(publicId);
      const entry: GroundingUniversity = {
        id: publicId,
        nom: univ.nom,
        type: 'publique',
        localisation: 'Mali (Publique)',
        url: `/universites/publiques/${slugify(serie.nom)}/${slugify(univ.nom)}`,
        descriptionFiliere: `Facultés: ${shownFacs.map((f) => f.abre || f.nom).join(', ')}`,
        facultes,
      };
      (isNamed ? namedMatches : publicMatches).push(entry);
    }
  }

  // 2. Universités privées : seuls le nom et l'adresse sont connus, donc le domaine se lit dans le nom
  for (const u of privees) {
    if (!u.Nom || seenIds.has(u.ID)) continue;
    const foldedName = fold(`${u.Nom} ${u.Sigle || ''}`);
    const foldedPlace = fold(`${u.Localisation || ''} ${u.Adresse || ''}`);

    const isNamed = foldedQuery.includes(fold(u.Nom)) || (!!u.Sigle && u.Sigle.length >= 3 && hasKeyword(foldedQuery, u.Sigle));
    if (!isNamed) {
      if (detectedDomains.length === 0 && detectedCities.length === 0) continue;
      if (detectedDomains.length > 0 && !matchesDomain(foldedName)) continue;
      if (detectedCities.length > 0 && !matchesCity(foldedPlace)) continue;
    }

    seenIds.add(u.ID);
    const slug = `${u.Sigle ? slugify(u.Sigle) : slugify(u.Nom)}-${slugify(u.ID || u.Nom)}`;
    const entry: GroundingUniversity = {
      id: u.ID,
      nom: u.Nom,
      sigle: u.Sigle,
      type: 'privée',
      localisation: u.Localisation || 'Mali',
      contact: u.Contact ? String(u.Contact).trim() : undefined,
      site: u.Site ? String(u.Site).trim() : undefined,
      url: `/universites/privees/${slug}`
    };
    (isNamed ? namedMatches : privateMatches).push(entry);
  }

  // Établissements cités nommément d'abord, puis publiques (frais et conditions connus), puis privées
  const publicSlots = privateMatches.length > 0 ? Math.min(publicMatches.length, 4) : MAX_RESULTS;
  return [
    ...namedMatches,
    ...publicMatches.slice(0, publicSlots),
    ...privateMatches,
  ].slice(0, MAX_RESULTS);
}

/**
 * Formate la liste des universités sous forme de bloc de texte structuré pour le prompt de Gemini.
 */
export function formatGroundingContext(universities: GroundingUniversity[]): string {
  if (universities.length === 0) {
    return "Aucune université spécifique sélectionnée pour cette requête. Si la question porte sur l'orientation, réponds de façon générale avec tact et invite à préciser la ville ou la filière.";
  }

  let text = "### DONNÉES RÉELLES DU SITE SUR LES UNIVERSITÉS PERTINENTES :\n";
  text += "RAPPEL STRICT : Ne recommande QUE des établissements de cette liste ci-dessous. Utilise EXACTEMENT leurs liens Markdown fournis.\n\n";

  universities.forEach((u, i) => {
    text += `${i + 1}. **${u.nom}**${u.sigle ? ` (${u.sigle})` : ''} — Type: ${u.type}\n`;
    text += `   - Localisation: ${u.localisation}\n`;
    if (u.contact) text += `   - Contact: ${u.contact}\n`;
    if (u.site) text += `   - Site web: ${u.site}\n`;
    if (u.facultes && u.facultes.length > 0) {
      u.facultes.forEach((f) => {
        text += `   - Faculté ${f.faculte}\n`;
        if (f.condition) text += `     · Condition d'accès : ${f.condition}\n`;
        if (f.frais) text += `     · Frais d'inscription : ${f.frais}\n`;
        if (f.licences.length > 0) text += `     · Licences : ${f.licences.join(' ; ')}\n`;
      });
    } else if (u.descriptionFiliere) {
      text += `   - ${u.descriptionFiliere}\n`;
    }
    text += `   - Lien fiche du site: [${u.nom}](${u.url})\n\n`;
  });

  return text;
}

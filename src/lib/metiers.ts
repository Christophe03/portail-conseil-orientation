import seriesMaliData from '@/data/series_mali.json';
import { extractFees, fold } from '@/lib/cos-data-matcher';
import { facultyAnchor, slugify } from '@/lib/utils';

// Métiers les plus recherchés par les élèves. Chaque métier est relié aux licences réelles
// dont l'intitulé ou les débouchés contiennent l'un de ses mots-clés (comparaison sans accents,
// en début de mot). `domaine` renvoie vers /orientation pour les écoles privées.
export const METIERS = [
  { slug: 'medecin', nom: 'Médecin', domaine: 'sante', keywords: ['medecin', 'medecine'], intro: 'Diagnostiquer, soigner et prévenir les maladies, à l’hôpital, en centre de santé ou en cabinet.' },
  { slug: 'pharmacien', nom: 'Pharmacien', domaine: 'sante', keywords: ['pharmacien', 'pharmacie'], intro: 'Préparer et délivrer les médicaments, conseiller les patients, travailler en officine, à l’hôpital ou dans l’industrie.' },
  { slug: 'infirmier', nom: 'Infirmier, sage-femme', domaine: 'sante', keywords: ['infirmier', 'infirmiere', 'sage-femme', 'soins', 'metiers de la sante'], intro: 'Prodiguer les soins au quotidien, accompagner les patients et les mères.' },
  { slug: 'developpeur', nom: 'Développeur informatique', domaine: 'informatique', keywords: ['developpeur en informatique', 'developpeur d', 'developpeur web', 'programm', 'informatique', 'logiciel'], intro: 'Concevoir des applications, des sites web et des logiciels.' },
  { slug: 'administrateur-reseaux', nom: 'Administrateur réseaux et télécoms', domaine: 'informatique', keywords: ['reseau', 'telecom', 'administrateur', 'cyber', 'securite informatique'], intro: 'Installer et sécuriser les réseaux, les serveurs et les systèmes de télécommunication.' },
  { slug: 'comptable', nom: 'Comptable, auditeur', domaine: 'gestion', keywords: ['comptable', 'comptabilite', 'auditeur', 'audit'], intro: 'Tenir les comptes, contrôler la gestion et certifier les finances d’une organisation.' },
  { slug: 'gestionnaire', nom: 'Gestionnaire, chef de projet', domaine: 'gestion', keywords: ['gestionnaire', 'chef de projet', 'gestion de projet', 'management', 'licence gestion', 'gestion d'], intro: 'Piloter des équipes, des budgets et des projets en entreprise, ONG ou administration.' },
  { slug: 'banque-finance', nom: 'Banque, finance, fiscalité', domaine: 'gestion', keywords: ['banque', 'bancaire', 'finance', 'financier', 'fiscal', 'fiscalite', 'microfinance'], intro: 'Conseiller les clients, analyser les risques et gérer l’argent des entreprises et de l’État.' },
  { slug: 'commercial-marketing', nom: 'Commercial, marketing', domaine: 'gestion', keywords: ['commercial', 'marketing', 'vente', 'vendeur'], intro: 'Faire connaître et vendre des produits et des services.' },
  { slug: 'juriste', nom: 'Juriste, avocat', domaine: 'droit', keywords: ['juriste', 'avocat', 'juridique', 'droit', 'notaire', 'huissier'], intro: 'Conseiller, rédiger des contrats, défendre des personnes et des entreprises devant la justice.' },
  { slug: 'enseignant', nom: 'Enseignant, professeur', domaine: 'enseignement', keywords: ['enseignant', 'professeur', 'enseignement', 'formateur'], intro: 'Transmettre des savoirs à l’école, au lycée ou à l’université.' },
  { slug: 'journaliste', nom: 'Journaliste, chargé de communication', domaine: 'journalisme', keywords: ['journaliste', 'journalisme', 'communication', 'communicant', 'animateur', 'redacteur'], intro: 'Informer le public, produire des contenus et gérer l’image des organisations.' },
  { slug: 'genie-civil', nom: 'Ingénieur ou technicien en génie civil', domaine: 'genie', keywords: ['genie civil', 'btp', 'batiment', 'topograph', 'conducteur de travaux'], intro: 'Concevoir et construire routes, ponts et bâtiments, suivre les chantiers.' },
  { slug: 'electricite-energie', nom: 'Électricité et énergie', domaine: 'genie', keywords: ['electri', 'electrotechn', 'energie', 'solaire', 'electronique'], intro: 'Produire, distribuer et maintenir l’énergie électrique et les installations.' },
  { slug: 'agronome', nom: 'Agronome, technicien agricole', domaine: 'agronomie', keywords: ['agronom', 'agricole', 'agriculture', 'elevage', 'veterinaire', 'aquaculture', 'forestier', 'irrigation'], intro: 'Améliorer les cultures, l’élevage et la gestion de l’eau et des forêts.' },
  { slug: 'geologue-mines', nom: 'Géologue, métiers des mines', domaine: 'mines', keywords: ['geolog', 'minier', 'miniere', 'mines', 'petrol', 'geomaticien'], intro: 'Étudier les sols et les ressources, travailler dans les mines et l’énergie.' },
  { slug: 'statisticien', nom: 'Statisticien, analyste de données', domaine: 'informatique', keywords: ['statisticien', 'statistique', 'analyste de donnees', 'data', 'biostatisticien'], intro: 'Collecter et analyser des données pour éclairer les décisions.' },
  { slug: 'traducteur', nom: 'Traducteur, interprète', domaine: 'lettres', keywords: ['traducteur', 'interprete', 'traduction'], intro: 'Faire passer des textes et des paroles d’une langue à une autre.' },
] as const;

export type Metier = (typeof METIERS)[number];

type Licence = { nom: string; debouche?: string[] };
type Faculte = { nom: string; abre?: string; condition?: string; frais?: string; licence?: Licence[] };
type Groupe = { nom: string; universite?: { nom: string; fac?: Faculte[] }[] };
const groupes = seriesMaliData as unknown as Groupe[];

function matches(text: string, keywords: readonly string[]) {
  const t = fold(text);
  // début de mot : « electri » trouve « électricien », pas « bioélectricité »
  return keywords.some((kw) => new RegExp(`(^|[^a-z0-9])${fold(kw).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(t));
}

export type MetierFormation = {
  licence: string;
  faculte: string;
  universite: string;
  url: string;
  condition?: string;
  frais?: string;
  debouches: string[];
  series: string[];
};

export function getMetier(slug: string) {
  return METIERS.find((m) => m.slug === slug);
}

/** Licences publiques qui mènent au métier, avec les séries qui y donnent accès. */
export function findMetierFormations(metier: Metier): MetierFormation[] {
  const byKey = new Map<string, MetierFormation>();
  for (const g of groupes) {
    for (const u of g.universite || []) {
      for (const f of u.fac || []) {
        for (const l of f.licence || []) {
          const debouches = (l.debouche || []).map((d) => d.trim()).filter(Boolean);
          const hits = debouches.filter((d) => matches(d, metier.keywords));
          if (!matches(l.nom, metier.keywords) && hits.length === 0) continue;
          const key = `${u.nom}|${f.abre || f.nom}|${l.nom}`;
          const existing = byKey.get(key);
          if (existing) {
            if (!existing.series.includes(g.nom)) existing.series.push(g.nom);
            continue;
          }
          byKey.set(key, {
            licence: l.nom.trim(),
            faculte: f.abre ? `${f.abre} · ${f.nom.trim()}` : f.nom.trim(),
            universite: u.nom.trim(),
            url: `/universites/publiques/${slugify(g.nom)}/${slugify(u.nom)}#${facultyAnchor(f)}`,
            condition: f.condition?.trim(),
            frais: extractFees(f.frais),
            debouches: hits.length > 0 ? hits : debouches.slice(0, 4),
            series: [g.nom],
          });
        }
      }
    }
  }
  // Les licences dont l'intitulé correspond d'abord, puis celles qui y mènent par leurs débouchés
  return Array.from(byKey.values()).sort(
    (a, b) => Number(matches(b.licence, metier.keywords)) - Number(matches(a.licence, metier.keywords))
  );
}

import Link from 'next/link';
import type { Metadata } from 'next';
import {
  AcademicCapIcon,
  ArrowRightIcon,
  BookOpenIcon,
  CalculatorIcon,
  CheckCircleIcon,
  ClipboardDocumentCheckIcon,
  LightBulbIcon,
  ScaleIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';
import { BreadcrumbStructuredData, FAQStructuredData } from '@/components/seo/StructuredData';

export const metadata: Metadata = {
  title: 'Système LMD au Mali : Licence, Master, Doctorat, UE et Crédits',
  description:
    'Tout comprendre sur le système LMD au Mali : différence entre Licence classique et Licence pro, Master recherche et pro, Doctorat, UE, modules, crédits et validation.',
  keywords: [
    'système LMD Mali',
    'Licence Master Doctorat Mali',
    'différence licence classique et licence professionnelle',
    'c est quoi une UE université',
    'crédits LMD validation module',
    'Master recherche vs Master professionnel',
    'Doctorat Mali conditions',
    'système universitaire malien',
  ],
  alternates: { canonical: '/systeme-lmd' },
  openGraph: {
    title: 'Système LMD au Mali : Guide complet (Licence, Master, Doctorat, UE & Crédits)',
    description:
      'Comprendre le fonctionnement du LMD à l’université au Mali : cycles, différences classique vs pro, UE, modules, crédits, compensation et rattrapage.',
    url: '/systeme-lmd',
    type: 'article',
    locale: 'fr_FR',
  },
};

const LMD_FAQS = [
  {
    question: "C'est quoi le système LMD au Mali ?",
    answer:
      "Le système LMD (Licence, Master, Doctorat) est l'organisation universitaire en 3 grades reconnue à l'international (espace CAMES / UEMOA) : Bac+3 pour la Licence (6 semestres, 180 crédits), Bac+5 pour le Master (4 semestres supplémentaires, 120 crédits) et Bac+8 pour le Doctorat (6 semestres supplémentaires, 180 crédits).",
  },
  {
    question: 'Quelle est la différence entre une Licence classique et une Licence professionnelle ?',
    answer:
      "La Licence classique (ou fondamentale) privilégie la théorie et prépare surtout à la poursuite d'études en Master. La Licence professionnelle (LPro) est axée sur la pratique, les stages en entreprise et l'insertion rapide sur le marché du travail dès Bac+3, même si une poursuite en Master pro reste possible.",
  },
  {
    question: "Qu'est-ce qu'une UE, un module (ECUE) et un crédit en LMD ?",
    answer:
      "Une Unité d'Enseignement (UE) regroupe plusieurs matières appelées modules ou ECUE (Éléments Constitutifs d'UE). Chaque UE vaut un nombre de crédits représentant la charge de travail de l'étudiant. Un semestre compte 30 crédits, soit 60 crédits par année universitaire.",
  },
  {
    question: 'Comment valider un module et une UE dans le système LMD ?',
    answer:
      "Une UE est validée dès que la moyenne générale pondérée de ses modules est supérieure ou égale à 10/20 (sans note éliminatoire si le règlement de la faculté en fixe une). Les crédits d'une UE validée sont capitalisés définitivement. En cas d'échec, l'étudiant passe la session de rattrapage pour les modules non validés.",
  },
];

const CYCLES = [
  {
    grade: 'Licence (L1, L2, L3)',
    niveau: 'Bac + 3',
    duree: '3 ans (6 semestres)',
    credits: '180 crédits',
    acces: 'Baccalauréat malien (ou BT2 / équivalent selon la filière)',
    objectif: 'Acquérir les bases disciplinaires ou un métier opérationnel (LPro).',
  },
  {
    grade: 'Master (M1, M2)',
    niveau: 'Bac + 5',
    duree: '2 ans (4 semestres)',
    credits: '120 crédits (300 cumulés)',
    acces: 'Licence validée (180 crédits) + sélection sur dossier / entretien ou concours',
    objectif: 'Se spécialiser à haut niveau (Master Pro) ou s’initier à la recherche (Master Recherche).',
  },
  {
    grade: 'Doctorat (D1, D2, D3)',
    niveau: 'Bac + 8',
    duree: '3 ans (6 semestres)',
    credits: '180 crédits (480 cumulés)',
    acces: 'Master Recherche (ou équivalent) + projet de thèse validé par une École Doctorale',
    objectif: 'Produire une recherche originale (thèse) pour devenir enseignant-chercheur ou expert.',
  },
];

const SECTIONS_NAV = [
  { id: 'definition', label: '1. C’est quoi le LMD ?' },
  { id: 'licence', label: '2. Licence classique vs Pro' },
  { id: 'master', label: '3. Master Recherche vs Pro' },
  { id: 'doctorat', label: '4. Le Doctorat' },
  { id: 'ue-credits', label: '5. UE, Modules & Crédits' },
  { id: 'validation', label: '6. Valider un module & passer' },
  { id: 'conseils', label: '7. Conseils pratiques' },
];

export default function SystemeLMDPage() {
  return (
    <div className="min-h-screen bg-slate-50/70 dark:bg-logo-darkBg pt-24 pb-16 sm:pt-32 sm:pb-24">
      <BreadcrumbStructuredData
        items={[
          { name: 'Accueil', item: '/' },
          { name: 'Système LMD', item: '/systeme-lmd' },
        ]}
      />
      <FAQStructuredData faqs={LMD_FAQS} />

      <div className="container-custom max-w-4xl space-y-8">
        {/* En-tête */}
        <header>
          <p className="text-xs font-bold uppercase tracking-wider text-primary-700 dark:text-logo-sky mb-2">
            Guide universitaire · Mali & Espace CAMES
          </p>
          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight">
            Comprendre le Système LMD (Licence – Master – Doctorat)
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Quand on entre à l’université après le Bac au Mali, on entend tout de suite parler de <strong>semestres</strong>,{' '}
            <strong>UE</strong>, <strong>ECUE</strong>, <strong>crédits</strong>, <strong>compensation</strong> ou encore de{' '}
            <strong>Licence professionnelle</strong>. Ce guide explique tout simplement, étape par étape.
          </p>

          {/* Sommaire rapide */}
          <nav aria-label="Sommaire du guide LMD" className="mt-5 flex flex-wrap gap-2">
            {SECTIONS_NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-logo-darkCard px-3 py-1.5 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-logo-deep hover:text-logo-deep dark:hover:text-logo-sky transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </header>

        {/* 1. Définition & Architecture 3-5-8 */}
        <section
          id="definition"
          className="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-logo-darkCard p-5 sm:p-7 shadow-card space-y-4"
        >
          <h2 className="flex items-center gap-2.5 text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            <AcademicCapIcon className="h-6 w-6 text-logo-deep dark:text-logo-sky flex-shrink-0" aria-hidden="true" />
            1. C’est quoi le système LMD ?
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Le <strong>LMD</strong> signifie <strong>Licence – Master – Doctorat</strong>. Adopté par les universités publiques et
            privées du Mali (dans le cadre du CAMES et de l’UEMOA), il remplace l’ancien système (DEUG, Maîtrise, DEA/DESS) par
            une architecture internationale en <strong>3 niveaux (3 – 5 – 8 ans après le Bac)</strong>.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
            <div className="rounded-xl bg-slate-50 dark:bg-logo-darkBg p-3.5 border border-slate-200/70 dark:border-slate-800">
              <p className="font-bold text-logo-deep dark:text-logo-sky">Semestrialisation</p>
              <p className="mt-1 text-slate-600 dark:text-slate-300 text-xs sm:text-sm">
                Chaque année est divisée en 2 semestres (S1/S2 en L1, S3/S4 en L2, S5/S6 en L3).
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-logo-darkBg p-3.5 border border-slate-200/70 dark:border-slate-800">
              <p className="font-bold text-logo-deep dark:text-logo-sky">Capitalisation</p>
              <p className="mt-1 text-slate-600 dark:text-slate-300 text-xs sm:text-sm">
                Une matière (UE) validée est acquise pour toujours : on ne la repasse plus, même en cas de redoublement.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-logo-darkBg p-3.5 border border-slate-200/70 dark:border-slate-800">
              <p className="font-bold text-logo-deep dark:text-logo-sky">Mobilité internationale</p>
              <p className="mt-1 text-slate-600 dark:text-slate-300 text-xs sm:text-sm">
                Les diplômes et crédits sont comparables dans toute l’Afrique francophone, en Europe et ailleurs.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto pt-2">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
                  <th className="py-2.5 pr-4 font-bold">Grade</th>
                  <th className="py-2.5 pr-4 font-bold">Niveau</th>
                  <th className="py-2.5 pr-4 font-bold">Durée & Crédits</th>
                  <th className="py-2.5 font-bold">Conditions d’accès</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800">
                {CYCLES.map((c) => (
                  <tr key={c.grade}>
                    <td className="py-3 pr-4 font-bold text-slate-900 dark:text-white whitespace-nowrap">{c.grade}</td>
                    <td className="py-3 pr-4 font-semibold text-logo-deep dark:text-logo-sky whitespace-nowrap">{c.niveau}</td>
                    <td className="py-3 pr-4 text-slate-700 dark:text-slate-200">
                      {c.duree} · <span className="font-semibold">{c.credits}</span>
                    </td>
                    <td className="py-3 text-slate-600 dark:text-slate-300">{c.acces}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 2. La Licence : Classique vs Professionnelle */}
        <section
          id="licence"
          className="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-logo-darkCard p-5 sm:p-7 shadow-card space-y-4"
        >
          <h2 className="flex items-center gap-2.5 text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            <ScaleIcon className="h-6 w-6 text-logo-deep dark:text-logo-sky flex-shrink-0" aria-hidden="true" />
            2. Pourquoi la Licence ? Classique vs Professionnelle
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            La <strong>Licence (Bac+3, 180 crédits)</strong> est le premier diplôme universitaire. Elle donne un socle solide
            et existe sous deux grandes formes au Mali :
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-logo-darkBg p-4 sm:p-5 space-y-2.5">
              <span className="inline-block rounded-full bg-logo-deep/10 dark:bg-logo-sky/20 px-3 py-0.5 text-xs font-bold text-logo-deep dark:text-logo-sky">
                Licence Classique (Fondamentale / Académique)
              </span>
              <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-200 list-disc pl-5">
                <li><strong>Objectif :</strong> approfondir les théories et préparer la poursuite en Master (puis Doctorat).</li>
                <li><strong>Accès :</strong> souvent sur titre (sans concours) via Campus Mali dans les facultés (FST, FDPRI, FDPU, FSEG, FSHSE, etc.).</li>
                <li><strong>Contenu :</strong> cours magistraux, TD/TP, méthodologie académique, mémoire ou rapport en L3.</li>
                <li><strong>Pour qui ?</strong> Ceux qui envisagent des études longues (Bac+5 ou Bac+8), l’enseignement, la magistrature, la recherche ou les concours administratifs.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-logo-deep/30 dark:border-logo-sky/30 bg-logo-deep/[0.03] dark:bg-logo-sky/[0.06] p-4 sm:p-5 space-y-2.5">
              <span className="inline-block rounded-full bg-emerald-100 dark:bg-emerald-950/60 px-3 py-0.5 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                Licence Professionnelle (LPro)
              </span>
              <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-200 list-disc pl-5">
                <li><strong>Objectif :</strong> apprendre un métier concret et travailler rapidement dès Bac+3.</li>
                <li><strong>Accès :</strong> souvent <strong>sur concours ou sélection de dossier</strong> (ex. IUG, IUT, instituts spécialisés et écoles privées agréées) ; ouverte aux bacheliers et parfois aux titulaires de BT2.</li>
                <li><strong>Contenu :</strong> forte pratique, projets encadrés, intervenants professionnels et <strong>stage obligatoire en entreprise</strong> avec soutenance.</li>
                <li><strong>Pour qui ?</strong> Ceux qui veulent un diplôme directement opérationnel (comptabilité, informatique de gestion, logistique, GRH, commerce, génie, etc.).</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 3. Le Master : Recherche vs Professionnel */}
        <section
          id="master"
          className="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-logo-darkCard p-5 sm:p-7 shadow-card space-y-4"
        >
          <h2 className="flex items-center gap-2.5 text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            <BookOpenIcon className="h-6 w-6 text-logo-deep dark:text-logo-sky flex-shrink-0" aria-hidden="true" />
            3. Le Master (Bac + 5) : Recherche vs Professionnel
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Le <strong>Master</strong> dure <strong>2 ans (M1 et M2, 4 semestres, 120 crédits)</strong> après la Licence. Au Mali,
            l’accès en Master se fait généralement <strong>sur étude de dossier</strong> (relevés de notes de Licence, moyenne,
            mention), parfois complété par un test ou un entretien, et les frais d’inscription sont plus élevés qu’en Licence.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 space-y-2">
              <h3 className="font-bold text-slate-900 dark:text-white">Master de Recherche</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Vise l’analyse scientifique approfondie et la rédaction d’un <strong>mémoire de recherche</strong>. C’est la voie
                principale et quasi indispensable pour être admis en <strong>Doctorat</strong>.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 space-y-2">
              <h3 className="font-bold text-slate-900 dark:text-white">Master Professionnel</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Vise des postes de cadre supérieur, d’ingénieur ou de manager en entreprise, banque, ONG ou administration.
                Inclut un <strong>stage long</strong> et un mémoire professionnel orienté terrain.
              </p>
            </div>
          </div>
        </section>

        {/* 4. Le Doctorat */}
        <section
          id="doctorat"
          className="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-logo-darkCard p-5 sm:p-7 shadow-card space-y-3"
        >
          <h2 className="flex items-center gap-2.5 text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            <SparklesIcon className="h-6 w-6 text-logo-deep dark:text-logo-sky flex-shrink-0" aria-hidden="true" />
            4. Le Doctorat (Bac + 8)
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Le <strong>Doctorat</strong> est le plus haut diplôme universitaire (<strong>3 ans minimum, 6 semestres, 180 crédits</strong> après le Master).
            Il se prépare au sein d’une <strong>École Doctorale</strong> sous la direction d’un professeur habilité (directeur de thèse).
          </p>
          <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-200 list-disc pl-5">
            <li><strong>Conditions d’accès :</strong> être titulaire d’un Master de Recherche (avec une bonne mention, souvent ≥ 12/20 ou Assez Bien/Bien), présenter un <strong>projet de thèse</strong> original et obtenir l’accord d’un directeur de thèse et de l’École Doctorale.</li>
            <li><strong>Validation :</strong> suivi de séminaires doctoraux, publications scientifiques, rédaction et <strong>soutenance publique de la thèse</strong> devant un jury.</li>
            <li><strong>Débouchés :</strong> enseignant-chercheur à l’université, chercheur en institut (IER, INRSP, etc.), consultant international ou expert de haut niveau.</li>
          </ul>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Note : en Médecine, Pharmacie et Odontostomatologie, le Doctorat d’exercice suit un cursus spécifique (6 à 7 ans) distinct du Doctorat de recherche (PhD).
          </p>
        </section>

        {/* 5. UE, Modules (ECUE) et Crédits */}
        <section
          id="ue-credits"
          className="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-logo-darkCard p-5 sm:p-7 shadow-card space-y-4"
        >
          <h2 className="flex items-center gap-2.5 text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            <CalculatorIcon className="h-6 w-6 text-logo-deep dark:text-logo-sky flex-shrink-0" aria-hidden="true" />
            5. UE, Modules (ECUE) et Crédits : comment ça marche ?
          </h2>

          <div className="space-y-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
            <div className="rounded-xl bg-slate-50 dark:bg-logo-darkBg p-4 border border-slate-200/70 dark:border-slate-800">
              <h3 className="font-bold text-slate-900 dark:text-white">Qu’est-ce qu’une UE (Unité d’Enseignement) ?</h3>
              <p className="mt-1 text-sm">
                Une <strong>UE</strong> est un « bloc » de matières cohérentes autour d’un même thème (ex. : <em>UE Mathématiques générales</em> ou <em>UE Comptabilité & Finance</em>). On distingue généralement les <strong>UE fondamentales</strong> (cœur de la filière), les <strong>UE de spécialité</strong> et les <strong>UE transversales</strong> (anglais, informatique, méthodologie).
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 dark:bg-logo-darkBg p-4 border border-slate-200/70 dark:border-slate-800">
              <h3 className="font-bold text-slate-900 dark:text-white">Qu’est-ce qu’un Module ou ECUE ?</h3>
              <p className="mt-1 text-sm">
                Un <strong>ECUE</strong> (Élément Constitutif d’Unité d’Enseignement), souvent appelé <strong>module</strong>, est une matière précise à l’intérieur d’une UE. Exemple : l’<em>UE Informatique de base</em> peut contenir deux modules : <em>Algorithmique</em> et <em>Bureautique</em>.
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 dark:bg-logo-darkBg p-4 border border-slate-200/70 dark:border-slate-800">
              <h3 className="font-bold text-slate-900 dark:text-white">Qu’est-ce qu’un Crédit ?</h3>
              <p className="mt-1 text-sm">
                Le <strong>crédit</strong> mesure la charge de travail totale d’une UE (cours magistraux + TD + TP + travail personnel : 1 crédit ≈ 20 à 25 heures de travail). Il sert aussi de poids (coefficient) dans le calcul de la moyenne :
              </p>
              <ul className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs font-bold">
                <li className="rounded-lg bg-white dark:bg-logo-darkCard p-2.5 border border-slate-200 dark:border-slate-700 text-logo-deep dark:text-logo-sky">
                  1 Semestre = 30 crédits
                </li>
                <li className="rounded-lg bg-white dark:bg-logo-darkCard p-2.5 border border-slate-200 dark:border-slate-700 text-logo-deep dark:text-logo-sky">
                  1 Année = 60 crédits
                </li>
                <li className="rounded-lg bg-white dark:bg-logo-darkCard p-2.5 border border-slate-200 dark:border-slate-700 text-logo-deep dark:text-logo-sky">
                  Licence = 180 crédits
                </li>
                <li className="rounded-lg bg-white dark:bg-logo-darkCard p-2.5 border border-slate-200 dark:border-slate-700 text-logo-deep dark:text-logo-sky">
                  Master = +120 crédits
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* 6. Comment valider un module, une UE, un semestre et passer en année supérieure */}
        <section
          id="validation"
          className="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-logo-darkCard p-5 sm:p-7 shadow-card space-y-4"
        >
          <h2 className="flex items-center gap-2.5 text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            <ClipboardDocumentCheckIcon className="h-6 w-6 text-logo-deep dark:text-logo-sky flex-shrink-0" aria-hidden="true" />
            6. Comment valider un module, une UE et passer en classe supérieure ?
          </h2>

          <div className="space-y-3 text-sm text-slate-700 dark:text-slate-200">
            <div className="flex items-start gap-3">
              <CheckCircleIcon className="h-5 w-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <strong>Note d’un module (ECUE) :</strong> elle combine généralement le <strong>Contrôle Continu (CC)</strong> (devoirs, interrogations, présence en TD/TP, souvent 30 à 40 %) et l’<strong>Examen final</strong> (60 à 70 %). Un module est validé directement avec une note <strong>≥ 10/20</strong>.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircleIcon className="h-5 w-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <strong>Validation d’une UE & Compensation :</strong> une UE est validée si la moyenne pondérée de ses modules est <strong>≥ 10/20</strong>. Un module à 08/20 peut être compensé par un autre module à 12/20 dans la même UE — <em>sauf si le règlement fixe une note éliminatoire</em> (souvent &lt; 06/20 ou 07/20 selon la faculté).
              </p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircleIcon className="h-5 w-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <strong>Session de rattrapage :</strong> si une UE n’est pas validée en session normale, l’étudiant repasse uniquement les modules non validés (&lt; 10/20) de cette UE lors de la session de rattrapage.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircleIcon className="h-5 w-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <strong>Passage en année supérieure & Dette de crédits :</strong> pour passer en classe supérieure (ex. L1 → L2), il faut valider <strong>60/60 crédits</strong>. De nombreux établissements autorisent un <strong>passage conditionnel (avec dette)</strong> à partir d’un seuil (souvent <strong>45 à 48 crédits sur 60</strong>, soit 75 % à 80 %) : l’étudiant passe en L2 mais devra obligatoirement valider ses UE manquantes de L1 pour obtenir son diplôme de Licence.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircleIcon className="h-5 w-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <strong>Capitalisation :</strong> toute UE validée reste acquise définitivement. Même si vous redoublez une année, vous ne repassez que les UE non validées.
              </p>
            </div>
          </div>
        </section>

        {/* 7. Conseils pratiques */}
        <section
          id="conseils"
          className="scroll-mt-24 rounded-2xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/70 dark:bg-amber-950/30 p-5 sm:p-7 space-y-3"
        >
          <h2 className="flex items-center gap-2.5 text-lg sm:text-xl font-black text-amber-950 dark:text-amber-100">
            <LightBulbIcon className="h-6 w-6 text-amber-600 dark:text-amber-400 flex-shrink-0" aria-hidden="true" />
            7. Aspects importants à prendre en compte dès la 1re année
          </h2>
          <ul className="space-y-2 text-sm text-amber-950/90 dark:text-amber-100/90 list-disc pl-5">
            <li><strong>Ne négligez jamais les TD et TP :</strong> ils comptent dans le contrôle continu et font souvent la différence entre 09/20 et 11/20.</li>
            <li><strong>Vérifiez le règlement pédagogique de votre faculté :</strong> les règles exactes de compensation, de note éliminatoire et de passage conditionnel varient légèrement d’une université à l’autre.</li>
            <li><strong>Surveillez les crédits des UE fondamentales :</strong> une UE à 6 crédits pèse deux fois plus dans votre moyenne qu’une UE à 3 crédits.</li>
            <li><strong>Choisissez votre parcours selon votre projet :</strong> si vous voulez travailler vite, visez une <strong>Licence Pro</strong> ; si vous visez la recherche, la médecine, le droit supérieur ou un Doctorat, optez pour la <strong>Licence classique</strong>.</li>
          </ul>
        </section>

        {/* Liens d'action suivants */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Link
            href="/orientation"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-logo-deep px-4 text-sm font-bold text-white hover:bg-logo-deepHover dark:bg-logo-sky dark:hover:bg-logo-skyHover transition-colors"
          >
            Trouver ma formation
            <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/universites"
            className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-logo-darkCard px-4 text-sm font-bold text-logo-deep dark:text-logo-sky hover:border-logo-deep transition-colors"
          >
            Explorer les universités
          </Link>
          <Link
            href="/bourses"
            className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-logo-darkCard px-4 text-sm font-bold text-logo-deep dark:text-logo-sky hover:border-logo-deep transition-colors"
          >
            Simuler ma bourse CENOU
          </Link>
        </div>
      </div>
    </div>
  );
}

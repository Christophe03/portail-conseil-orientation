import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowTopRightOnSquareIcon, CalendarDaysIcon, LightBulbIcon } from '@heroicons/react/24/outline';
import { BreadcrumbStructuredData, FAQStructuredData, HowToStructuredData } from '@/components/seo/StructuredData';

export const metadata: Metadata = {
  title: 'Inscription Campus Mali pas à pas',
  description:
    'Créer son compte Campus Mali, activer l\'adresse @campusmali.ml et faire ses trois choix de formation : le guide complet des nouveaux bacheliers.',
  alternates: { canonical: '/inscription' },
};

const CAMPUS_MALI_URL = 'https://www.campusmali.ml';

const ETAPES = [
  {
    title: 'Créer votre compte',
    items: [
      'Allez sur campusmali.ml et cliquez sur « Préinscription en ligne ».',
      'Choisissez le profil « Bachelier de l’année en cours », puis « Créer un compte ».',
      'Remplissez le formulaire et validez.',
    ],
  },
  {
    title: 'Activer votre adresse @campusmali.ml',
    items: [
      'Une adresse e-mail @campusmali.ml et un mot de passe provisoire sont créés pour vous : notez-les.',
      'Cliquez sur le logo Campus Mali en bas de page pour valider : vous arrivez sur la connexion Gmail.',
      'Connectez-vous avec cette adresse et le mot de passe provisoire : l’adresse est activée.',
    ],
  },
  {
    title: 'Faire vos trois choix de formation',
    items: [
      'Revenez sur campusmali.ml, « Préinscription en ligne », et connectez-vous avec votre identifiant ou numéro de téléphone.',
      'Remplacez le mot de passe provisoire par un mot de passe que vous n’oublierez pas.',
      'Renseignez le formulaire, puis faites vos trois choix de formation.',
      'Enregistrez, puis cliquez sur « Envoyer ».',
    ],
  },
  {
    title: 'Suivre votre dossier et vous inscrire',
    items: [
      'Consultez souvent votre compte pour voir l’évolution de votre candidature.',
      'Une fois votre choix confirmé, inscrivez-vous physiquement dans votre établissement d’accueil avec les documents demandés.',
    ],
  },
];

const INSCRIPTION_FAQS = [
  {
    question: 'Comment s’inscrire sur Campus Mali après le Bac ?',
    answer:
      "Allez sur campusmali.ml, cliquez sur « Préinscription en ligne », créez un compte « Bachelier de l'année en cours », activez votre adresse @campusmali.ml via Gmail avec le mot de passe provisoire, puis reconnectez-vous pour formuler vos trois choix de formation et envoyer le dossier.",
  },
  {
    question: 'Combien de choix de formation peut-on faire sur Campus Mali ?',
    answer:
      "Chaque nouveau bachelier peut formuler trois choix de formation sur Campus Mali. Il est fortement conseillé d'inclure au moins une formation non sélective (sans concours ni sélection de dossier) parmi ces trois choix.",
  },
];

export default function InscriptionPage() {
  return (
    <div className="min-h-screen bg-slate-50/70 dark:bg-[#0a192f] pt-24 pb-16 sm:pt-32 sm:pb-24">
      <BreadcrumbStructuredData items={[{ name: 'Accueil', item: '/' }, { name: 'Inscription Campus Mali', item: '/inscription' }]} />
      <FAQStructuredData faqs={INSCRIPTION_FAQS} />
      <HowToStructuredData
        name="Comment s'inscrire sur Campus Mali après le Bac"
        description="Guide complet en 4 étapes pour créer son compte Campus Mali, activer son adresse @campusmali.ml et valider ses trois choix de formation."
        url="/inscription"
        steps={ETAPES.map((e) => ({ name: e.title, text: e.items.join(' ') }))}
      />
      <div className="container-custom max-w-3xl space-y-6">
        <header>
          <p className="text-xs font-bold uppercase tracking-wider text-[#3B9DF8] mb-2">Après le Bac</p>
          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight">S’inscrire sur Campus Mali</h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Campus Mali est la plateforme nationale d’orientation et d’inscription post-bac. Toutes les candidatures aux universités publiques passent par elle.
          </p>
        </header>

        <div className="flex items-start gap-3 rounded-2xl border border-[#3B9DF8]/30 bg-[#3B9DF8]/10 p-4 text-sm text-slate-800 dark:text-slate-100">
          <CalendarDaysIcon className="h-5 w-5 flex-shrink-0 text-[#13508F] dark:text-[#3B9DF8]" />
          <p>
            Les dates d’ouverture et de clôture changent chaque année : consultez le calendrier en cours sur{' '}
            <a href={CAMPUS_MALI_URL} target="_blank" rel="noopener noreferrer" className="font-semibold underline">campusmali.ml</a>.
            Préparez vos choix dès maintenant.
          </p>
        </div>

        <ol className="space-y-4">
          {ETAPES.map((etape, i) => (
            <li key={etape.title} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#112240] p-4 sm:p-6 shadow-card">
              <h2 className="flex items-center gap-3 text-base sm:text-lg font-black text-slate-900 dark:text-white mb-3">
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#13508F] text-sm text-white">{i + 1}</span>
                {etape.title}
              </h2>
              <ul className="space-y-2 pl-11 text-sm text-slate-700 dark:text-slate-200 list-disc marker:text-[#3B9DF8]">
                {etape.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-100">
          <LightBulbIcon className="h-5 w-5 flex-shrink-0" />
          <p>
            <strong>Conseil important :</strong> parmi vos trois choix, mettez au moins une formation <strong>non sélective</strong>, c’est-à-dire
            sans concours ni sélection de dossier. Les fiches universités indiquent pour chaque faculté si l’accès est « sans concours ».
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <a
            href={CAMPUS_MALI_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#13508F] px-4 text-sm font-bold text-white hover:bg-[#0e3a6a] dark:bg-[#3B9DF8]"
          >
            Aller sur Campus Mali
            <ArrowTopRightOnSquareIcon className="h-4 w-4" />
          </a>
          <Link href="/orientation" className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#112240] px-4 text-sm font-bold text-[#13508F] dark:text-[#3B9DF8]">
            Préparer mes 3 choix
          </Link>
          <Link href="/bourses" className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#112240] px-4 text-sm font-bold text-[#13508F] dark:text-[#3B9DF8]">
            Demander la bourse
          </Link>
        </div>
      </div>
    </div>
  );
}

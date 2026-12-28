import Link from 'next/link';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ArrowTopRightOnSquareIcon, DocumentTextIcon, InformationCircleIcon } from '@heroicons/react/24/outline';
import { BourseSimulator } from '@/components/bourse/BourseSimulator';
import { BaremeBourse } from '@/components/bourse/BaremeBourse';
import { BreadcrumbStructuredData, FAQStructuredData, HowToStructuredData } from '@/components/seo/StructuredData';

export const metadata: Metadata = {
  title: 'Bourse CENOU : barème et simulateur',
  description:
    'Calculez vos points pour la bourse nationale du Mali (moyenne, scolarité, série, situation) et préparez votre demande MONCENOU : pièces et étapes.',
  alternates: { canonical: '/bourses' },
};

const MONCENOU_URL = 'https://play.google.com/store/apps/details?id=com.cenoumali.moncenouapp&hl=fr';

const PIECES = [
  'Une fiche de demande de bourse',
  'Un extrait d’acte de naissance ou le jugement supplétif en tenant lieu',
  'Un certificat de nationalité',
  'Le relevé des notes obtenues au baccalauréat',
  'Un certificat de décès du parent défunt, s’il y a lieu',
];

const ETAPES = [
  'Télécharger l’application « CENOU Mali » (MONCENOU) sur le Play Store.',
  'Créer un compte MONCENOU dans l’application.',
  'Payer en ligne les frais de contribution aux œuvres universitaires (via un compte SAMA Money).',
  'Charger les pièces demandées : extrait d’acte de naissance, certificat de nationalité, relevé de notes et photos.',
  'Récupérer le récépissé de dépôt de la demande, une fois la demande validée par le CENOU.',
  'Corriger dans l’application les pièces rejetées, si besoin.',
];

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#112240] p-4 sm:p-6 shadow-card">
      <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white mb-3">{title}</h2>
      {children}
    </section>
  );
}

const BOURSE_FAQS = [
  {
    question: 'Combien de points faut-il pour obtenir la bourse nationale CENOU au Mali ?',
    answer:
      "Selon le barème CENOU pour les nouveaux bacheliers maliens : moins de 6 points ne donne pas droit à la bourse à l'entrée, exactement 6 points donne droit à une demi-bourse, et plus de 6 points donne droit à une bourse entière. Des bonus s'appliquent pour les bachelières (+1 point) et les orphelins (+2 points).",
  },
  {
    question: 'Quelles sont les pièces à fournir pour demander la bourse sur MONCENOU ?',
    answer:
      "Les pièces demandées sont : la fiche de demande de bourse, un extrait d'acte de naissance (ou jugement supplétif), un certificat de nationalité, le relevé de notes du baccalauréat, et un certificat de décès du parent défunt le cas échéant. Le numéro matricule national est obligatoire sous peine de rejet.",
  },
  {
    question: 'Comment faire sa demande de bourse CENOU au Mali ?',
    answer:
      "Téléchargez l'application MONCENOU sur le Play Store, créez un compte, payez les frais de contribution aux œuvres universitaires via SAMA Money, chargez vos pièces justificatives puis récupérez votre récépissé une fois la demande validée par le CENOU.",
  },
];

export default function BoursesPage() {
  return (
    <div className="min-h-screen bg-slate-50/70 dark:bg-[#0a192f] pt-24 pb-16 sm:pt-32 sm:pb-24">
      <BreadcrumbStructuredData items={[{ name: 'Accueil', item: '/' }, { name: 'Bourses', item: '/bourses' }]} />
      <FAQStructuredData faqs={BOURSE_FAQS} />
      <HowToStructuredData
        name="Comment demander la bourse nationale CENOU au Mali sur MONCENOU"
        description="Étapes officielles pour déposer une demande de bourse universitaire au Mali via l'application MONCENOU."
        url="/bourses"
        steps={ETAPES.map((text, idx) => ({ name: `Étape ${idx + 1}`, text }))}
      />
      <div className="container-custom max-w-4xl space-y-6">
        <header>
          <p className="text-xs font-bold uppercase tracking-wider text-[#3B9DF8] mb-2">Bourse nationale · CENOU</p>
          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight">Ai-je droit à la bourse ?</h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
            La bourse est une aide financière pour les étudiants réguliers de nationalité malienne. Calculez vos points en 30 secondes,
            puis préparez votre demande.
          </p>
        </header>

        <BourseSimulator />

        <BaremeBourse />

        <Card title="Les pièces à fournir">
          <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
            {PIECES.map((p) => (
              <li key={p} className="flex items-start gap-2.5">
                <DocumentTextIcon className="h-5 w-5 flex-shrink-0 text-[#13508F] dark:text-[#3B9DF8]" />
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/50 p-3 text-sm text-amber-900 dark:text-amber-100">
            Toute demande qui ne comporte pas votre <strong>numéro matricule national</strong> est rejetée par le CENOU.
          </p>
        </Card>

        <Card title="Faire la demande sur MONCENOU">
          <ol className="space-y-2.5 text-sm text-slate-700 dark:text-slate-200">
            {ETAPES.map((e, i) => (
              <li key={e} className="flex items-start gap-3">
                <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#13508F] text-xs font-bold text-white">{i + 1}</span>
                {e}
              </li>
            ))}
          </ol>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
            Le CENOU vérifie ensuite les pièces déposées : vous êtes notifié dans l’application de leur validation ou de leur rejet (pièce illisible, erronée ou non conforme).
          </p>
          <a
            href={MONCENOU_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#13508F] px-5 text-sm font-bold text-white hover:bg-[#0e3a6a] dark:bg-[#3B9DF8]"
          >
            Ouvrir MONCENOU sur le Play Store
            <ArrowTopRightOnSquareIcon className="h-4 w-4" />
          </a>
        </Card>

        <aside className="flex items-start gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#112240] p-4 text-sm text-slate-600 dark:text-slate-300">
          <InformationCircleIcon className="h-5 w-5 flex-shrink-0 text-[#3B9DF8]" />
          <p>
            Barème repris de l’application Conseil d’Orientation. Le CENOU peut le faire évoluer : en cas de doute, la règle officielle du CENOU prévaut.
            Prochaine étape : <Link href="/inscription" className="font-semibold text-[#13508F] dark:text-[#3B9DF8] hover:underline">s’inscrire sur Campus Mali</Link>.
          </p>
        </aside>
      </div>
    </div>
  );
}

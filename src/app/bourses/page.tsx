import Link from 'next/link';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ArrowTopRightOnSquareIcon, DocumentTextIcon, InformationCircleIcon } from '@heroicons/react/24/outline';
import { BourseSimulator } from '@/components/bourse/BourseSimulator';
import { BOURSE_SERIES_BONUS, BONUS, MOYENNE_TRANCHES, SCOLARITE_OPTIONS } from '@/lib/bourse';
import { BreadcrumbStructuredData } from '@/components/seo/StructuredData';

export const metadata: Metadata = {
  title: 'Bourse nationale au Mali — Critères, simulateur et démarches CENOU',
  description:
    "Calculez vos points pour la bourse nationale (moyenne au Bac, scolarité, série, situation), découvrez le barème d'attribution, les pièces à fournir et les étapes de demande sur l'application MONCENOU.",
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

export default function BoursesPage() {
  return (
    <div className="min-h-screen bg-slate-50/70 dark:bg-[#0a192f] pt-24 pb-16 sm:pt-32 sm:pb-24">
      <BreadcrumbStructuredData items={[{ name: 'Accueil', item: '/' }, { name: 'Bourses', item: '/bourses' }]} />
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

        <Card title="Le barème d’attribution">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-700 dark:text-slate-200">
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-1.5">1. Moyenne au baccalauréat</h3>
              <ul className="space-y-1">
                {MOYENNE_TRANCHES.map((t) => (
                  <li key={t.value} className="flex justify-between gap-3"><span>{t.label}</span><span className="font-bold">{t.points} pt{t.points > 1 ? 's' : ''}</span></li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-1.5">2. Durée de la scolarité au secondaire</h3>
              <ul className="space-y-1">
                {SCOLARITE_OPTIONS.map((s) => (
                  <li key={s.value} className="flex justify-between gap-3"><span>{s.value} ans</span><span className="font-bold">{s.points} pt{s.points > 1 ? 's' : ''}</span></li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-1.5">3. Bonifications</h3>
              <ul className="space-y-1">
                <li className="flex justify-between gap-3"><span>Bachelière (genre féminin)</span><span className="font-bold">+{BONUS.fille} pt</span></li>
                <li className="flex justify-between gap-3"><span>Orphelin(e) de père ou de mère</span><span className="font-bold">+{BONUS.orphelin} pts</span></li>
                <li className="flex justify-between gap-3"><span>Série scientifique ou technique</span><span className="font-bold">+{BONUS.serieScientifique} pts</span></li>
              </ul>
              <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">Séries concernées : {BOURSE_SERIES_BONUS.join(', ')}.</p>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-1.5">4. Résultat</h3>
              <ul className="space-y-1">
                <li><span className="font-bold">Moins de 6 points</span> : pas de bourse à l’entrée</li>
                <li><span className="font-bold">6 points</span> : demi-bourse</li>
                <li><span className="font-bold">7 points et plus</span> : bourse entière</li>
              </ul>
            </div>
          </div>
          <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
            La bourse entière est aussi accordée aux bénéficiaires d’une demi-bourse qui passent en classe supérieure ; la demi-bourse, aux étudiants
            sans bourse qui passent en classe supérieure. <strong>Le redoublement entraîne la perte d’une demi-bourse.</strong> Les trousseaux sont versés
            à tous les étudiants réguliers maliens inscrits ; les allocations de vacances, aux boursiers et demi-boursiers.
          </p>
        </Card>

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

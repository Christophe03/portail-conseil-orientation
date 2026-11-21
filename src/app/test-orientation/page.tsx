import type { Metadata } from 'next';
import { OrientationQuiz } from '@/components/quiz/OrientationQuiz';
import { BreadcrumbStructuredData } from '@/components/seo/StructuredData';

export const metadata: Metadata = {
  title: 'Je ne sais pas quoi choisir — Test d’orientation gratuit (Mali)',
  description:
    'Cinq questions sur tes matières préférées, le métier qui t’attire et le temps d’études que tu envisages : découvre les domaines qui te correspondent et où les étudier au Mali.',
  alternates: { canonical: '/test-orientation' },
};

export default function TestOrientationPage() {
  return (
    <div className="min-h-screen bg-slate-50/70 dark:bg-[#0a192f] pt-24 pb-16 sm:pt-32 sm:pb-24">
      <BreadcrumbStructuredData items={[{ name: 'Accueil', item: '/' }, { name: 'Test d’orientation', item: '/test-orientation' }]} />
      <div className="container-custom max-w-3xl">
        <header className="mb-6">
          <p className="text-xs font-bold uppercase tracking-wider text-[#3B9DF8] mb-2">Test d’orientation · 2 minutes</p>
          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight">Tu ne sais pas quoi choisir ?</h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Réponds à cinq questions : on te propose les domaines qui te ressemblent et les universités où les étudier.
          </p>
        </header>
        <OrientationQuiz />
      </div>
    </div>
  );
}

import { Metadata } from 'next';
import { FeaturesSection } from '@/components/sections/FeaturesSection';
import { HeroFeatures } from '@/components/sections/HeroFeatures';
import { ComparisonTable } from '@/components/sections/ComparisonTable';
import { IntegrationSection } from '@/components/sections/IntegrationSection';
import { BreadcrumbStructuredData, StructuredData } from '@/components/seo/StructuredData';
import { DEFAULT_OG_IMAGE } from '@/lib/og-default';

export const metadata: Metadata = {
  title: 'Fonctionnalités du portail et de l\'app',
  description: 'Orientation par série du Bac, annuaire des universités du Mali, simulateur de bourse CENOU et conseiller IA : tout ce que propose Conseil d\'Orientation.',
  keywords: [
    'fonctionnalités conseil orientation Mali', 'assistant IA orientation scolaire', 'bourses études Mali',
    'conseils personnalisés orientation', 'recherche formations Mali', 'analyse marché travail Mali',
    'application mobile éducation', 'IA orientation scolaire Afrique', 'base données bourses Mali',
    'conseil carrière étudiant Mali', 'orientation professionnelle IA', 'fonctionnalités app éducation'
  ],
  openGraph: {
    title: 'Fonctionnalités - Conseil d\'Orientation Mali | IA & Bourses d\'Études',
    description: 'Découvrez les fonctionnalités de Conseil d\'Orientation Mali : assistant IA, conseils personnalisés, recherche de formations et aide à l\'orientation.',
    url: '/features',
    siteName: 'Conseil d\'Orientation Mali',
    images: [DEFAULT_OG_IMAGE],
    locale: 'fr_FR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fonctionnalités - Conseil d\'Orientation Mali | IA & Bourses d\'Études',
    description: 'Découvrez les fonctionnalités de Conseil d\'Orientation Mali : assistant IA, conseils personnalisés, recherche de formations et aide à l\'orientation.',
    images: [DEFAULT_OG_IMAGE],
  },
  alternates: {
    canonical: '/features',
  },
};

export default function FeaturesPage() {
  return (
    <main className="min-h-screen">
      <BreadcrumbStructuredData
        items={[
          { name: 'Accueil', item: '/' },
          { name: 'Fonctionnalités', item: '/features' },
        ]}
      />
      <StructuredData type="softwareApplication" />
      <HeroFeatures />
      <FeaturesSection />
      <ComparisonTable />
      <IntegrationSection />
    </main>
  );
}

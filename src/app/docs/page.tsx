import { Metadata } from 'next';
import { HeroDocs } from '@/components/sections/HeroDocs';
import { DocumentationNav } from '@/components/sections/DocumentationNav';
import { QuickStartGuide } from '@/components/sections/QuickStartGuide';
import { APIDocumentation } from '@/components/sections/APIDocumentation';
import { BreadcrumbStructuredData } from '@/components/seo/StructuredData';
import { DEFAULT_OG_IMAGE } from '@/lib/og-default';

export const metadata: Metadata = {
  title: 'Guides et documentation',
  description: 'Guides pas à pas : installer l\'application, comprendre les séries du Bac malien, simuler sa bourse CENOU et trouver son université au Mali.',
  keywords: [
    'documentation conseil orientation Mali',
    'guide orientation scolaire Mali',
    'tutoriel application mobile orientation',
    'guide bourses CENOU Mali',
    'aide inscription université Mali',
  ],
  alternates: {
    canonical: '/docs',
  },
  openGraph: {
    title: 'Documentation Officielle — Conseil d\'Orientation Mali',
    description: 'Guides d\'utilisation, tutoriels d\'installation et documentation de l\'application mobile Conseil d\'Orientation au Mali.',
    url: '/docs',
    type: 'website',
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Documentation — Conseil d\'Orientation Mali',
    description: 'Guides d\'utilisation et tutoriels pour s\'orienter dans l\'enseignement supérieur malien.',
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function DocumentationPage() {
  return (
    <main className="min-h-screen">
      <BreadcrumbStructuredData
        items={[
          { name: 'Accueil', item: '/' },
          { name: 'Documentation', item: '/docs' },
        ]}
      />
      <HeroDocs />
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <DocumentationNav />
          <div className="lg:col-span-3">
            <QuickStartGuide />
            <APIDocumentation />
          </div>
        </div>
      </div>
    </main>
  );
}

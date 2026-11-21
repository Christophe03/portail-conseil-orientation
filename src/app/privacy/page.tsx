import { Metadata } from 'next';
import { PrivacyPageContent } from './PrivacyPageContent';
import { BreadcrumbStructuredData } from '@/components/seo/StructuredData';
import { DEFAULT_OG_IMAGE } from '@/lib/og-default';

export const metadata: Metadata = {
  title: 'Politique de confidentialité',
  description: 'Comment Conseil d\'Orientation Mali protège vos données : cookies, mesure d\'audience, conseiller IA et vos droits sur vos informations personnelles.',
  keywords: [
    'confidentialité conseil orientation Mali',
    'protection des données personnelles Mali',
    'vie privée application orientation',
    'mentions légales conseil orientation',
  ],
  alternates: {
    canonical: '/privacy',
  },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: 'Politique de Confidentialité — Conseil d\'Orientation Mali',
    description: 'Engagements de transparence et de protection des données pour les utilisateurs de Conseil d\'Orientation Mali.',
    url: '/privacy',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Politique de Confidentialité — Conseil d\'Orientation Mali',
    description: 'Protection des données et respect de votre vie privée.',
  },
};

export default function PrivacyPage() {
  return (
    <>
      <BreadcrumbStructuredData
        items={[
          { name: 'Accueil', item: '/' },
          { name: 'Politique de Confidentialité', item: '/privacy' },
        ]}
      />
      <PrivacyPageContent />
    </>
  );
}
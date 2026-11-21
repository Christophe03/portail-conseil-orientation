import { Metadata } from 'next';
import { HeroSection } from '@/components/sections/HeroSection';
import { AppShowcase } from '@/components/sections/AppShowcase';
import { AppGallery } from '@/components/sections/AppGallery';
import { QuickAccessSection } from '@/components/sections/QuickAccessSection';
import { StructuredData } from '@/components/seo/StructuredData';

export const metadata: Metadata = {
  // Titre complet : le gabarit « | Conseil d'Orientation Mali » du layout est déjà inclus ici
  title: { absolute: "Où étudier après le Bac au Mali ? | Conseil d'Orientation Mali" },
  description:
    "Trouvez où étudier après le Bac au Mali : universités publiques et privées, conditions d'accès, frais, bourse CENOU et conseiller IA gratuit.",
  keywords: [
    'orientation après le bac Mali', 'universités Mali', 'université publique Mali', 'école privée Bamako',
    'bourse CENOU', 'Campus Mali inscription', 'série TSE débouchés', 'conseil orientation Mali',
  ],
  openGraph: {
    title: 'Où étudier après le Bac au Mali ?',
    description:
      "Universités publiques et privées, conditions d'accès, frais, bourse CENOU et conseiller IA : le portail gratuit d'orientation post-bac au Mali.",
    url: '/',
    siteName: "Conseil d'Orientation Mali",
    locale: 'fr_FR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Où étudier après le Bac au Mali ?',
    description: "Universités, conditions d'accès, frais, bourse CENOU et conseiller IA : le portail gratuit d'orientation post-bac au Mali.",
  },
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  return (
    <>
      <StructuredData type="mobileApplication" />
      <HeroSection />
      <QuickAccessSection />
      <AppShowcase />
      <AppGallery />
    </>
  );
}

import { Metadata } from 'next';
import { DownloadSection } from '@/components/sections/DownloadSection';
import { HeroDownload } from '@/components/sections/HeroDownload';
import { InstallationGuide } from '@/components/sections/InstallationGuide';
import { SystemRequirements } from '@/components/sections/SystemRequirements';

import { BreadcrumbStructuredData, FAQStructuredData, StructuredData } from '@/components/seo/StructuredData';
import { DEFAULT_OG_IMAGE } from '@/lib/og-default';

const DOWNLOAD_FAQS = [
  {
    question: "L'application Conseil d'Orientation Mali est-elle gratuite et fiable ?",
    answer:
      "Oui, l'application Android Conseil d'Orientation Mali est 100 % gratuite, éditée par Golden Innovation Tech au Mali et utilisée par plus de 50 000 élèves et étudiants. Elle regroupe les universités publiques, plus de 190 écoles privées agréées et le simulateur de bourse CENOU.",
  },
  {
    question: "L'application fonctionne-t-elle sans connexion internet ?",
    answer:
      "Oui, la consultation des séries du Bac, des universités publiques et privées et du barème de bourse est accessible hors ligne une fois l'application installée sur Android 6.0 ou supérieur.",
  },
];

export const metadata: Metadata = {
  title: 'Application Android gratuite (APK)',
  description: 'Téléchargez gratuitement l\'application Conseil d\'Orientation Mali sur Android : universités, séries du Bac et simulateur de bourse, même hors ligne.',
  keywords: [
    'télécharger conseil orientation Mali', 'app mobile orientation scolaire', 'application gratuite éducation Mali',
    'télécharger app Android APK', 'conseil orientation mobile Mali', 'application orientation scolaire gratuite',
    'télécharger app éducation Afrique', 'conseil orientation téléchargement',
    'télécharger application IA orientation', 'conseil orientation app store', 'play store conseil orientation Mali'
  ],
  openGraph: {
    title: 'Télécharger - Conseil d\'Orientation Mali | App Mobile Gratuite',
    description: 'Téléchargez gratuitement l\'application Conseil d\'Orientation Mali sur Android (APK).',
    url: '/download',
    siteName: 'Conseil d\'Orientation Mali',
    images: [DEFAULT_OG_IMAGE],
    locale: 'fr_FR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Télécharger - Conseil d\'Orientation Mali | App Mobile Gratuite',
    description: 'Téléchargez gratuitement l\'application Conseil d\'Orientation Mali sur Android (APK).',
    images: [DEFAULT_OG_IMAGE],
  },
  alternates: {
    canonical: '/download',
  },
};

export default function DownloadPage() {
  return (
    <div className="min-h-screen">
      <BreadcrumbStructuredData
        items={[
          { name: 'Accueil', item: '/' },
          { name: 'Télécharger l\'application', item: '/download' },
        ]}
      />
      <StructuredData type="mobileApplication" />
      <FAQStructuredData faqs={DOWNLOAD_FAQS} />
      <HeroDownload />
      <DownloadSection />
      <SystemRequirements />
      <InstallationGuide />
    </div>
  );
}

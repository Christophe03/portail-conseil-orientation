import { Metadata } from 'next';
import { HeroSupport } from '@/components/sections/HeroSupport';
import { FAQSection } from '@/components/sections/FAQSection';
import { ContactForm } from '@/components/sections/ContactForm';
import { SupportChannels } from '@/components/sections/SupportChannels';
import { Troubleshooting } from '@/components/sections/Troubleshooting';
import { BreadcrumbStructuredData } from '@/components/seo/StructuredData';
import { DEFAULT_OG_IMAGE } from '@/lib/og-default';

export const metadata: Metadata = {
  title: 'Aide, FAQ et contact',
  description: 'Questions fréquentes, aide à l\'installation et contact de l\'équipe Conseil d\'Orientation Mali par WhatsApp, e-mail ou téléphone. Réponse rapide.',
  keywords: [
    'support conseil orientation Mali',
    'contact conseil orientation',
    'aide orientation scolaire Mali',
    'FAQ universités Mali',
    'assistance bachelier Mali',
    'aide installation APK conseil orientation',
  ],
  alternates: {
    canonical: '/support',
  },
  openGraph: {
    title: 'Support & Assistance — Conseil d\'Orientation Mali',
    description: 'Foire aux questions, assistance technique et contact direct avec l\'équipe d\'orientation au Mali.',
    url: '/support',
    type: 'website',
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Centre d\'Aide & Support — Conseil d\'Orientation Mali',
    description: 'Une question sur votre orientation ou l\'application ? Notre équipe vous accompagne.',
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function SupportPage() {
  return (
    <main className="min-h-screen">
      <BreadcrumbStructuredData
        items={[
          { name: 'Accueil', item: '/' },
          { name: 'Support & FAQ', item: '/support' },
        ]}
      />
      <HeroSupport />
      <FAQSection />
      <Troubleshooting />
      <SupportChannels />
      <ContactForm />
    </main>
  );
}

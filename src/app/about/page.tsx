import { Metadata } from 'next';
import { HeroAbout } from '@/components/sections/HeroAbout';
import { MissionSection } from '@/components/sections/MissionSection';
import { StorySection } from '@/components/sections/StorySection';
import { ValuesSection } from '@/components/sections/ValuesSection';
import { AppShowcase } from '@/components/sections/AppShowcase';
import { BreadcrumbStructuredData } from '@/components/seo/StructuredData';
import { DEFAULT_OG_IMAGE } from '@/lib/og-default';

export const metadata: Metadata = {
  title: 'À propos : notre mission',
  description:
    'Conseil d\'Orientation Mali aide chaque élève et étudiant malien à choisir sa formation : universités, séries du Bac, bourses et métiers, gratuitement.',
  keywords: [
    "à propos conseil orientation Mali",
    "histoire application Mali",
    "mission orientation scolaire Mali",
    "universités publiques et privées Mali",
    "séries du BAC Mali",
    "orientation post-BAC Mali",
    "version 2023",
    "version 2025 site web",
  ],
  openGraph: {
    title: "À Propos - Conseil d'Orientation Mali | Notre Histoire & Mission",
    description:
      "Conseil d'Orientation Mali : v1 mobile (2023) puis v2 avec site web (2025). Orientation vers universités publiques/privées, séries du BAC et post-BAC.",
    url: '/about',
    siteName: "Conseil d'Orientation Mali",
    images: [DEFAULT_OG_IMAGE],
    locale: 'fr_FR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "À Propos - Conseil d'Orientation Mali | Notre Histoire & Mission",
    description:
      "v1 (2023) mobile, v2 (2025) avec site web. Orientation : universités, séries du BAC, post-BAC.",
    images: [DEFAULT_OG_IMAGE],
  },
  alternates: {
    canonical: '/about',
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <BreadcrumbStructuredData
        items={[
          { name: 'Accueil', item: '/' },
          { name: 'À Propos', item: '/about' },
        ]}
      />
      <HeroAbout />
      <MissionSection />
      <StorySection />
      <AppShowcase variant="compact" />
      <ValuesSection />
    </main>
  );
}

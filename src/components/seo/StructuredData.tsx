import React from 'react';
import { APP_DOWNLOAD_URL } from '@/lib/app-links';
import { APP_FACTS } from '@/lib/app-facts';
import { CONTACT_EMAIL, WHATSAPP_CHANNEL_URL } from '@/lib/contact';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.conseil-orientation-mali.com';

interface StructuredDataProps {
  type?: 'website' | 'organization' | 'mobileApplication' | 'softwareApplication';
  data?: any;
}

export function StructuredData({ type = 'website', data }: StructuredDataProps) {
  const baseUrl = SITE_URL;

  // Identité de l'organisation pour Google (panneau de connaissances, logo dans les résultats).
  // Coordonnées identiques à celles du pied de page et de /support : Google recoupe ces informations.
  const defaultData = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    '@id': `${baseUrl}/#organization`,
    name: 'Conseil d\'Orientation Mali',
    alternateName: ['Conseil d\'Orientation', 'COS Mali'],
    description: 'Portail gratuit d\'orientation post-bac au Mali : universités publiques et écoles privées agréées, séries du Bac, bourse CENOU, inscription Campus Mali et conseiller IA.',
    url: baseUrl,
    logo: {
      '@type': 'ImageObject',
      url: `${baseUrl}/app_icon.png`,
      width: 512,
      height: 512,
    },
    image: `${baseUrl}/opengraph-image`,
    email: CONTACT_EMAIL,
    telephone: '+223 92 72 25 64',
    foundingDate: '2023',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Kati Koko',
      addressRegion: 'Koulikoro',
      addressCountry: 'ML',
    },
    knowsAbout: [
      'Orientation scolaire et universitaire',
      'Universités du Mali',
      'Baccalauréat malien',
      'Bourse nationale CENOU',
      'Campus Mali',
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+223 92 72 25 64',
        contactType: 'customer support',
        availableLanguage: ['French', 'Bambara'],
      },
      {
        '@type': 'ContactPoint',
        email: CONTACT_EMAIL,
        contactType: 'customer support',
        availableLanguage: ['French'],
      },
    ],
    // Profils officiels liés dans le pied de page
    sameAs: [
      'https://facebook.com/conseilorientation',
      'https://www.linkedin.com/company/conseil-d-orientation-mali/',
      WHATSAPP_CHANNEL_URL,
    ],
    areaServed: {
      '@type': 'Country',
      name: 'Mali',
    },
  };

  const websiteData = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    // `name` = nom affiché par Google au-dessus des résultats (« site name »)
    name: 'Conseil d\'Orientation Mali',
    alternateName: ['Conseil d\'Orientation', 'conseil-orientation-mali.com'],
    url: baseUrl,
    description: 'Où étudier après le Bac au Mali : universités publiques et privées, conditions d\'accès, frais, bourse CENOU et conseiller IA gratuit.',
    inLanguage: 'fr-ML',
    publisher: { '@id': `${baseUrl}/#organization` },
    // Pas de SearchAction : l'ancienne pointait vers /universites?q=…, que la page ne gère pas,
    // et Google n'affiche plus de champ de recherche dans les résultats.
  };

  const mobileAppData = {
    '@context': 'https://schema.org',
    '@type': 'MobileApplication',
    name: 'Conseil d\'Orientation Mali',
    operatingSystem: 'Android 6.0 et supérieur',
    applicationCategory: 'EducationalApplication',
    url: `${baseUrl}/download`,
    downloadUrl: APP_DOWNLOAD_URL,
    installUrl: APP_DOWNLOAD_URL,
    description: 'Application mobile d\'orientation scolaire au Mali avec simulateur d\'éligibilité aux bourses nationales CENOU, répertoires des universités et conseiller intelligent.',
    screenshot: `${baseUrl}/images/app/app-mockup-1.webp`,
    softwareVersion: APP_FACTS.version.replace(/^v/, ''),
    datePublished: '2023-09-01',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'XOF',
      availability: 'https://schema.org/InStock',
    },
    author: {
      '@type': 'Organization',
      name: 'Conseil d\'Orientation Mali',
    },
  };

  const softwareAppData = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Conseil d\'Orientation Mali',
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Android',
    url: baseUrl,
    description: 'Solution d\'orientation post-baccalauréat au Mali intégrant un moteur d\'orientation par série du BAC et un annuaire national d\'établissements d\'enseignement supérieur.',
    screenshot: `${baseUrl}/images/app/app-mockup-1.webp`,
    softwareVersion: APP_FACTS.version.replace(/^v/, ''),
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'XOF',
      availability: 'https://schema.org/InStock',
    },
    featureList: [
      'Orientation selon les séries du Baccalauréat malien (TSE, TSExp, TSS, TAL, etc.)',
      'Simulateur d\'éligibilité à la bourse nationale (CENOU)',
      'Annuaire officiel des universités publiques et privées agréées',
      'Fiches détaillées des formations et débouchés professionnels',
      'Conseiller IA virtuel disponible 24/7',
    ],
  };

  let structuredData;
  switch (type) {
    case 'organization':
      structuredData = defaultData;
      break;
    case 'website':
      structuredData = websiteData;
      break;
    case 'mobileApplication':
      structuredData = mobileAppData;
      break;
    case 'softwareApplication':
      structuredData = softwareAppData;
      break;
    default:
      structuredData = data || defaultData;
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData),
      }}
    />
  );
}

/**
 * Fil d'Ariane Schema.org (BreadcrumbList) pour enrichir la navigation dans les SERP Google.
 */
export function BreadcrumbStructuredData({
  items,
}: {
  items: Array<{ name: string; item: string }>;
}) {
  const breadcrumbData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: it.name,
      item: it.item.startsWith('http') ? it.item : `${SITE_URL}${it.item}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(breadcrumbData),
      }}
    />
  );
}

/**
 * Schema.org pour Établissement d'Enseignement Supérieur (CollegeOrUniversity / EducationalOrganization)
 */
export function UniversityStructuredData({
  name,
  acronym,
  location,
  address,
  phone,
  email,
  website,
  isPublic = false,
  description,
  url,
}: {
  name: string;
  acronym?: string;
  location?: string;
  address?: string;
  phone?: string;
  email?: string;
  website?: string;
  isPublic?: boolean;
  description?: string;
  url: string;
}) {
  const fullUrl = url.startsWith('http') ? url : `${SITE_URL}${url}`;
  const univData: Record<string, any> = {
    '@context': 'https://schema.org',
    '@type': 'CollegeOrUniversity',
    name,
    alternateName: acronym ? [acronym] : undefined,
    url: fullUrl,
    description:
      description ||
      `${name}${acronym ? ` (${acronym})` : ''}, établissement d'enseignement supérieur ${isPublic ? 'public' : 'privé'} au Mali.`,
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'ML',
      addressLocality: location || 'Bamako',
      streetAddress: address || undefined,
    },
  };

  if (phone) univData.telephone = phone;
  if (email) univData.email = email;
  if (website && website.startsWith('http')) univData.sameAs = [website];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(univData),
      }}
    />
  );
}

/**
 * Schema.org pour FAQ (FAQPage)
 */
export function FAQStructuredData({
  faqs,
}: {
  faqs: Array<{ question: string; answer: string }>;
}) {
  const faqData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(faqData),
      }}
    />
  );
}

/**
 * Schema.org pour Programme / Série du Baccalauréat (EducationalOccupationalProgram)
 */
export function ProgramStructuredData({
  name,
  description,
  url,
  programType = 'Série du Baccalauréat',
}: {
  name: string;
  description: string;
  url: string;
  programType?: string;
}) {
  const programData = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOccupationalProgram',
    name,
    description,
    url: url.startsWith('http') ? url : `${SITE_URL}${url}`,
    programType,
    educationalCredentialAwarded: 'Diplôme du Baccalauréat Malien',
    timeToComplete: 'P3Y',
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(programData),
      }}
    />
  );
}

/**
 * Schema.org HowTo pour les guides étape par étape (Campus Mali, MONCENOU)
 * Très utilisé par les moteurs génératifs (AI Overviews, Perplexity, ChatGPT).
 */
export function HowToStructuredData({
  name,
  description,
  steps,
  url,
}: {
  name: string;
  description: string;
  steps: Array<{ name: string; text: string }>;
  url: string;
}) {
  const howToData = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    description,
    url: url.startsWith('http') ? url : `${SITE_URL}${url}`,
    step: steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.name,
      text: step.text,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(howToData),
      }}
    />
  );
}

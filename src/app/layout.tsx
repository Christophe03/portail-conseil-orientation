import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Inter, Poppins } from 'next/font/google';
import '@/styles/globals.css';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ChatWidget } from '@/components/chat/ChatWidget';
import { Analytics } from '@/components/analytics/Analytics';
import { Analytics as VercelAnalytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { CookieBanner } from '@/components/ui/CookieBanner';
import { CookiePreferences } from '@/components/ui/CookiePreferences';
import { StructuredData } from '@/components/seo/StructuredData';
// import { PerformanceOptimizer, CriticalResourcePreloader, CoreWebVitalsOptimizer } from '@/components/seo/PerformanceOptimizer';
// import { PerformanceMonitor, ImagePerformanceMonitor, PerformanceMetricsDisplay } from '@/components/seo/PerformanceMonitor';
// import { AuthProvider } from '@/components/firebase/AuthProvider';
// import { FirebaseAnalytics } from '@/components/firebase/FirebaseAnalytics';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: "Où étudier après le Bac au Mali ? | Conseil d'Orientation Mali",
    template: "%s | Conseil d'Orientation Mali"
  },
  description:
    "Trouvez où étudier après le Bac au Mali : universités publiques et privées, conditions d'accès, frais, bourse CENOU et conseiller IA gratuit.",
  applicationName: "Conseil d'Orientation Mali",
  keywords: [
    'orientation après le bac Mali', 'universités Mali', 'université publique Mali', 'école privée Bamako',
    'bourse CENOU', 'Campus Mali', 'orientation scolaire Mali', 'conseil orientation Mali',
  ],
  authors: [{ name: 'Conseil d\'Orientation Mali Team' }],
  creator: 'Conseil d\'Orientation Mali',
  publisher: 'Conseil d\'Orientation Mali',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.conseil-orientation-mali.com'),
  // Pas de canonical ici : chaque page déclare le sien (un canonical « / » hérité ferait passer
  // toutes les pages pour des copies de l'accueil).
  // L'image de partage (1200×630) est générée par app/opengraph-image.tsx.
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: '/',
    title: 'Où étudier après le Bac au Mali ?',
    description:
      "Universités publiques et privées, conditions d'accès, frais, bourse CENOU et conseiller IA : le portail gratuit d'orientation post-bac au Mali.",
    siteName: "Conseil d'Orientation Mali",
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Où étudier après le Bac au Mali ?',
    description: "Universités, conditions d'accès, frais, bourse CENOU et conseiller IA : le portail gratuit d'orientation post-bac au Mali.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/app_icon.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/app_icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        {/* Icônes et manifeste : déclarés dans `metadata` (les anciens liens vers apple-touch-icon.png,
            favicon-16/32 et browserconfig.xml pointaient vers des fichiers inexistants). */}
        <link rel="llms-txt" href="/llms.txt" />
        <meta name="theme-color" content="#13508F" />
        
        {/* SEO Meta Tags */}
        <meta name="geo.region" content="ML" />
        <meta name="geo.placename" content="Mali" />
        <meta name="geo.position" content="17.570692;-3.996166" />
        <meta name="ICBM" content="17.570692, -3.996166" />
        <meta name="language" content="fr" />
        <meta name="revisit-after" content="7 days" />
        <meta name="rating" content="general" />
        <meta name="distribution" content="global" />
        <meta name="target" content="all" />
        <meta name="HandheldFriendly" content="True" />
        <meta name="MobileOptimized" content="320" />
        
        {/* Structured Data */}
        <StructuredData type="organization" />
        <StructuredData type="website" />
        
        {/* Performance Optimizations */}
        {/* <CriticalResourcePreloader /> */}
      </head>
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <ChatWidget />
          <Analytics />
          <VercelAnalytics />
          <SpeedInsights />
          <CookieBanner />
          <CookiePreferences />
        </ThemeProvider>
      </body>
    </html>
  );
}

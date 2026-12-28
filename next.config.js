/** @type {import('next').Config} */
const nextConfig = {
  // Configuration de base
  reactStrictMode: true,
  swcMinify: true,
  
  // Configuration des images
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'conseil-orientation-mali.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.conseil-orientation-mali.com',
      },
    ],
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },

  // Configuration des headers de sécurité et SEO
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains; preload',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
      {
        source: '/sitemap.xml',
        headers: [
          {
            key: 'Content-Type',
            value: 'application/xml',
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, s-maxage=86400',
          },
        ],
      },
      {
        source: '/robots.txt',
        headers: [
          {
            key: 'Content-Type',
            value: 'text/plain',
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, s-maxage=86400',
          },
        ],
      },
      {
        source: '/app_icon.png',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/logo_full.png',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },

  // Configuration des redirections
  async redirects() {
    return [
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
      {
        source: '/app',
        destination: '/download',
        permanent: true,
      },
      {
        source: '/contact',
        destination: '/support',
        permanent: true,
      },
      // Typo fixed in the data ("Plolytechnique" → "Polytechnique"): keep old URLs alive.
      {
        source: '/universites/publiques/:serie/institut-plolytechnique-rural-de-formation-et-de-recherche-appliqu',
        destination: '/universites/publiques/:serie/institut-polytechnique-rural-de-formation-et-de-recherche-appliquee',
        permanent: true,
      },
    ];
  },

  // Configuration de la compression
  compress: true,

  // Pas de splitChunks personnalisé : l'ancien regroupait toutes les librairies dans un seul
  // « vendors » (572 Ko) chargé par chaque page, ce qui bloquait le rendu 1 à 2 s sur mobile.
  // Le découpage par défaut de Next ne charge que le code utilisé par la page.
  webpack: (config, { isServer }) => {
    // Exclure les fonctions Firebase du build
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
      };
    }

    return config;
  },

  // Configuration des variables d'environnement
  env: {
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.conseil-orientation-mali.com',
  },

  // Configuration de la génération statique
  output: 'standalone',
  
  // Configuration des expérimentations
  experimental: {
    optimizePackageImports: ['@heroicons/react', 'framer-motion'],
  },

  // Configuration des types
  typescript: {
    ignoreBuildErrors: false,
  },


  // Configuration ESLint
  eslint: {
    ignoreDuringBuilds: true,
  },
};

module.exports = nextConfig;

'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { OrientationForm } from '@/components/orientation/OrientationForm';
import { APP_DOWNLOAD_URL } from '@/lib/app-links';
import { WHATSAPP_CHANNEL_URL } from '@/lib/contact';
import { 
  DevicePhoneMobileIcon,
  AcademicCapIcon,
} from '@heroicons/react/24/outline';

const stats = [
  { value: '190+', label: 'Établissements au Mali' },
  { value: '100%', label: 'Séries du Bac couvertes' },
  { value: '24/7', label: 'Conseiller IA disponible' },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24 bg-gradient-to-b from-slate-50 via-white to-blue-50/20 dark:from-[#060f1d] dark:via-[#0a192f] dark:to-[#060f1d]">
      {/* Subtle background grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#13508f0a_1px,transparent_1px),linear-gradient(to_bottom,#13508f0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] dark:bg-[linear-gradient(to_right,#3b9df810_1px,transparent_1px),linear-gradient(to_bottom,#3b9df810_1px,transparent_1px)]" />

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Heading, Value Proposition & CTAs */}
          <div className="lg:col-span-7 text-left">
            {/* National Orientation Badge in Logo Colors */}
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center space-x-2 rounded-full px-3.5 py-1.5 bg-[#13508f]/10 dark:bg-[#112240] border border-[#13508f]/20 dark:border-[#3b9df8]/30 mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#3b9df8] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#3b9df8]"></span>
              </span>
              <span className="text-xs font-semibold text-[#13508f] dark:text-[#7cc5fb]">
                Portail Officiel & IA • Orientation Post-Bac Mali
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#13508f] dark:text-white tracking-tight leading-[1.15] mb-6 text-balance"
            >
              Où étudier après le Bac ? <span className="text-[#3b9df8]">Trouvez votre formation au Mali</span>
            </motion.h1>

            {/* Subtitle / Description */}
            <motion.p
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-8 max-w-2xl"
            >
              Choisissez votre série et le domaine qui vous attire : universités publiques et écoles privées,
              conditions d'accès, frais d'inscription et licences, en un clic.
            </motion.p>

            {/* « Je trouve ma formation » : la réponse d'abord, l'application ensuite */}
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-4 max-w-2xl"
            >
              <OrientationForm variant="hero" />
            </motion.div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-10 text-sm font-semibold">
              <Link href="/universites" className="inline-flex items-center gap-1.5 text-[#13508f] dark:text-[#7cc5fb] hover:underline">
                <AcademicCapIcon className="h-4 w-4 text-[#3b9df8]" />
                Parcourir toutes les universités
              </Link>
              <a
                href={APP_DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300 hover:text-[#13508f] dark:hover:text-white hover:underline"
              >
                <DevicePhoneMobileIcon className="h-4 w-4" />
                Application Android gratuite
              </a>
              <a
                href={WHATSAPP_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 hover:underline"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 flex-shrink-0">
                  <path
                    fill="currentColor"
                    d="M12 2a10 10 0 0 0-8.66 15L2 22l5.13-1.34A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.13l-.29-.17-3.05.8.82-2.98-.18-.3A8 8 0 1 1 20 12a8 8 0 0 1-8 8Zm4.35-5.04c-.24-.12-1.43-.7-1.65-.79-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.96-.14.17-.28.19-.52.07-.24-.12-1.01-.37-1.92-1.18-.71-.63-1.19-1.41-1.33-1.65-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.19-.46-.38-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.7 2.6 4.12 3.65.58.25 1.03.4 1.38.51.58.18 1.1.16 1.52.1.46-.07 1.43-.58 1.63-1.15.2-.57.2-1.06.14-1.15-.06-.09-.22-.14-.46-.26Z"
                  />
                </svg>
                Rejoindre la chaîne WhatsApp
              </a>
            </div>

            {/* Stats Row */}
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200/80 dark:border-slate-800/80 max-w-xl"
            >
              {stats.map((stat, i) => (
                <div key={i} className="text-left">
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#13508f] dark:text-[#3b9df8]">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: 3D Smartphone App Mockup (1.png) */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 hidden sm:flex justify-center"
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[400px]">
              {/* Soft decorative glow behind phone using logo dual-blue */}
              <div
                className="absolute inset-4 bg-gradient-to-tr from-[#13508f]/25 via-[#3b9df8]/20 to-transparent rounded-full blur-2xl opacity-70 dark:opacity-80"
                aria-hidden="true"
              />

              {/* 3D Phone Mockup with subtle floating animation */}
              <div className="relative aspect-[16/15] w-full flex items-center justify-center motion-safe:animate-[float_6s_ease-in-out_infinite]">
                <Image
                  src="/images/app/app-mockup-1.webp"
                  alt="Aperçu 3D de l'application mobile Conseil d'Orientation Mali - Écran des domaines d'études"
                  width={800}
                  height={750}
                  priority
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 360px, 300px"
                  className="w-full h-auto object-contain drop-shadow-[0_25px_45px_rgba(15,41,66,0.30)]"
                />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

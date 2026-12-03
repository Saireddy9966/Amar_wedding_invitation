import React from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Download, Heart, Sparkles } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import {
  BananaLeafSide,
  CornerFiligree,
  GaneshaEmblem,
  JasmineRoseToran,
  MandalaBackdrop,
  OrnamentalDivider,
  ShivaParvatiMotif,
} from './artwork/TraditionalArt';
import { CountdownTimer } from './common/CountdownTimer';

interface HeroSectionProps {
  onDownloadPdf: () => void;
  isGeneratingPdf: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onDownloadPdf, isGeneratingPdf }) => {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 600], [0, shouldReduceMotion ? 0 : 75]);

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-royal-gradient bg-silk-texture pb-16 pt-20 sm:pb-24 sm:pt-24"
    >
      {/* Top Jasmine & Rose Toran Canopy */}
      <div className="pointer-events-none absolute inset-x-0 top-12 z-10 opacity-90 sm:top-14">
        <JasmineRoseToran className="mx-auto h-12 w-full max-w-6xl sm:h-16" />
      </div>

      {/* Banana Leaves Flanking Left & Right */}
      <div className="pointer-events-none absolute left-0 top-24 z-10 hidden sm:block md:top-28">
        <BananaLeafSide side="left" className="h-72 w-16 opacity-85 lg:h-96 lg:w-24" />
      </div>
      <div className="pointer-events-none absolute right-0 top-24 z-10 hidden sm:block md:top-28">
        <BananaLeafSide side="right" className="h-72 w-16 opacity-85 lg:h-96 lg:w-24" />
      </div>

      {/* Parallax Mandala Aura */}
      <motion.div
        style={{ y: parallaxY }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        aria-hidden="true"
      >
        <MandalaBackdrop className="h-[460px] w-[460px] opacity-15 sm:h-[680px] sm:w-[680px] lg:h-[820px] lg:w-[820px]" />
      </motion.div>

      <div className="relative z-20 mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
        {/* Sacred Top Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center"
        >
          <GaneshaEmblem className="h-14 w-14 sm:h-16 sm:w-16" />
          <p className="mt-1 font-telugu text-xs font-semibold tracking-wider text-gold-pale sm:text-sm">
            {WEDDING_DATA.teluguBlessing}
          </p>
          <p className="mt-2 font-serif text-xs uppercase tracking-[0.26em] text-gold-bright sm:text-sm">
            {WEDDING_DATA.projectTitle}
          </p>
          <ShivaParvatiMotif className="mt-2 h-16 w-32 opacity-90 sm:h-20 sm:w-40" />
          <p className="mt-1 font-serif text-sm italic text-ivory/90 sm:text-base">
            {WEDDING_DATA.blessingsLine}
          </p>
        </motion.div>

        {/* Editorial Bride & Groom Portraits (Left & Right on Mobile and Desktop) */}
        <div className="relative mt-6 grid grid-cols-2 items-center gap-2.5 sm:mt-8 sm:gap-5 md:mt-10 md:grid-cols-[1fr_auto_1fr] md:gap-6 lg:gap-10">
          {/* Groom Frame (Left) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[190px] sm:max-w-[260px] md:ml-auto md:mr-0 md:max-w-[300px] lg:max-w-[330px]"
          >
            <div className="royal-card-frame group relative overflow-hidden rounded-t-[90px] rounded-b-xl bg-maroon-deep/70 p-1.5 sm:rounded-t-[130px] sm:rounded-b-2xl sm:p-2.5 md:p-3">
              <CornerFiligree className="pointer-events-none absolute bottom-1 left-1 z-20 hidden h-8 w-8 sm:block sm:h-9 sm:w-9" flipY />
              <CornerFiligree className="pointer-events-none absolute bottom-1 right-1 z-20 hidden h-8 w-8 sm:block sm:h-9 sm:w-9" flipX flipY />
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[82px] rounded-b-lg border border-gold/50 sm:rounded-t-[118px] sm:rounded-b-xl">
                <picture>
                  <source srcSet={WEDDING_DATA.groom.photoWebp} type="image/webp" />
                  <img
                    src={WEDDING_DATA.groom.photoJpg}
                    alt={WEDDING_DATA.groom.alt}
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </picture>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-maroon-deep/55 via-transparent to-transparent" />
              </div>
              <div className="pb-1 pt-2 text-center sm:pt-3">
                <p className="font-serif text-[10px] uppercase tracking-[0.16em] text-gold-pale/85 sm:text-xs sm:tracking-[0.2em]">
                  The Groom
                </p>
                <p className="font-display mt-0.5 text-xs font-bold tracking-wide text-gold-bright sm:text-base md:text-lg">
                  {WEDDING_DATA.groom.name}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Animated Golden Heart Connector */}
          <div className="pointer-events-none absolute inset-x-0 top-[42%] z-30 flex -translate-y-1/2 justify-center md:pointer-events-auto md:static md:translate-y-0">
            <motion.div
              initial={shouldReduceMotion ? false : { scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col items-center justify-center md:py-1"
            >
              <div className="relative flex h-11 w-11 items-center justify-center sm:h-16 sm:w-16 md:h-20 md:w-20">
                <div
                  className="animate-pulse-glow absolute inset-0 rounded-full bg-gold/30 blur-md"
                  aria-hidden="true"
                />
                <motion.div
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : { scale: [1, 1.12, 1], filter: ['brightness(1)', 'brightness(1.2)', 'brightness(1)'] }
                  }
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative flex h-10 w-10 items-center justify-center rounded-full border border-gold-bright/80 bg-gradient-to-br from-maroon-light via-maroon to-maroon-deep shadow-gold sm:h-14 sm:w-14 md:h-16 md:w-16"
                >
                  <Heart className="h-5 w-5 fill-gold-bright text-gold-pale sm:h-7 sm:w-7 md:h-8 md:w-8" />
                </motion.div>
              </div>
              <span className="mt-2 hidden font-serif text-xs italic tracking-widest text-gold-pale/85 md:inline">
                Weds
              </span>
            </motion.div>
          </div>

          {/* Bride Frame (Right) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[190px] sm:max-w-[260px] md:ml-0 md:mr-auto md:max-w-[300px] lg:max-w-[330px]"
          >
            <div className="royal-card-frame group relative overflow-hidden rounded-t-[90px] rounded-b-xl bg-maroon-deep/70 p-1.5 sm:rounded-t-[130px] sm:rounded-b-2xl sm:p-2.5 md:p-3">
              <CornerFiligree className="pointer-events-none absolute bottom-1 left-1 z-20 hidden h-8 w-8 sm:block sm:h-9 sm:w-9" flipY />
              <CornerFiligree className="pointer-events-none absolute bottom-1 right-1 z-20 hidden h-8 w-8 sm:block sm:h-9 sm:w-9" flipX flipY />
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[82px] rounded-b-lg border border-gold/50 sm:rounded-t-[118px] sm:rounded-b-xl">
                <picture>
                  <source srcSet={WEDDING_DATA.bride.photoWebp} type="image/webp" />
                  <img
                    src={WEDDING_DATA.bride.photoJpg}
                    alt={WEDDING_DATA.bride.alt}
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </picture>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-maroon-deep/55 via-transparent to-transparent" />
              </div>
              <div className="pb-1 pt-2 text-center sm:pt-3">
                <p className="font-serif text-[10px] uppercase tracking-[0.16em] text-gold-pale/85 sm:text-xs sm:tracking-[0.2em]">
                  The Bride
                </p>
                <p className="font-display mt-0.5 text-xs font-bold tracking-wide text-gold-bright sm:text-base md:text-lg">
                  {WEDDING_DATA.bride.name}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Couple Title Banner */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.35 }}
          className="mt-8 text-center sm:mt-10"
        >
          <h1 className="font-display animate-gold-foil font-gold-foil text-2xl font-bold tracking-wide sm:text-4xl md:text-5xl">
            {WEDDING_DATA.groom.name}{' '}
            <span className="mx-1 inline-block text-rose-400" aria-label="loves">
              ❤️
            </span>{' '}
            {WEDDING_DATA.bride.name}
          </h1>

          <p className="mt-2 font-playfair text-base italic tracking-wide text-gold-pale sm:text-xl">
            &ldquo;{WEDDING_DATA.couple.subtitle}&rdquo;
          </p>

          <div className="my-4 flex justify-center">
            <OrnamentalDivider className="h-7 w-56 sm:w-72" variant="gold" />
          </div>

          <p className="font-display inline-block rounded-full border border-gold/45 bg-maroon-deep/75 px-5 py-2 text-xs font-semibold tracking-[0.24em] text-gold-bright sm:px-7 sm:text-sm">
            {WEDDING_DATA.couple.dateBanner}
          </p>

          {/* Wedding Muhurtham Countdown */}
          <div className="mt-7 sm:mt-8">
            <CountdownTimer
              targetIsoIST={WEDDING_DATA.ceremony.muhurtham.isoIST}
              celebrationMessage="Shubha Muhurtham Has Arrived — Blessings to Dr. Amareshwar & Chandana!"
              variant="maroon"
              label="Counting Down to Shubha Muhurtham • 07:43 PM IST"
            />
          </div>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4">
            <a
              href="#invitation"
              className="inline-flex w-full max-w-xs items-center justify-center gap-2 rounded-full border border-gold-bright bg-gradient-to-r from-gold-deep via-gold to-gold-deep px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-maroon-dark shadow-gold transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-gold-bright sm:w-auto"
            >
              <Sparkles className="h-4 w-4" />
              <span>View Wedding Card</span>
            </a>

            <button
              type="button"
              onClick={onDownloadPdf}
              disabled={isGeneratingPdf}
              className="inline-flex w-full max-w-xs items-center justify-center gap-2 rounded-full border border-gold/60 bg-maroon-deep/75 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold-pale backdrop-blur-sm transition hover:border-gold-bright hover:bg-maroon focus:outline-none focus:ring-2 focus:ring-gold disabled:opacity-65 sm:w-auto"
            >
              <Download className="h-4 w-4 text-gold-bright" />
              <span>{isGeneratingPdf ? 'PREPARING PDF...' : 'DOWNLOAD INVITATION PDF'}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Sparkles, SkipForward } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import {
  CornerFiligree,
  GaneshaEmblem,
  MandalaBackdrop,
  OrnamentalDivider,
} from './artwork/TraditionalArt';

interface OpeningExperienceProps {
  onStart?: () => void;
  onComplete: () => void;
}

export const OpeningExperience: React.FC<OpeningExperienceProps> = ({ onStart, onComplete }) => {
  const [isOpening, setIsOpening] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    onStart?.();
    window.setTimeout(() => {
      onComplete();
    }, shouldReduceMotion ? 250 : 1750);
  };

  const handleSkip = () => {
    onStart?.();
    onComplete();
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.65, ease: 'easeInOut' } }}
      className="fixed inset-0 z-50 flex min-h-screen flex-col items-center justify-center overflow-y-auto bg-maroon-deep px-4 py-6 sm:px-6"
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Opening"
    >
      {/* Subtle Mandala Glow */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <MandalaBackdrop className="h-[520px] w-[520px] opacity-15 sm:h-[700px] sm:w-[700px]" />
      </div>

      {/* Skip Animation Option */}
      <button
        type="button"
        onClick={handleSkip}
        className="fixed right-4 top-4 z-50 inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-maroon/80 px-3.5 py-2 text-xs font-medium tracking-wider text-gold-pale backdrop-blur-md transition hover:border-gold hover:bg-maroon focus:outline-none focus:ring-2 focus:ring-gold sm:right-6 sm:top-6"
      >
        <span>Skip Animation</span>
        <SkipForward className="h-3.5 w-3.5" />
      </button>

      {/* Main Envelope Container */}
      <div className="relative z-10 w-full max-w-md sm:max-w-lg">
        {/* Golden Burst Petals when opening */}
        <AnimatePresence>
          {isOpening && !shouldReduceMotion && (
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1.25 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className="pointer-events-none absolute -inset-12 z-20 flex items-center justify-center"
              aria-hidden="true"
            >
              <div className="h-72 w-72 rounded-full bg-gold/25 blur-3xl" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Rising Couple Sneak-Peek Card inside Envelope */}
        <AnimatePresence>
          {isOpening && (
            <motion.div
              initial={{ y: 20, opacity: 0, scale: 0.92 }}
              animate={{ y: -28, opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mb-[-48px] w-[86%] overflow-hidden rounded-t-2xl border-2 border-gold bg-maroon p-2 shadow-gold-lg"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl">
                <picture>
                  <source srcSet="/images/couple-portrait.webp" type="image/webp" />
                  <img
                    src="/images/couple-portrait.jpg"
                    alt="Dr. Amareshwar and Chandana"
                    className="h-full w-full object-cover object-top"
                  />
                </picture>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-maroon-deep/90 via-maroon-deep/40 to-transparent p-3 text-center">
                  <p className="font-display text-xs tracking-[0.2em] text-gold-bright">
                    WELCOME TO OUR CELEBRATION
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Ivory Invitation Envelope Card */}
        <motion.div
          animate={
            isOpening && !shouldReduceMotion
              ? { y: 18, opacity: 0.92, scale: 0.98 }
              : { y: 0, opacity: 1, scale: 1 }
          }
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="bg-ivory-silk royal-card-frame relative overflow-hidden rounded-2xl px-5 py-7 text-center text-maroon shadow-royal sm:rounded-3xl sm:px-9 sm:py-10"
        >
          {/* Animated Top Envelope Flap */}
          <motion.div
            initial={false}
            animate={
              isOpening
                ? { rotateX: shouldReduceMotion ? 0 : -165, opacity: 0.15, y: -20 }
                : { rotateX: 0, opacity: 1, y: 0 }
            }
            transition={{ duration: 0.85, ease: [0.4, 0, 0.2, 1] }}
            style={{ transformOrigin: 'top center' }}
            className="pointer-events-none absolute inset-x-0 top-0 h-20 border-b border-gold/40 bg-gradient-to-b from-ivory-warm/90 to-ivory/40"
            aria-hidden="true"
          />

          {/* Decorative Gold Corner Filigrees */}
          <CornerFiligree className="pointer-events-none absolute left-2 top-2 h-11 w-11 sm:h-14 sm:w-14" />
          <CornerFiligree className="pointer-events-none absolute right-2 top-2 h-11 w-11 sm:h-14 sm:w-14" flipX />
          <CornerFiligree className="pointer-events-none absolute bottom-2 left-2 h-11 w-11 sm:h-14 sm:w-14" flipY />
          <CornerFiligree className="pointer-events-none absolute bottom-2 right-2 h-11 w-11 sm:h-14 sm:w-14" flipX flipY />

          {/* Ganesha Illustration */}
          <motion.div
            initial={shouldReduceMotion ? false : { scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="relative z-10 mx-auto flex flex-col items-center"
          >
            <GaneshaEmblem className="h-16 w-16 sm:h-20 sm:w-20" />
            <p className="mt-1 font-serif text-sm font-semibold italic tracking-wider text-maroon/90 sm:text-base">
              {WEDDING_DATA.invocation}
            </p>
          </motion.div>

          <div className="my-3 flex justify-center">
            <OrnamentalDivider className="h-6 w-48 sm:w-56" variant="maroon" />
          </div>

          <div className="relative z-10 space-y-2">
            <p className="font-display text-xs font-bold tracking-[0.28em] text-gold-deep sm:text-sm">
              RACHAMALLU&apos;S
            </p>
            <h1 className="font-display text-xl font-bold tracking-[0.14em] text-maroon sm:text-2xl">
              WEDDING INVITATION
            </h1>
            <p className="font-serif text-sm italic text-maroon/80 sm:text-base">
              {WEDDING_DATA.blessingsLine}
            </p>
          </div>

          {/* Couple Formal Names */}
          <div className="relative z-10 my-5 rounded-xl border border-gold/45 bg-maroon/5 px-4 py-4 sm:my-6 sm:py-5">
            <p className="font-display text-base font-bold tracking-wider text-maroon sm:text-xl">
              CHI. DR. AMARESHWAR
            </p>
            <p className="my-1.5 font-serif text-xs font-semibold uppercase tracking-[0.35em] text-gold-deep sm:text-sm">
              WITH
            </p>
            <p className="font-display text-base font-bold tracking-wider text-maroon sm:text-xl">
              CHI. LA. SOW. CHANDANA
            </p>
          </div>

          <p className="font-display text-sm font-semibold tracking-[0.26em] text-emerald-trad sm:text-base">
            13 DECEMBER 2026
          </p>

          {/* CTA Button */}
          <div className="relative z-10 mt-6">
            <button
              type="button"
              onClick={handleOpen}
              disabled={isOpening}
              className="group relative inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-full border border-gold-bright bg-gradient-to-r from-maroon-deep via-maroon to-maroon-deep px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-ivory shadow-gold transition-all duration-300 hover:scale-[1.02] hover:shadow-gold-lg focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-ivory disabled:opacity-80 sm:w-auto sm:px-8 sm:text-sm"
            >
              <Sparkles className="h-4 w-4 text-gold-bright transition-transform group-hover:rotate-12" />
              <span>{isOpening ? 'OPENING INVITATION...' : 'OPEN WEDDING INVITATION'}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

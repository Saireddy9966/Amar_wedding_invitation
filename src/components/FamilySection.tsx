import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';
import {
  CornerFiligree,
  JasmineRoseToran,
  OrnamentalDivider,
} from './artwork/TraditionalArt';

export const FamilySection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="family"
      className="bg-ivory-silk relative scroll-mt-16 overflow-hidden py-16 text-maroon sm:py-24"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 opacity-85">
        <JasmineRoseToran className="mx-auto h-11 w-full max-w-5xl sm:h-14" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="royal-card-frame relative overflow-hidden rounded-3xl bg-ivory px-6 py-10 text-center sm:px-12 sm:py-14"
        >
          <CornerFiligree className="pointer-events-none absolute left-2 top-2 h-11 w-11 sm:h-14 sm:w-14" />
          <CornerFiligree className="pointer-events-none absolute right-2 top-2 h-11 w-11 sm:h-14 sm:w-14" flipX />
          <CornerFiligree className="pointer-events-none absolute bottom-2 left-2 h-11 w-11 sm:h-14 sm:w-14" flipY />
          <CornerFiligree className="pointer-events-none absolute bottom-2 right-2 h-11 w-11 sm:h-14 sm:w-14" flipX flipY />

          {/* Wedding Hosts */}
          <div>
            <p className="font-serif text-xs uppercase tracking-[0.26em] text-gold-deep sm:text-sm">
              Invited With Affection By
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-[0.18em] text-maroon sm:text-3xl">
              {WEDDING_DATA.family.hostsHeading}
            </h2>
            <div className="my-3 flex justify-center">
              <OrnamentalDivider className="h-6 w-48 sm:w-56" variant="maroon" />
            </div>

            <div className="mt-4 space-y-2">
              {WEDDING_DATA.family.hosts.map((host) => (
                <p
                  key={host}
                  className="font-playfair text-xl font-bold tracking-wide text-maroon sm:text-2xl"
                >
                  {host}
                </p>
              ))}
            </div>
          </div>

          <div className="my-8 flex justify-center">
            <OrnamentalDivider className="h-6 w-60 sm:w-72" variant="maroon" />
          </div>

          {/* With Best Compliments From */}
          <div>
            <h3 className="font-display text-lg font-bold tracking-[0.18em] text-emerald-trad sm:text-xl">
              {WEDDING_DATA.family.complimentsHeading}
            </h3>

            <div className="mx-auto mt-6 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
              {WEDDING_DATA.family.compliments.map((person, idx) => (
                <motion.div
                  key={person}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="rounded-xl border border-gold/45 bg-ivory-cream/70 px-4 py-3 shadow-sm"
                >
                  <p className="font-playfair text-base font-semibold text-maroon sm:text-lg">
                    {person}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, Clock, Sparkles, Star } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import {
  CornerFiligree,
  GaneshaEmblem,
  OrnamentalDivider,
  TraditionalCoupleIllustration,
} from './artwork/TraditionalArt';

export const InvitationSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const muhurthamItems = [
    { label: 'Date', value: WEDDING_DATA.ceremony.muhurtham.date, icon: Calendar },
    { label: 'Day', value: WEDDING_DATA.ceremony.muhurtham.day, icon: Sparkles },
    { label: 'Time', value: WEDDING_DATA.ceremony.muhurtham.time, icon: Clock },
    { label: 'Nakshatram', value: WEDDING_DATA.ceremony.muhurtham.nakshatram, icon: Star },
    { label: 'Lagnam', value: WEDDING_DATA.ceremony.muhurtham.lagnam, icon: Sparkles },
  ];

  return (
    <section
      id="invitation"
      className="bg-ivory-silk relative scroll-mt-16 overflow-hidden py-16 text-maroon sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="royal-card-frame relative overflow-hidden rounded-3xl bg-gradient-to-b from-ivory via-ivory-cream to-ivory px-5 py-10 text-center sm:px-12 sm:py-14"
        >
          {/* Decorative Corner Florals */}
          <CornerFiligree className="pointer-events-none absolute left-2.5 top-2.5 h-12 w-12 sm:h-16 sm:w-16" />
          <CornerFiligree className="pointer-events-none absolute right-2.5 top-2.5 h-12 w-12 sm:h-16 sm:w-16" flipX />
          <CornerFiligree className="pointer-events-none absolute bottom-2.5 left-2.5 h-12 w-12 sm:h-16 sm:w-16" flipY />
          <CornerFiligree className="pointer-events-none absolute bottom-2.5 right-2.5 h-12 w-12 sm:h-16 sm:w-16" flipX flipY />

          {/* Top Ganesha Decoration */}
          <div className="flex flex-col items-center">
            <GaneshaEmblem className="h-16 w-16 sm:h-20 sm:w-20" />
            <p className="mt-1 font-serif text-sm italic tracking-wider text-gold-deep sm:text-base">
              {WEDDING_DATA.invocation}
            </p>
          </div>

          <h2 className="font-display mt-5 text-2xl font-bold tracking-[0.14em] text-maroon sm:text-3xl md:text-4xl">
            {WEDDING_DATA.ceremony.heading}
          </h2>
          <p className="mt-2 font-display text-sm font-semibold tracking-[0.18em] text-emerald-trad sm:text-base">
            {WEDDING_DATA.ceremony.dateLabel}.
          </p>

          <div className="my-4 flex justify-center">
            <OrnamentalDivider className="h-7 w-52 sm:w-64" variant="maroon" />
          </div>

          <p className="mx-auto max-w-xl font-playfair text-base leading-relaxed text-maroon/90 sm:text-lg">
            &ldquo;{WEDDING_DATA.ceremony.invitationMessage}&rdquo;
          </p>

          {/* Formal Bride & Groom Block */}
          <div className="mx-auto my-8 max-w-2xl rounded-2xl border border-gold/55 bg-maroon px-5 py-7 text-ivory shadow-royal sm:px-10 sm:py-9">
            <div className="mx-auto mb-3 flex justify-center">
              <TraditionalCoupleIllustration className="h-16 w-24 opacity-90" />
            </div>
            <p className="font-serif text-xs uppercase tracking-[0.26em] text-gold-pale/80">
              Groom
            </p>
            <h3 className="font-display mt-1 text-xl font-bold tracking-wider text-gold-bright sm:text-2xl">
              {WEDDING_DATA.groom.formalName}
            </h3>

            <div className="my-4 flex items-center justify-center gap-3">
              <span className="h-px w-12 bg-gold/50 sm:w-20" />
              <span className="font-playfair text-sm italic text-gold-pale sm:text-base">
                weds
              </span>
              <span className="h-px w-12 bg-gold/50 sm:w-20" />
            </div>

            <p className="font-serif text-xs uppercase tracking-[0.26em] text-gold-pale/80">
              Bride
            </p>
            <h3 className="font-display mt-1 text-xl font-bold tracking-wider text-gold-bright sm:text-2xl">
              {WEDDING_DATA.bride.formalName}
            </h3>

            <div className="mt-5 border-t border-gold/25 pt-4">
              <p className="font-serif text-xs uppercase tracking-[0.2em] text-gold-pale/75">
                Daughter of
              </p>
              <p className="mt-1 font-playfair text-base font-semibold text-ivory sm:text-lg">
                {WEDDING_DATA.brideParents.names}
              </p>
              <p className="mt-0.5 font-sans text-xs text-gold-pale/85 sm:text-sm">
                {WEDDING_DATA.brideParents.location}
              </p>
            </div>
          </div>

          {/* Muhurtham Details */}
          <div id="wedding" className="mt-8 scroll-mt-24">
            <h3 className="font-display text-lg font-bold tracking-[0.22em] text-maroon sm:text-xl">
              MUHURTHAM DETAILS
            </h3>
            <div className="my-3 flex justify-center">
              <OrnamentalDivider className="h-5 w-44" variant="maroon" />
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {muhurthamItems.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: idx * 0.06 }}
                    className={`rounded-xl border border-gold/45 bg-ivory-warm/50 px-4 py-3.5 text-center shadow-sm ${
                      idx === 4 ? 'sm:col-span-2 lg:col-span-1' : ''
                    }`}
                  >
                    <div className="mb-1 flex items-center justify-center gap-1.5 text-gold-deep">
                      <Icon className="h-3.5 w-3.5" />
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">
                        {item.label}
                      </span>
                    </div>
                    <p className="font-playfair text-base font-bold text-maroon sm:text-lg">
                      {item.value}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

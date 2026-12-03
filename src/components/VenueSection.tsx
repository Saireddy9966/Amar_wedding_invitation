import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CalendarPlus, Clock, MapPin, Utensils } from 'lucide-react';
import { WEDDING_DATA, buildGoogleCalendarUrl } from '../data/weddingData';
import {
  CornerFiligree,
  OrnamentalDivider,
  TempleMandapamIllustration,
} from './artwork/TraditionalArt';

export const VenueSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const weddingCalendarUrl = buildGoogleCalendarUrl({
    title: "Dr. Amareshwar ❤️ Chandana — Wedding Ceremony",
    startIso: WEDDING_DATA.ceremony.muhurtham.isoIST,
    endIso: WEDDING_DATA.ceremony.muhurtham.endIsoIST,
    location: `${WEDDING_DATA.ceremony.venue.name}, ${WEDDING_DATA.ceremony.venue.address}`,
    details: `Muhurtham: ${WEDDING_DATA.ceremony.muhurtham.time} (${WEDDING_DATA.ceremony.muhurtham.nakshatram}, ${WEDDING_DATA.ceremony.muhurtham.lagnam}). ${WEDDING_DATA.ceremony.venue.dinner}`,
  });

  return (
    <section
      id="venue"
      className="relative scroll-mt-16 overflow-hidden bg-maroon-deep bg-silk-texture py-16 text-ivory sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="font-serif text-xs uppercase tracking-[0.28em] text-gold-pale/85 sm:text-sm">
            Wedding Venue
          </p>
          <h2 className="font-display animate-gold-foil font-gold-foil mt-2 text-2xl font-bold tracking-[0.14em] sm:text-3xl md:text-4xl">
            {WEDDING_DATA.ceremony.venue.heading}
          </h2>
          <div className="my-4 flex justify-center">
            <OrnamentalDivider className="h-6 w-52 sm:w-64" variant="gold" />
          </div>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="royal-card-frame relative mt-8 overflow-hidden rounded-3xl bg-gradient-to-br from-maroon via-maroon-deep to-maroon-dark p-6 sm:p-10"
        >
          <CornerFiligree className="pointer-events-none absolute left-2 top-2 h-11 w-11 sm:h-14 sm:w-14" />
          <CornerFiligree className="pointer-events-none absolute right-2 top-2 h-11 w-11 sm:h-14 sm:w-14" flipX />
          <CornerFiligree className="pointer-events-none absolute bottom-2 left-2 h-11 w-11 sm:h-14 sm:w-14" flipY />
          <CornerFiligree className="pointer-events-none absolute bottom-2 right-2 h-11 w-11 sm:h-14 sm:w-14" flipX flipY />

          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[0.85fr_1.15fr]">
            {/* Traditional Temple Mandapam Illustration */}
            <div className="flex flex-col items-center justify-center rounded-2xl border border-gold/35 bg-maroon-deep/70 p-6 text-center">
              <TempleMandapamIllustration className="h-36 w-44 sm:h-44 sm:w-52" />
              <p className="mt-2 font-serif text-xs uppercase tracking-[0.22em] text-gold-pale/80">
                Subha Kalyana Mandapam
              </p>
            </div>

            {/* Venue Details & Actions */}
            <div className="text-center md:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-maroon-deep/80 px-3.5 py-1.5 text-xs font-medium tracking-wider text-gold-bright">
                <MapPin className="h-3.5 w-3.5" />
                <span>Kovuru, Nellore District</span>
              </div>

              <h3 className="font-display mt-4 text-2xl font-bold tracking-wider text-gold-bright sm:text-3xl">
                {WEDDING_DATA.ceremony.venue.name}
              </h3>

              <p className="mt-2 font-playfair text-base text-ivory/90 sm:text-lg">
                {WEDDING_DATA.ceremony.venue.address}
              </p>

              <div className="mt-5 space-y-2.5 border-y border-gold/25 py-4 text-sm text-gold-pale sm:text-base">
                <div className="flex items-center justify-center gap-2.5 md:justify-start">
                  <Clock className="h-4 w-4 shrink-0 text-gold-bright" />
                  <span>
                    {WEDDING_DATA.ceremony.dateLabel} • Muhurtham:{' '}
                    <strong className="text-ivory">{WEDDING_DATA.ceremony.muhurtham.time}</strong>
                  </span>
                </div>
                <div className="flex items-center justify-center gap-2.5 md:justify-start">
                  <Utensils className="h-4 w-4 shrink-0 text-gold-bright" />
                  <span>{WEDDING_DATA.ceremony.venue.dinner}</span>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
                <a
                  href={WEDDING_DATA.ceremony.venue.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-gold-bright bg-gradient-to-r from-gold-deep via-gold to-gold-deep px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-maroon-dark shadow-gold transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-gold-bright"
                >
                  <span aria-hidden="true">📍</span>
                  <span>GET DIRECTIONS</span>
                </a>

                <a
                  href={weddingCalendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/60 bg-maroon-deep/80 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-gold-pale transition hover:border-gold-bright hover:bg-maroon focus:outline-none focus:ring-2 focus:ring-gold"
                >
                  <CalendarPlus className="h-4 w-4 text-gold-bright" />
                  <span>Add to Google Calendar</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

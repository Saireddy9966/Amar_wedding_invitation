import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, CalendarPlus, Check, Clock, Copy, MapPin, Utensils } from 'lucide-react';
import { WEDDING_DATA, buildGoogleCalendarUrl } from '../data/weddingData';
import {
  CornerFiligree,
  JasmineRoseToran,
  MandalaBackdrop,
  OrnamentalDivider,
} from './artwork/TraditionalArt';
import { CountdownTimer } from './common/CountdownTimer';

export const ReceptionSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [addressNotice, setAddressNotice] = useState(false);

  const receptionCalendarUrl = buildGoogleCalendarUrl({
    title: "Dr. Amareshwar ❤️ Chandana — Wedding Reception",
    startIso: WEDDING_DATA.reception.isoIST,
    endIso: WEDDING_DATA.reception.endIsoIST,
    location: `${WEDDING_DATA.reception.venueName}, ${WEDDING_DATA.reception.address}`,
    details: `Reception on ${WEDDING_DATA.reception.date} at ${WEDDING_DATA.reception.time}. ${WEDDING_DATA.reception.dinner}`,
  });

  const handleReceptionDirections = async () => {
    if (WEDDING_DATA.reception.mapsUrl) {
      window.open(WEDDING_DATA.reception.mapsUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    try {
      await navigator.clipboard.writeText(
        `${WEDDING_DATA.reception.venueName}, ${WEDDING_DATA.reception.address}`
      );
    } catch {
      // Clipboard may be unavailable; still show venue notice
    }
    setAddressNotice(true);
    window.setTimeout(() => setAddressNotice(false), 4500);
  };

  return (
    <section
      id="reception"
      className="relative scroll-mt-16 overflow-hidden bg-royal-gradient bg-silk-texture py-16 text-ivory sm:py-24"
    >
      {/* Subtle Mandala & Top Floral Garland */}
      <div className="pointer-events-none absolute inset-x-0 top-0 opacity-75">
        <JasmineRoseToran className="mx-auto h-12 w-full max-w-6xl sm:h-14" />
      </div>
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <MandalaBackdrop className="h-[520px] w-[520px] opacity-10 sm:h-[680px] sm:w-[680px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="font-serif text-xs uppercase tracking-[0.28em] text-gold-pale/85 sm:text-sm">
            Grand Evening Celebration
          </p>
          <h2 className="font-display animate-gold-foil font-gold-foil mt-2 text-2xl font-bold tracking-[0.2em] sm:text-3xl md:text-4xl">
            {WEDDING_DATA.reception.heading}
          </h2>
          <div className="my-4 flex justify-center">
            <OrnamentalDivider className="h-6 w-52 sm:w-64" variant="gold" />
          </div>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8 }}
          className="royal-card-frame relative mt-8 overflow-hidden rounded-3xl bg-maroon-deep/80 p-5 sm:p-10"
        >
          <CornerFiligree className="pointer-events-none absolute left-2 top-2 h-11 w-11 sm:h-14 sm:w-14" />
          <CornerFiligree className="pointer-events-none absolute right-2 top-2 h-11 w-11 sm:h-14 sm:w-14" flipX />
          <CornerFiligree className="pointer-events-none absolute bottom-2 left-2 h-11 w-11 sm:h-14 sm:w-14" flipY />
          <CornerFiligree className="pointer-events-none absolute bottom-2 right-2 h-11 w-11 sm:h-14 sm:w-14" flipX flipY />

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.05fr_1fr]">
            {/* Couple Photograph in Ornate Royal Frame */}
            <div className="mx-auto w-full max-w-md">
              <div className="overflow-hidden rounded-2xl border-2 border-gold/65 bg-maroon p-2 shadow-gold">
                <div className="relative aspect-[3/2] w-full overflow-hidden rounded-xl">
                  <picture>
                    <source srcSet="/images/couple-portrait.webp" type="image/webp" />
                    <img
                      src="/images/couple-portrait.jpg"
                      alt="Dr. Amareshwar and Chandana"
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  </picture>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-maroon-deep/65 via-transparent to-transparent" />
                  <p className="absolute inset-x-0 bottom-3 text-center font-display text-xs font-semibold tracking-[0.18em] text-gold-bright sm:text-sm">
                    DR. AMARESHWAR ❤️ CHANDANA
                  </p>
                </div>
              </div>
            </div>

            {/* Reception Event Information */}
            <div className="text-center lg:text-left">
              <div className="flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/45 bg-maroon px-3.5 py-1.5 text-xs font-medium tracking-wider text-gold-bright">
                  <Calendar className="h-3.5 w-3.5" />
                  {WEDDING_DATA.reception.date}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/45 bg-maroon px-3.5 py-1.5 text-xs font-medium tracking-wider text-gold-bright">
                  <Clock className="h-3.5 w-3.5" />
                  {WEDDING_DATA.reception.time}
                </span>
              </div>

              <h3 className="font-display mt-5 text-2xl font-bold tracking-wider text-gold-bright sm:text-3xl">
                {WEDDING_DATA.reception.venueName}
              </h3>

              <p className="mt-2 font-playfair text-base leading-relaxed text-ivory/90 sm:text-lg">
                {WEDDING_DATA.reception.address}
              </p>

              <p className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-gold-pale sm:text-base">
                <Utensils className="h-4 w-4 text-gold-bright" />
                <span>{WEDDING_DATA.reception.dinner}</span>
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
                <button
                  type="button"
                  onClick={handleReceptionDirections}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-gold-bright bg-gradient-to-r from-gold-deep via-gold to-gold-deep px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-maroon-dark shadow-gold transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-gold-bright"
                >
                  {WEDDING_DATA.reception.mapsUrl ? (
                    <>
                      <MapPin className="h-4 w-4" />
                      <span>GET DIRECTIONS</span>
                    </>
                  ) : addressNotice ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>ADDRESS COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>GET DIRECTIONS / COPY ADDRESS</span>
                    </>
                  )}
                </button>

                <a
                  href={receptionCalendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/60 bg-maroon/80 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-gold-pale transition hover:border-gold-bright hover:bg-maroon focus:outline-none focus:ring-2 focus:ring-gold"
                >
                  <CalendarPlus className="h-4 w-4 text-gold-bright" />
                  <span>Add to Google Calendar</span>
                </a>
              </div>

              {!WEDDING_DATA.reception.mapsUrl && (
                <p className="mt-3 text-xs text-gold-pale/75">
                  {addressNotice
                    ? 'Address copied! Exact Star Convention Maps pin will be updated soon.'
                    : 'Exact Google Maps pin for Star Convention, Ongole will be linked once confirmed; tap above to copy full venue address.'}
                </p>
              )}
            </div>
          </div>

          {/* Reception Countdown */}
          <div className="mt-9 border-t border-gold/25 pt-7">
            <CountdownTimer
              targetIsoIST={WEDDING_DATA.reception.isoIST}
              celebrationMessage="Reception Celebrations Have Begun at Star Convention, Ongole!"
              variant="maroon"
              label="Reception Countdown • 14 December 2026 • 7:00 PM IST"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

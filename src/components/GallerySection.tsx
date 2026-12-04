import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { PhotoItem, WEDDING_DATA } from '../data/weddingData';
import { CornerFiligree, OrnamentalDivider } from './artwork/TraditionalArt';

export const GallerySection: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const touchStartX = useRef<number | null>(null);
  const photos: PhotoItem[] = WEDDING_DATA.photos;

  const closeViewer = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev - 1 + photos.length) % photos.length));
  }, [photos.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
  }, [photos.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeViewer();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, closeViewer, showPrev, showNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta > 0) showPrev();
      else showNext();
    }
    touchStartX.current = null;
  };

  const activePhoto = selectedIndex !== null ? photos[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="relative scroll-mt-16 overflow-hidden bg-maroon-deep bg-silk-texture py-16 text-ivory sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="font-serif text-xs uppercase tracking-[0.28em] text-gold-pale/85 sm:text-sm">
            Cherished Moments
          </p>
          <h2 className="font-display animate-gold-foil font-gold-foil mt-2 text-2xl font-bold tracking-[0.16em] sm:text-3xl md:text-4xl">
            PHOTO GALLERY
          </h2>
          <div className="my-4 flex justify-center">
            <OrnamentalDivider className="h-6 w-52 sm:w-64" variant="gold" />
          </div>
          <p className="mx-auto max-w-xl font-playfair text-sm italic text-ivory/85 sm:text-base">
            Sacred portraits of Dr. Amareshwar &amp; Chandana — tap any photograph to view in full screen.
          </p>
        </motion.div>

        {/* Editorial Royal Masonry Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {photos.map((photo, index) => {
            // Row 1: landscape + vertical couple (7 + 5 cols)
            // Row 2: ceremony couple triptych (4 + 4 + 4 cols)
            // Row 3: groom & bride portraits (6 + 6 cols)
            const colSpan =
              index === 0
                ? 'sm:col-span-2 lg:col-span-7'
                : index === 1
                ? 'lg:col-span-5'
                : index >= 2 && index <= 4
                ? 'lg:col-span-4'
                : 'lg:col-span-6';
            const aspectClass =
              photo.aspect === 'landscape'
                ? 'aspect-[3/2]'
                : index === 1
                ? 'aspect-[3/4] sm:aspect-[4/5] lg:aspect-[10/9]'
                : index >= 2 && index <= 4
                ? 'aspect-[3/4]'
                : 'aspect-[3/4] sm:aspect-[4/5]';
            const objectPositionClass = photo.objectPosition ?? 'object-top';

            return (
              <motion.figure
                key={photo.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: Math.min(index, 4) * 0.08 }}
                className={`${colSpan} royal-card-frame group relative overflow-hidden rounded-2xl bg-maroon/75 p-2 transition-all duration-500 hover:border-gold-bright/85 hover:shadow-gold-lg`}
              >
                <CornerFiligree className="pointer-events-none absolute left-1.5 top-1.5 z-20 h-7 w-7 opacity-60 transition-opacity duration-300 group-hover:opacity-100" />
                <CornerFiligree className="pointer-events-none absolute bottom-1.5 right-1.5 z-20 h-7 w-7 opacity-60 transition-opacity duration-300 group-hover:opacity-100" flipX flipY />

                <button
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  className="relative block w-full overflow-hidden rounded-xl border border-gold/40 text-left focus:outline-none focus:ring-2 focus:ring-gold-bright"
                  aria-label={`View ${photo.caption} in full screen`}
                >
                  <div className={`relative w-full overflow-hidden ${aspectClass}`}>
                    <picture>
                      <source srcSet={photo.src} type="image/webp" />
                      <img
                        src={photo.fallbackSrc}
                        alt={photo.alt}
                        loading="lazy"
                        className={`h-full w-full object-cover ${objectPositionClass} transition-transform duration-700 ease-out group-hover:scale-105`}
                      />
                    </picture>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-maroon-deep/90 via-maroon-deep/20 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95" />

                    <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/65 bg-maroon-deep/80 text-gold-bright shadow-gold backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                      <Expand className="h-4 w-4" />
                    </span>

                    <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                      <div className="mb-2 h-px w-10 bg-gradient-to-r from-gold-bright to-transparent transition-all duration-500 group-hover:w-16" />
                      <p className="font-display text-sm font-bold tracking-wider text-gold-bright sm:text-base">
                        {photo.caption}
                      </p>
                      <p className="mt-0.5 font-playfair text-xs italic text-ivory/90 sm:text-sm">
                        {photo.subcaption}
                      </p>
                    </figcaption>
                  </div>
                </button>
              </motion.figure>
            );
          })}
        </div>

        {/* Gallery Summary & Future Memories Note */}
        <div className="mt-8 flex items-center justify-center gap-2 text-center text-xs tracking-wider text-gold-pale/80 sm:text-sm">
          <Camera className="h-4 w-4 text-gold-bright" />
          <span>{photos.length} Cherished Portraits • More wedding &amp; reception memories coming soon.</span>
        </div>
      </div>

      {/* Full-Screen Lightbox Viewer with Swipe & Keyboard Navigation */}
      <AnimatePresence>
        {activePhoto && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/92 p-3 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
            onClick={closeViewer}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Top Controls */}
            <div
              className="mb-3 flex w-full max-w-4xl items-center justify-between text-ivory"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="font-display text-xs tracking-[0.2em] text-gold-pale">
                {selectedIndex + 1} / {photos.length}
              </span>
              <button
                type="button"
                onClick={closeViewer}
                aria-label="Close full-screen photo viewer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-maroon-deep/85 text-gold-bright transition hover:bg-maroon focus:outline-none focus:ring-2 focus:ring-gold"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Image Container */}
            <div
              className="relative flex max-h-[76vh] w-full max-w-4xl items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photograph"
                className="absolute left-1 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-maroon-deep/85 text-gold-bright transition hover:bg-maroon focus:outline-none focus:ring-2 focus:ring-gold sm:left-3 sm:h-11 sm:w-11"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <motion.div
                key={activePhoto.id}
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden rounded-2xl border-2 border-gold/60 bg-maroon-dark p-1.5 shadow-gold-lg"
              >
                <picture>
                  <source srcSet={activePhoto.src} type="image/webp" />
                  <img
                    src={activePhoto.fallbackSrc}
                    alt={activePhoto.alt}
                    className="max-h-[62vh] w-auto max-w-full rounded-xl object-contain sm:max-h-[66vh]"
                  />
                </picture>
              </motion.div>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next photograph"
                className="absolute right-1 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-maroon-deep/85 text-gold-bright transition hover:bg-maroon focus:outline-none focus:ring-2 focus:ring-gold sm:right-3 sm:h-11 sm:w-11"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Caption & Thumbnail Strip */}
            <div
              className="mt-3 flex w-full max-w-2xl flex-col items-center text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="font-display text-base font-bold tracking-wider text-gold-bright sm:text-lg">
                {activePhoto.caption}
              </p>
              <p className="mt-1 font-playfair text-sm italic text-ivory/85">
                {activePhoto.subcaption}
              </p>

              <div className="mt-3 flex max-w-full items-center gap-2 overflow-x-auto px-2 py-1">
                {photos.map((thumb, idx) => {
                  const isActive = idx === selectedIndex;
                  return (
                    <button
                      key={thumb.id}
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      aria-label={`View ${thumb.caption}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border-2 transition-all sm:h-14 sm:w-14 ${
                        isActive
                          ? 'scale-105 border-gold-bright shadow-gold'
                          : 'border-gold/30 opacity-60 hover:border-gold/70 hover:opacity-100'
                      }`}
                    >
                      <picture>
                        <source srcSet={thumb.src} type="image/webp" />
                        <img
                          src={thumb.fallbackSrc}
                          alt={thumb.caption}
                          className={`h-full w-full object-cover ${thumb.objectPosition ?? 'object-top'}`}
                        />
                      </picture>
                    </button>
                  );
                })}
              </div>

              <p className="mt-1.5 text-[11px] uppercase tracking-[0.2em] text-gold-pale/60 sm:hidden">
                Swipe left or right to browse
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

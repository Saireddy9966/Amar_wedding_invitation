import React from 'react';
import { ArrowUp, Download } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { KrishnaRaasLeelaArtwork, OrnamentalDivider } from './artwork/TraditionalArt';

interface FooterSectionProps {
  onDownloadPdf: () => void;
  isGeneratingPdf: boolean;
}

export const FooterSection: React.FC<FooterSectionProps> = ({
  onDownloadPdf,
  isGeneratingPdf,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-gold/35 bg-maroon-dark bg-silk-texture pb-24 pt-14 text-center text-ivory sm:pb-24 sm:pt-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Subtle Krishna Raas Leela Artwork */}
        <div className="mx-auto flex justify-center">
          <KrishnaRaasLeelaArtwork className="h-32 w-64 opacity-90 sm:h-40 sm:w-80" />
        </div>

        <div className="my-4 flex justify-center">
          <OrnamentalDivider className="h-6 w-56 sm:w-72" variant="gold" />
        </div>

        <h2 className="font-display animate-gold-foil font-gold-foil text-xl font-bold tracking-[0.16em] sm:text-3xl">
          DR. AMARESHWAR <span aria-label="loves">❤️</span> CHANDANA
        </h2>

        <p className="mt-2 font-display text-sm font-semibold tracking-[0.26em] text-gold-bright sm:text-base">
          {WEDDING_DATA.couple.dualDatesBanner}
        </p>

        <p className="mt-3 font-playfair text-base italic text-ivory/90 sm:text-lg">
          &ldquo;{WEDDING_DATA.couple.footerTagline}&rdquo;
        </p>

        <div className="mt-6 space-y-1">
          <p className="font-serif text-sm italic text-gold-pale/85">
            {WEDDING_DATA.couple.footerSignoff}
          </p>
          <p className="font-display text-base font-bold tracking-[0.2em] text-gold-bright sm:text-lg">
            {WEDDING_DATA.couple.familySignoff}
          </p>
        </div>

        {/* Footer Actions: Download PDF & Back to Top */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onDownloadPdf}
            disabled={isGeneratingPdf}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-gold-bright bg-gradient-to-r from-gold-deep via-gold to-gold-deep px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-maroon-dark shadow-gold transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-gold-bright disabled:opacity-70"
          >
            <Download className="h-4 w-4" />
            <span>{isGeneratingPdf ? 'PREPARING PDF...' : 'DOWNLOAD INVITATION PDF'}</span>
          </button>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/55 bg-maroon/80 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-gold-pale transition hover:border-gold-bright hover:bg-maroon focus:outline-none focus:ring-2 focus:ring-gold"
          >
            <ArrowUp className="h-4 w-4 text-gold-bright" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
};

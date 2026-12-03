import React from 'react';
import { Music, Pause, Play, Share2, Volume2, VolumeX } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';

interface FloatingControlsProps {
  isPlaying: boolean;
  isMuted: boolean;
  onTogglePlay: () => void;
  onToggleMute: () => void;
}

export const FloatingControls: React.FC<FloatingControlsProps> = ({
  isPlaying,
  isMuted,
  onTogglePlay,
  onToggleMute,
}) => {
  const shareOnWhatsApp = () => {
    const pageUrl = window.location.href;
    const message = `${WEDDING_DATA.whatsappShareText}\n\n${pageUrl}`;
    const url = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      {/* Floating Music Player (Bottom-Left) */}
      <div className="fixed bottom-4 left-3 z-40 flex items-center gap-1.5 rounded-full border border-gold/65 bg-maroon-deep/92 p-1.5 shadow-gold backdrop-blur-md sm:bottom-6 sm:left-6">
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Pause wedding song' : 'Play wedding song'}
          className="inline-flex h-10 items-center gap-2 rounded-full bg-gradient-to-r from-gold-deep via-gold to-gold-deep px-3.5 text-xs font-semibold text-maroon-dark transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-gold-bright"
        >
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          <span className="hidden sm:inline">{isPlaying ? 'Pause Music' : 'Play Music'}</span>
          <Music className={`h-3.5 w-3.5 ${isPlaying ? 'animate-bounce' : ''}`} />
        </button>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={isMuted ? 'Unmute music' : 'Mute music'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-maroon/70 text-gold-bright transition hover:bg-maroon focus:outline-none focus:ring-2 focus:ring-gold"
        >
          {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
      </div>

      {/* Floating WhatsApp Share Button (Bottom-Right) */}
      <button
        type="button"
        onClick={shareOnWhatsApp}
        aria-label="Share wedding invitation on WhatsApp"
        className="fixed bottom-4 right-3 z-40 inline-flex h-12 items-center gap-2 rounded-full border border-gold/75 bg-emerald-trad px-4 text-xs font-semibold tracking-wider text-ivory shadow-gold transition hover:scale-105 hover:bg-emerald-dark focus:outline-none focus:ring-2 focus:ring-gold-bright sm:bottom-6 sm:right-6 sm:px-5"
      >
        <Share2 className="h-4 w-4 text-gold-bright" />
        <span className="hidden sm:inline">Share on WhatsApp</span>
        <span className="sm:hidden">Share</span>
      </button>
    </>
  );
};

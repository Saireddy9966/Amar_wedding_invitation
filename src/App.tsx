import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { OpeningExperience } from './components/OpeningExperience';
import { FloatingPetals } from './components/effects/FloatingPetals';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { InvitationSection } from './components/InvitationSection';
import { VenueSection } from './components/VenueSection';
import { ReceptionSection } from './components/ReceptionSection';
import { GallerySection } from './components/GallerySection';
import { FamilySection } from './components/FamilySection';
import { FooterSection } from './components/FooterSection';
import { FloatingControls } from './components/FloatingControls';
import { generateInvitationPdf } from './utils/generateInvitationPdf';

export function App() {
  const [hasOpened, setHasOpened] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio('/audio/wedding-song.mp3');
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0.45;
    audioRef.current = audio;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.pause();
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audioRef.current = null;
    };
  }, []);

  const startMusic = async () => {
    const audio = audioRef.current;
    if (!audio || !audio.paused) return;
    try {
      await audio.play();
    } catch {
      setIsPlaying(false);
    }
  };

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
    } else {
      try {
        await audio.play();
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const nextMuted = !isMuted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleDownloadPdf = async () => {
    if (isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    try {
      await generateInvitationPdf();
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-maroon-deep text-ivory">
        <AnimatePresence>
          {!hasOpened && (
            <OpeningExperience
              onStart={startMusic}
              onComplete={() => setHasOpened(true)}
            />
          )}
        </AnimatePresence>

        {/* Subtle GPU-friendly petals & golden sparkles */}
        <FloatingPetals density={hasOpened ? 'light' : 'medium'} />

        <Navbar />

        <main>
          <HeroSection
            onDownloadPdf={handleDownloadPdf}
            isGeneratingPdf={isGeneratingPdf}
          />
          <InvitationSection />
          <VenueSection />
          <ReceptionSection />
          <GallerySection />
          <FamilySection />
        </main>

        <FooterSection
          onDownloadPdf={handleDownloadPdf}
          isGeneratingPdf={isGeneratingPdf}
        />

        {hasOpened && (
          <FloatingControls
            isPlaying={isPlaying}
            isMuted={isMuted}
            onTogglePlay={togglePlay}
            onToggleMute={toggleMute}
          />
        )}
      </div>
    </MotionConfig>
  );
}

export default App;

import { useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { EnvelopeCover } from './components/EnvelopeCover';
import { PetalCanvas } from './components/PetalCanvas';
import { HeroSection } from './components/HeroSection';
import { EventsSection } from './components/EventsSection';
import { FamilySection } from './components/FamilySection';
import { RsvpSection } from './components/RsvpSection';
import { GoldDivider } from './components/RoyalOrnaments';

export function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleOpenInvitation = () => {
    setIsOpened(true);
    if (audioRef.current) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Background Instrumental Audio (Drop shehnai.mp3 into public/audio/ later) */}
      <audio ref={audioRef} src="/audio/shehnai.mp3" loop preload="none" />

      {/* Royal Wax Seal Opening Screen */}
      <EnvelopeCover isOpen={isOpened} onOpen={handleOpenInvitation} />

      {/* Gentle Drifting Rose Petals */}
      <PetalCanvas />

      {/* Floating Music Control Button */}
      {isOpened && (
        <button
          onClick={toggleMusic}
          aria-label="Toggle wedding music"
          title={isPlaying ? 'Mute Music' : 'Play Wedding Music'}
          className="fixed right-4 bottom-4 z-40 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#C59B27] bg-[#8B1E3F] text-[#FDF8F2] shadow-lg transition hover:scale-105"
        >
          {isPlaying ? <Volume2 className="h-5 w-5 text-[#F2DC94]" /> : <VolumeX className="h-5 w-5" />}
        </button>
      )}

      {/* Main Invitation Content */}
      <main className="relative z-20">
        <HeroSection />
        <EventsSection />
        <FamilySection />
        <RsvpSection />

        {/* Footer */}
        <footer className="pb-12 text-center px-4">
          <GoldDivider className="my-4" />
          <p className="font-royal text-xl font-bold text-[#8B1E3F]">Neha &amp; Gokkul</p>
          <p className="font-serif-elegant mt-1 text-base italic text-[#6B4A35]">
            Looking forward to celebrating this joyous milestone with you
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;
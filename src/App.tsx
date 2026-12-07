import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { EnvelopeCover } from './components/EnvelopeCover';
import { PetalCanvas } from './components/PetalCanvas';
import { HeroSection } from './components/HeroSection';
import { EventsSection } from './components/EventsSection';
import { FamilySection } from './components/FamilySection';
import { RsvpSection } from './components/RsvpSection';
import { GoldDivider } from './components/RoyalOrnaments';
import { COPY, type Language } from './data/translations';

export function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isDateRevealed, setIsDateRevealed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [language, setLanguage] = useState<Language>(() =>
    window.localStorage.getItem('wedding-language') === 'hi' ? 'hi' : 'en',
  );
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const copy = COPY[language];

  useEffect(() => {
    window.localStorage.setItem('wedding-language', language);
    document.documentElement.lang = language;
  }, [language]);

  // Lock background scroll while cover is closed so main page always opens at the very top
  useEffect(() => {
    if (!isOpened) {
      window.scrollTo(0, 0);
      document.body.style.overflow = 'hidden';
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpened]);

  const handleOpenInvitation = () => {
    window.scrollTo(0, 0);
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
    <div lang={language} className="relative min-h-screen overflow-x-hidden">
      <audio ref={audioRef} src="/audio/Audio1.mp3" loop preload="none" />

      <div
        role="group"
        aria-label={copy.app.language}
        className="fixed top-4 right-4 z-[60] inline-flex rounded-full border border-[#C59B27]/70 bg-[#FDF8F2]/95 p-1 shadow-[0_4px_16px_rgba(94,17,40,0.12)] backdrop-blur-sm"
      >
        {(['en', 'hi'] as const).map((option) => (
          <button
            key={option}
            type="button"
            aria-label={option === 'en' ? 'English' : 'हिंदी'}
            aria-pressed={language === option}
            onClick={() => setLanguage(option)}
            className={`min-w-12 rounded-full px-3 py-1.5 font-cinzel text-[11px] font-bold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E3F] ${
              language === option
                ? 'bg-[#8B1E3F] text-[#FDF8F2]'
                : 'text-[#5E1128] hover:bg-[#8B1E3F]/10'
            }`}
          >
            {option === 'en' ? 'EN' : 'हिंदी'}
          </button>
        ))}
      </div>

      {/* Royal Wreath Opening Screen */}
      <EnvelopeCover isOpen={isOpened} onOpen={handleOpenInvitation} language={language} />

      {/* Gentle Drifting Rose Petals & Flowers */}
      <PetalCanvas />

      {/* Floating Music Control Button */}
      {isOpened && (
        <button
          onClick={toggleMusic}
          aria-label={isPlaying ? copy.app.musicOn : copy.app.musicOff}
          title={isPlaying ? copy.app.musicOn : copy.app.musicOff}
          className="fixed right-4 bottom-4 z-40 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#C59B27] bg-[#8B1E3F] text-[#FDF8F2] shadow-lg transition hover:scale-105"
        >
          {isPlaying ? <Volume2 className="h-5 w-5 text-[#F2DC94]" /> : <VolumeX className="h-5 w-5" />}
        </button>
      )}

      {/* Main Invitation Content */}
      <main className="relative z-20">
        <HeroSection
          language={language}
          isDateRevealed={isDateRevealed}
          onDateReveal={() => setIsDateRevealed(true)}
        />

        {isDateRevealed && (
          <>
            <EventsSection language={language} />
            <FamilySection language={language} />
            <RsvpSection language={language} />

            <footer className="pb-12 text-center px-4">
              <GoldDivider className="my-4" />
              <p className="font-royal text-xl font-bold text-[#8B1E3F]">Neha &amp; Gokkul</p>
              <p className="font-serif-elegant mt-1 text-base italic text-[#6B4A35]">{copy.footer}</p>
            </footer>
          </>
        )}
      </main>
    </div>
  );
}

export default App;
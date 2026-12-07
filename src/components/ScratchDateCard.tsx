import { useEffect, useRef, type MouseEvent, type TouchEvent } from 'react';
import { Calendar, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { COPY, type Language } from '../data/translations';

interface ScratchDateCardProps {
  isRevealed: boolean;
  onReveal: () => void;
  language: Language;
  invitationOpen: boolean;
}

export const ScratchDateCard = ({ isRevealed, onReveal, language, invitationOpen }: ScratchDateCardProps) => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const copy = COPY[language].scratch;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    // Rich Metallic Gold Foil Gradient
    const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    grad.addColorStop(0, '#B8891E');
    grad.addColorStop(0.28, '#E6C667');
    grad.addColorStop(0.55, '#C59B27');
    grad.addColorStop(0.82, '#F2DC94');
    grad.addColorStop(1, '#A67C1E');

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Subtle Foil Texture Shimmer Lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.lineWidth = 1;
    for (let i = -rect.height; i < rect.width + rect.height; i += 10) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + rect.height, rect.height);
      ctx.stroke();
    }

    // Dashed Inner Gold Border
    ctx.strokeStyle = 'rgba(94, 17, 40, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.strokeRect(6, 6, rect.width - 12, rect.height - 12);
    ctx.setLineDash([]);

  }, []);

  useEffect(() => {
    if (!invitationOpen || isRevealed) return;

    const section = sectionRef.current;
    if (!section) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousRootOverflow = document.documentElement.style.overflow;
    let scrollLocked = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || entry.boundingClientRect.top > window.innerHeight * 0.65) return;

        window.scrollTo({
          top: Math.max(0, window.scrollY + entry.boundingClientRect.top - window.innerHeight * 0.28),
          behavior: 'instant',
        });
        document.body.style.overflow = 'hidden';
        document.documentElement.style.overflow = 'hidden';
        scrollLocked = true;
        observer.disconnect();
      },
      { rootMargin: '0px 0px -35% 0px', threshold: 0 },
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      if (scrollLocked) {
        document.body.style.overflow = previousBodyOverflow;
        document.documentElement.style.overflow = previousRootOverflow;
      }
    };
  }, [invitationOpen, isRevealed]);

  const triggerReveal = () => {
    if (isRevealed) return;
    onReveal();
    confetti({
      particleCount: 45,
      spread: 65,
      origin: { y: 0.65 },
      colors: ['#8B1E3F', '#C59B27', '#F2DC94'],
    });
  };

  const checkScratchProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparentPixels = 0;
    const step = 32;
    const totalSamples = Math.floor(imageData.length / step);

    for (let i = 3; i < imageData.length; i += step) {
      if (imageData[i] < 128) transparentPixels++;
    }

    if (transparentPixels / totalSamples > 0.42) {
      triggerReveal();
    }
  };

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 34;

    ctx.beginPath();
    if (lastPointRef.current) {
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
    } else {
      ctx.arc(x, y, 17, 0, Math.PI * 2);
    }
    ctx.stroke();

    lastPointRef.current = { x, y };
  };

  const handleMouseDown = (e: MouseEvent<HTMLCanvasElement>) => {
    isDrawingRef.current = true;
    lastPointRef.current = null;
    scratchAt(e.clientX, e.clientY);
  };

  const handleMouseMove = (e: MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handleMouseUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    checkScratchProgress();
  };

  const handleTouchStart = (e: TouchEvent<HTMLCanvasElement>) => {
    isDrawingRef.current = true;
    lastPointRef.current = null;
    const touch = e.touches[0];
    if (touch) scratchAt(touch.clientX, touch.clientY);
  };

  const handleTouchMove = (e: TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const touch = e.touches[0];
    if (touch) scratchAt(touch.clientX, touch.clientY);
  };

  const handleTouchEnd = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    checkScratchProgress();
  };

  return (
    <div ref={sectionRef} className="mx-auto mt-8 max-w-md">
      <div className="mb-2 flex items-center justify-center gap-1.5 font-cinzel text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8B1E3F]">
        <Sparkles className="h-3.5 w-3.5 text-[#C59B27]" />
        <span>{copy.heading}</span>
        <Sparkles className="h-3.5 w-3.5 text-[#C59B27]" />
      </div>

      {/* Scratch Container */}
      <div className="relative h-20 w-full overflow-hidden rounded-2xl border-2 border-[#C59B27] bg-gradient-to-r from-[#8B1E3F] via-[#6E1530] to-[#8B1E3F] shadow-[0_10px_28px_rgba(139,30,63,0.28)]">
        {/* Revealed Date Underneath */}
        <div className="flex h-full w-full flex-col items-center justify-center px-4 text-[#FDF8F2]">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-[#F2DC94]" />
            <span className="font-cinzel text-xs sm:text-sm font-bold tracking-[0.18em] text-[#F2DC94]">
              {copy.weddingDate}
            </span>
          </div>
          <span className="mt-0.5 font-serif-elegant text-sm italic text-[#FDF8F2]/90">
            {copy.weddingLabel}
          </span>
        </div>

        {/* Interactive Gold Foil Scratch Layer */}
        <canvas
          ref={canvasRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className={`absolute inset-0 h-full w-full cursor-pointer touch-none transition-opacity duration-700 ${
            isRevealed ? 'pointer-events-none opacity-0' : 'opacity-100'
          }`}
        />
        {!isRevealed && (
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-3 text-center font-cinzel text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-[#4A1222]">
            {copy.prompt}
          </span>
        )}
      </div>

      {!isRevealed && (
        <button
          type="button"
          onClick={triggerReveal}
          className="mt-2 text-[11px] font-medium tracking-wider text-[#7A5638] underline decoration-[#C59B27] underline-offset-4 hover:text-[#8B1E3F]"
        >
          {copy.hint}
        </button>
      )}
    </div>
  );
};
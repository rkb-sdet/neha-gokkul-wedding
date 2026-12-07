import { useEffect, useRef } from 'react';

type BotanicalType = 'rose-petal' | 'blossom' | 'marigold';

interface FallingItem {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  angle: number;
  spin: number;
  swayOffset: number;
  swaySpeed: number;
  flipPhase: number;
  flipSpeed: number;
  type: BotanicalType;
  primaryColor: string;
  secondaryColor: string;
}

const PALETTES: Record<BotanicalType, Array<{ primary: string; secondary: string }>> = {
  'rose-petal': [
    { primary: 'rgba(158, 34, 71, 0.55)', secondary: 'rgba(217, 83, 119, 0.35)' },
    { primary: 'rgba(139, 30, 63, 0.50)', secondary: 'rgba(196, 69, 105, 0.32)' },
    { primary: 'rgba(184, 51, 88, 0.48)', secondary: 'rgba(235, 134, 158, 0.30)' },
  ],
  blossom: [
    { primary: 'rgba(214, 90, 124, 0.48)', secondary: 'rgba(253, 218, 226, 0.55)' },
    { primary: 'rgba(184, 51, 88, 0.42)', secondary: 'rgba(248, 200, 212, 0.50)' },
  ],
  marigold: [
    { primary: 'rgba(217, 138, 28, 0.52)', secondary: 'rgba(245, 194, 66, 0.45)' },
    { primary: 'rgba(197, 120, 22, 0.48)', secondary: 'rgba(242, 180, 56, 0.40)' },
  ],
};

function drawRosePetal(ctx: CanvasRenderingContext2D, item: FallingItem) {
  const s = item.size;
  const grad = ctx.createRadialGradient(0, -s * 0.2, s * 0.1, 0, 0, s * 1.15);
  grad.addColorStop(0, item.secondaryColor);
  grad.addColorStop(1, item.primaryColor);

  ctx.fillStyle = grad;
  ctx.beginPath();
  // Base tip of the rose petal
  ctx.moveTo(0, s);
  // Left curved lobe
  ctx.bezierCurveTo(-s * 1.05, s * 0.45, -s * 1.1, -s * 0.65, -s * 0.22, -s * 0.92);
  // Subtle heart-like notch at the top edge of a rose petal
  ctx.quadraticCurveTo(0, -s * 0.68, s * 0.22, -s * 0.92);
  // Right curved lobe back to base
  ctx.bezierCurveTo(s * 1.1, -s * 0.65, s * 1.05, s * 0.45, 0, s);
  ctx.closePath();
  ctx.fill();

  // Delicate center vein
  ctx.strokeStyle = 'rgba(255, 240, 244, 0.25)';
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.8);
  ctx.quadraticCurveTo(s * 0.08, 0, 0, -s * 0.65);
  ctx.stroke();
}

function drawBlossomFlower(ctx: CanvasRenderingContext2D, item: FallingItem) {
  const s = item.size * 0.85;
  const petalCount = 5;

  for (let i = 0; i < petalCount; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / petalCount);

    const grad = ctx.createLinearGradient(0, 0, 0, -s * 1.25);
    grad.addColorStop(0, item.secondaryColor);
    grad.addColorStop(1, item.primaryColor);

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-s * 0.55, -s * 0.45, -s * 0.48, -s * 1.15, 0, -s * 1.25);
    ctx.bezierCurveTo(s * 0.48, -s * 1.15, s * 0.55, -s * 0.45, 0, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Golden floral center
  ctx.fillStyle = 'rgba(197, 155, 39, 0.75)';
  ctx.beginPath();
  ctx.arc(0, 0, s * 0.24, 0, Math.PI * 2);
  ctx.fill();
}

function drawMarigoldFlower(ctx: CanvasRenderingContext2D, item: FallingItem) {
  const s = item.size * 0.85;
  const layers = [
    { count: 8, radius: s * 1.15, color: item.primaryColor },
    { count: 6, radius: s * 0.72, color: item.secondaryColor },
  ];

  for (const layer of layers) {
    for (let i = 0; i < layer.count; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI * 2) / layer.count + (layer.count === 6 ? 0.25 : 0));
      ctx.fillStyle = layer.color;
      ctx.beginPath();
      ctx.ellipse(0, -layer.radius * 0.55, layer.radius * 0.34, layer.radius * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // Deep crimson/amber center dot
  ctx.fillStyle = 'rgba(139, 30, 63, 0.55)';
  ctx.beginPath();
  ctx.arc(0, 0, s * 0.2, 0, Math.PI * 2);
  ctx.fill();
}

export const PetalCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const createItem = (randomY = false): FallingItem => {
      const rand = Math.random();
      const type: BotanicalType =
        rand < 0.58 ? 'rose-petal' : rand < 0.82 ? 'blossom' : 'marigold';
      const paletteList = PALETTES[type];
      const palette = paletteList[Math.floor(Math.random() * paletteList.length)];

      return {
        x: Math.random() * canvas.width,
        y: randomY ? Math.random() * canvas.height : -25 - Math.random() * 40,
        size: type === 'rose-petal' ? 9 + Math.random() * 6 : 10 + Math.random() * 5,
        speedY: 0.45 + Math.random() * 0.65,
        speedX: -0.2 + Math.random() * 0.4,
        angle: Math.random() * Math.PI * 2,
        spin: -0.015 + Math.random() * 0.03,
        swayOffset: Math.random() * Math.PI * 2,
        swaySpeed: 0.012 + Math.random() * 0.015,
        flipPhase: Math.random() * Math.PI * 2,
        flipSpeed: 0.02 + Math.random() * 0.02,
        type,
        primaryColor: palette.primary,
        secondaryColor: palette.secondary,
      };
    };

    const items: FallingItem[] = Array.from({ length: 26 }, () => createItem(true));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const item of items) {
        item.y += item.speedY;
        item.swayOffset += item.swaySpeed;
        item.x += item.speedX + Math.sin(item.swayOffset) * 0.55;
        item.angle += item.spin;
        item.flipPhase += item.flipSpeed;

        if (item.y > canvas.height + 30) {
          Object.assign(item, createItem(false));
        }

        ctx.save();
        ctx.translate(item.x, item.y);
        ctx.rotate(item.angle);

        // Gentle 3D flutter effect for rose petals
        if (item.type === 'rose-petal') {
          const flutter = 0.72 + Math.abs(Math.sin(item.flipPhase)) * 0.28;
          ctx.scale(flutter, 1);
          drawRosePetal(ctx, item);
        } else if (item.type === 'blossom') {
          drawBlossomFlower(ctx, item);
        } else {
          drawMarigoldFlower(ctx, item);
        }

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-10" />;
};
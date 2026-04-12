"use client";

import { useEffect, useRef } from "react";

interface Pixel {
  x: number;
  y: number;
  size: number;
  speed: number;
  color: string;
  alpha: number;
  delay: number;
}

const COLORS = ["#ffffff", "#444444", "#111111"];

interface PixelCanvasProps {
  count?: number;
  speedMultiplier?: number;
}

export default function PixelCanvas({
  count = 280,
  speedMultiplier = 1,
}: PixelCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = window.innerWidth;
    const H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;

    const PIXEL_SIZE = 14;
    const GAP = 4;
    const STEP = PIXEL_SIZE + GAP;
    const COLS = Math.ceil(W / STEP) + 1;

    const MAX_DELAY = Math.round(20 / speedMultiplier);

    const pixels: Pixel[] = [];

    for (let i = 0; i < count; i++) {
      const col = Math.floor(Math.random() * COLS);
      pixels.push({
        x: col * STEP,
        y: -(Math.random() * H * 1.2),
        size: PIXEL_SIZE,
        speed: (Math.random() * 14 + 20) * speedMultiplier,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        alpha: Math.random() * 0.5 + 0.5,
        delay: Math.floor(Math.random() * MAX_DELAY),
      });
    }

    let frame = 0;
    let animId: number;

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      let alive = false;

      for (const p of pixels) {
        if (frame < p.delay) {
          alive = true;
          continue;
        }

        p.y += p.speed;

        if (p.y > H * 0.8) {
          const fadeZone = H * 0.2;
          p.alpha = Math.max(0, 1 - (p.y - H * 0.8) / fadeZone) * (Math.random() * 0.5 + 0.5);
        }

        if (p.alpha <= 0) continue;
        if (p.y < H + p.size) alive = true;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
        ctx.restore();
      }

      frame++;
      if (alive) animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animId);
  }, [count, speedMultiplier]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
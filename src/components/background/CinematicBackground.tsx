"use client";

import { useEffect, useRef } from "react";
import { BRAND } from "@/lib/theme";

function drawChartLine(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  time: number,
  offset: number,
  amplitude: number,
  color: string,
  yBase: number,
) {
  ctx.beginPath();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.5;
  ctx.globalAlpha = 0.35;

  for (let x = 0; x <= w; x += 3) {
    const t = x / w;
    const y =
      yBase +
      Math.sin(t * 6 + time * 0.4 + offset) * amplitude * 0.4 +
      Math.sin(t * 3 + time * 0.25 + offset * 2) * amplitude * 0.6 +
      (t - 0.5) * amplitude * 0.3;
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.globalAlpha = 1;
}

export function CinematicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random(),
      y: Math.random(),
      speed: 0.0002 + Math.random() * 0.0004,
      size: Math.random() * 2 + 0.5,
      opacity: Math.random() * 0.4 + 0.1,
    }));

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      particles.forEach((p) => {
        p.y -= p.speed;
        if (p.y < 0) p.y = 1;
        ctx.beginPath();
        ctx.arc(p.x * w, p.y * h, p.size, 0, Math.PI * 2);
        ctx.fillStyle = BRAND.tealBright;
        ctx.globalAlpha = p.opacity;
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      drawChartLine(ctx, w, h, time, 0, 80, BRAND.tealBright, h * 0.55);
      drawChartLine(ctx, w, h, time, 2, 60, BRAND.teal, h * 0.62);
      drawChartLine(ctx, w, h, time, 4, 45, BRAND.tealGlow, h * 0.48);

      time += 1;
      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-black">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      <div className="pointer-events-none absolute inset-0">
        <div className="glow-orb animate-aurora absolute left-1/4 top-0 h-150 w-150 -translate-x-1/2 rounded-full bg-primary/20" />
        <div
          className="glow-orb animate-aurora absolute bottom-0 right-1/4 h-125 w-125 rounded-full bg-accent/10"
          style={{ animationDelay: "-6s" }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,black_75%)]" />
        <div className="absolute inset-0 bg-linear-to-b from-black/30 via-transparent to-black" />
      </div>
    </div>
  );
}

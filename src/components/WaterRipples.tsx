"use client";

import { useEffect, useRef } from "react";

type Drop = { x: number; y: number; born: number; strength: number };

const LIFE = 1600;

export default function WaterRipples({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const drops: Drop[] = [];
    let raf = 0;
    let lastSpawn = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i];
        const age = (now - d.born) / LIFE;
        if (age >= 1) {
          drops.splice(i, 1);
          continue;
        }
        for (let ring = 0; ring < 2; ring++) {
          const a = age - ring * 0.18;
          if (a <= 0) continue;
          const r = 6 + a * 90 * d.strength;
          ctx.beginPath();
          ctx.ellipse(d.x, d.y, r, r * 0.55, 0, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(30, 111, 217, ${0.28 * (1 - a) * d.strength})`;
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }
      }
      raf = drops.length ? requestAnimationFrame(draw) : 0;
    };

    const spawn = (x: number, y: number, strength: number) => {
      drops.push({ x, y, born: performance.now(), strength });
      if (!raf) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastSpawn < 90) return;
      lastSpawn = now;
      const rect = host.getBoundingClientRect();
      spawn(e.clientX - rect.left, e.clientY - rect.top, 0.6);
    };

    const onDown = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      spawn(e.clientX - rect.left, e.clientY - rect.top, 1.3);
    };

    const ambient = window.setInterval(() => {
      const { width, height } = host.getBoundingClientRect();
      spawn(width * (0.1 + Math.random() * 0.8), height * (0.62 + Math.random() * 0.3), 0.8);
    }, 2600);

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerdown", onDown);

    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(ambient);
      ro.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return <canvas ref={canvasRef} className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden />;
}

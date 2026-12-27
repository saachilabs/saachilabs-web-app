"use client";

import { useCallback, useState, type MouseEvent, type ReactNode } from "react";

type RippleItem = { id: number; x: number; y: number; size: number };

export function useRipple() {
  const [ripples, setRipples] = useState<RippleItem[]>([]);

  const onPointerDown = useCallback((e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2.2;
    const item = { id: Date.now() + Math.random(), x: e.clientX - rect.left, y: e.clientY - rect.top, size };
    setRipples((r) => [...r, item]);
    setTimeout(() => setRipples((r) => r.filter((i) => i.id !== item.id)), 750);
  }, []);

  const onMouseMove = useCallback((e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
  }, []);

  const layer = ripples.map((r) => (
    <span key={r.id} className="ripple-dot" style={{ left: r.x, top: r.y, width: r.size, height: r.size }} />
  ));

  return { onPointerDown, onMouseMove, layer };
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "light";
  className?: string;
};

const variants = {
  primary: "bg-lake text-white shadow-lg shadow-lake/25 hover:bg-[#185fbd]",
  ghost: "bg-white/70 text-navy ring-1 ring-navy/10 hover:ring-lake/40 backdrop-blur",
  light: "bg-white text-navy hover:bg-foam",
};

export function RippleButton({ href, children, variant = "primary", className = "" }: ButtonProps) {
  const { onPointerDown, layer } = useRipple();
  return (
    <a
      href={href}
      onMouseDown={onPointerDown}
      className={`relative inline-flex items-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${variants[variant]} ${className}`}
    >
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      {layer}
    </a>
  );
}

export function RippleCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const { onPointerDown, onMouseMove, layer } = useRipple();
  return (
    <div
      onMouseDown={onPointerDown}
      onMouseMove={onMouseMove}
      className={`ripple-surface group relative overflow-hidden rounded-2xl border border-navy/[0.07] bg-white p-7 shadow-[0_1px_2px_rgba(11,37,69,0.04)] transition-all duration-500 hover:-translate-y-1 hover:border-aqua/50 hover:shadow-[0_20px_45px_-20px_rgba(30,111,217,0.35)] ${className}`}
    >
      <div className="relative z-10">{children}</div>
      {layer}
    </div>
  );
}

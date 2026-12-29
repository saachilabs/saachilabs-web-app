"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

type Geometry = { width: number; height: number; d: string; nodes: { x: number; y: number }[] };

function buildPath(width: number, height: number, sections: { top: number; bottom: number }[]): Geometry {
  const gutter = Math.max(18, ((width - 1280) / 2 + 24) / 2);
  const sides = sections.map((_, i) => (i % 2 === 0 ? gutter : width - gutter));
  let d = `M ${width / 2} 0`;
  let cx = width / 2;
  let cy = 0;
  const nodes: { x: number; y: number }[] = [];

  sections.forEach((s, i) => {
    const x = sides[i];
    const enterY = s.top + 110;
    const exitY = Math.max(enterY + 40, s.bottom - 110);
    const mid = (cy + enterY) / 2;
    d += ` C ${cx} ${mid} ${x} ${mid} ${x} ${enterY}`;
    nodes.push({ x, y: enterY });
    const span = exitY - enterY;
    const steps = Math.max(1, Math.round(span / 220));
    for (let k = 1; k <= steps; k++) {
      const y = enterY + (span * k) / steps;
      const wiggle = (k % 2 ? 1 : -1) * 10;
      d += ` S ${x + wiggle} ${y - span / steps / 2} ${x} ${y}`;
    }
    cx = x;
    cy = exitY;
  });

  const mid = (cy + height) / 2;
  d += ` C ${cx} ${mid} ${width / 2} ${mid} ${width / 2} ${height}`;
  return { width, height, d, nodes };
}

export default function StreamLine({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [geo, setGeo] = useState<Geometry | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end end"] });
  const reduce = useReducedMotion();
  const progress = useSpring(scrollYProgress, { stiffness: 70, damping: 22, mass: 0.6 });
  const offset = useTransform(progress, (v) => `${Math.min(100, Math.max(0, v * 100))}%`);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const rect = el.getBoundingClientRect();
      const sections = Array.from(el.querySelectorAll<HTMLElement>("[data-stream]")).map((s) => ({
        top: s.offsetTop,
        bottom: s.offsetTop + s.offsetHeight,
      }));
      setGeo(buildPath(rect.width, el.scrollHeight, sections));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative">
      {children}
      {geo && (
        <div className="pointer-events-none absolute inset-0 z-20 hidden lg:block" aria-hidden>
          <svg width={geo.width} height={geo.height} className="absolute inset-0">
            <defs>
              <linearGradient id="stream-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#5bc0eb" />
                <stop offset="0.5" stopColor="#1e6fd9" />
                <stop offset="1" stopColor="#5bc0eb" />
              </linearGradient>
            </defs>
            <path d={geo.d} fill="none" stroke="#1e6fd9" strokeOpacity="0.1" strokeWidth="2" strokeDasharray="2 8" strokeLinecap="round" />
            <motion.path
              d={geo.d}
              fill="none"
              stroke="url(#stream-grad)"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ pathLength: reduce ? 1 : progress }}
            />
            {geo.nodes.map((n, i) => (
              <g key={i}>
                <circle cx={n.x} cy={n.y} r="9" fill="#5bc0eb" fillOpacity="0.15" />
                <circle cx={n.x} cy={n.y} r="4" fill="#ffffff" stroke="#1e6fd9" strokeWidth="2" />
              </g>
            ))}
          </svg>
          {!reduce && <motion.div
            className="absolute left-0 top-0 h-3.5 w-3.5 rounded-full bg-aqua shadow-[0_0_0_6px_rgba(91,192,235,0.25),0_0_24px_6px_rgba(30,111,217,0.45)]"
            style={{ offsetPath: `path("${geo.d}")`, offsetDistance: offset, offsetRotate: "0deg" }}
          />}
        </div>
      )}
    </div>
  );
}

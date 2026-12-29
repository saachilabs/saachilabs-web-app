"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SwanLogo from "./SwanLogo";
import WaterRipples from "./WaterRipples";
import { RippleButton } from "./Ripple";

const SURFACE = [
  { d: "M0 30 C 150 60 350 0 600 30 C 850 60 1050 0 1200 30 L1200 200 L0 200Z", fill: "#cfe7f7", dur: 34 },
  { d: "M0 50 C 200 20 400 80 600 50 C 800 20 1000 80 1200 50 L1200 200 L0 200Z", fill: "#a9d6f2", dur: 24 },
  { d: "M0 80 C 150 110 350 50 600 80 C 850 110 1050 50 1200 80 L1200 200 L0 200Z", fill: "#ffffff", dur: 16 },
];

function Wake() {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 260 80" className="absolute left-[86%] top-[72%] w-[150px] -translate-y-1/2 sm:w-[260px]" aria-hidden>
      <defs>
        <linearGradient id="wake-fade" x1="0" x2="1">
          <stop offset="0" stopColor="#1e6fd9" stopOpacity="0.55" />
          <stop offset="1" stopColor="#5bc0eb" stopOpacity="0" />
        </linearGradient>
      </defs>
      {["M0 40 C 60 36 140 20 260 4", "M0 40 C 60 44 140 60 260 76", "M10 40 C 80 40 170 38 240 40"].map((d, i) => (
        <motion.path
          key={i}
          d={d}
          fill="none"
          stroke="url(#wake-fade)"
          strokeWidth={i === 2 ? 1 : 1.6}
          strokeLinecap="round"
          strokeDasharray={i === 2 ? "3 9" : undefined}
          initial={reduce ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.4, delay: 0.4 + i * 0.15, ease: "easeOut" }}
        />
      ))}
    </svg>
  );
}

function WakeUnderline() {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 400 24" preserveAspectRatio="none" className="absolute -bottom-3 left-0 h-4 w-full" aria-hidden>
      <defs>
        <linearGradient id="wake-grad" x1="0" x2="1">
          <stop offset="0" stopColor="#1e6fd9" />
          <stop offset="1" stopColor="#5bc0eb" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <motion.path
        d="M2 14 C 50 4 90 22 140 12 S 230 4 280 12 S 360 20 398 10"
        fill="none"
        stroke="url(#wake-grad)"
        strokeWidth="4"
        strokeLinecap="round"
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.6, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section id="top" className="relative overflow-hidden bg-gradient-to-b from-white via-mist to-foam pt-28 sm:pt-32 md:pt-40">
      <WaterRipples />
      <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-aqua/15 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 top-40 h-[380px] w-[380px] rounded-full bg-lake/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:gap-12 lg:grid-cols-[1.1fr_1fr]">
        <motion.div
          data-reveal
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-lake/15 bg-white/70 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] sm:px-4 sm:text-xs sm:tracking-[0.18em] text-lake backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-aqua" /> IT products &amp; services for growing firms
          </span>
          <h1 className="mt-7 text-4xl font-extrabold leading-[1.08] tracking-tight text-navy sm:text-5xl lg:text-6xl">
            Graceful on the surface.
            <br />
            <span className="relative inline-block text-lake">
              Engineered underneath.
              <WakeUnderline />
            </span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-navy/70">
            Saachi Labs designs, builds and runs the software your business depends on — so your teams and
            customers only ever see a calm, effortless experience.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <RippleButton href="#contact">
              Start a project <ArrowRight className="h-4 w-4" />
            </RippleButton>
            <RippleButton href="#services" variant="ghost">
              Explore services
            </RippleButton>
          </div>
        </motion.div>

        <div className="relative -mt-4 h-[240px] sm:h-[340px] lg:mt-0 lg:h-[400px]">
          <div className="absolute left-1/2 top-[62%] h-24 w-[90%] -translate-x-1/2 rounded-[100%] bg-lake/10 blur-2xl" />
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="absolute left-[38%] top-[62%] h-16 w-56 -translate-x-1/2 -translate-y-1/2 rounded-[100%] border border-lake/25"
              initial={{ scale: 0.4, opacity: 0 }}
              animate={reduce ? { opacity: 0.4, scale: 1 } : { scale: [0.4, 1.6], opacity: [0.6, 0] }}
              transition={{ duration: 4.5, delay: 1.2 + i * 1.5, repeat: reduce ? 0 : Infinity, ease: "easeOut" }}
            />
          ))}
          <motion.div
            data-reveal
            className="absolute left-[38%] top-[62%] -translate-x-1/2 -translate-y-[80%]"
            initial={{ x: 220, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 2.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Wake />
            <motion.div
              className="relative"
              animate={reduce ? undefined : { y: [0, -5, 0], rotate: [0, -1.2, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <SwanLogo className="h-32 w-32 text-navy drop-shadow-[0_18px_25px_rgba(11,37,69,0.18)] sm:h-52 sm:w-52" />
              <SwanLogo className="pointer-events-none absolute left-0 top-[-21%] h-32 w-32 origin-bottom scale-y-[-0.45] text-lake opacity-[0.12] blur-[1.5px] sm:h-52 sm:w-52" title="" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="relative mt-6 h-28 overflow-hidden md:h-40" aria-hidden>
        {SURFACE.map((w, i) => (
          <div
            key={i}
            className="wave-drift absolute inset-0 flex w-[200%]"
            style={{ animationDuration: `${w.dur}s`, animationDirection: i === 1 ? "reverse" : "normal" }}
          >
            {[0, 1].map((k) => (
              <svg key={k} viewBox="0 0 1200 200" preserveAspectRatio="none" className="h-full w-1/2">
                <path d={w.d} fill={w.fill} />
              </svg>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

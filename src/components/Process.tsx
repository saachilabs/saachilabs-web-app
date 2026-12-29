"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Search, PenTool, Hammer, Rocket, LifeBuoy } from "lucide-react";
import Reveal, { SectionHeading } from "./Reveal";

const RIVER = "M0 100 C 50 30 150 30 200 100 S 350 170 400 100 S 550 30 600 100 S 750 170 800 100 S 950 30 1000 100";

const STAGES = [
  { icon: Search, title: "Discover", body: "Understand goals, users and constraints." },
  { icon: PenTool, title: "Design", body: "Shape the experience and architecture." },
  { icon: Hammer, title: "Build", body: "Ship in short, visible iterations." },
  { icon: Rocket, title: "Deploy", body: "Launch smoothly with zero drama." },
  { icon: LifeBuoy, title: "Support", body: "Monitor, maintain and keep improving." },
];

const NODE_Y = [47.5, 152.5, 47.5, 152.5, 47.5];

export default function Process() {
  const reduce = useReducedMotion();
  return (
    <section id="process" data-stream className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="How we work"
          title="A process that flows like a river"
          body="Clear stages, steady momentum and no rapids — you always know where your project is headed."
        />

        <div className="relative mt-32 mb-16 hidden aspect-[5/1] lg:block">
          <svg viewBox="0 0 1000 200" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
            <defs>
              <linearGradient id="river-grad" x1="0" x2="1">
                <stop offset="0" stopColor="#5bc0eb" />
                <stop offset="1" stopColor="#1e6fd9" />
              </linearGradient>
            </defs>
            <path d={RIVER} fill="none" stroke="#e8f3fb" strokeWidth="34" strokeLinecap="round" />
            <motion.path
              d={RIVER}
              fill="none"
              stroke="url(#river-grad)"
              strokeWidth="5"
              strokeLinecap="round"
              initial={reduce ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 2.4, ease: "easeInOut" }}
            />
            <path d={RIVER} fill="none" stroke="#ffffff" strokeOpacity="0.8" strokeWidth="1.5" strokeDasharray="6 14" className="wave-drift" />
          </svg>
          {STAGES.map((s, i) => {
            const above = NODE_Y[i] < 100;
            return (
              <motion.div
                data-reveal
                key={s.title}
                className="absolute w-44 -translate-x-1/2"
                style={{ left: `${10 + i * 20}%`, top: `${NODE_Y[i] / 2}%` }}
                initial={{ opacity: 0, y: above ? -12 : 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-120px" }}
                transition={{ duration: 0.7, delay: 0.4 + i * 0.35 }}
              >
                <div className="relative flex flex-col items-center text-center">
                  <div className="z-10 -translate-y-1/2 flex h-14 w-14 items-center justify-center rounded-full bg-white text-lake shadow-[0_8px_24px_-8px_rgba(30,111,217,0.5)] ring-4 ring-foam">
                    <s.icon className="h-6 w-6" />
                  </div>
                  <div className={`absolute w-44 ${above ? "bottom-[calc(100%+40px)]" : "top-[40px]"}`}>
                    <p className="text-xs font-bold uppercase tracking-[0.15em] text-aqua">0{i + 1}</p>
                    <h3 className="mt-1 text-lg font-bold text-navy">{s.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-navy/60">{s.body}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <ol className="relative mt-14 space-y-8 border-l-2 border-dashed border-aqua/50 pl-8 lg:hidden">
          {STAGES.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.05}>
              <li className="relative">
                <span className="absolute -left-[45px] flex h-8 w-8 items-center justify-center rounded-full bg-white text-lake ring-4 ring-foam">
                  <s.icon className="h-4 w-4" />
                </span>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-aqua">0{i + 1}</p>
                <h3 className="text-lg font-bold text-navy">{s.title}</h3>
                <p className="text-sm text-navy/60">{s.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

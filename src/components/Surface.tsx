import { Sparkles, Clock, MessageCircle, Layers, TestTube2, Lock } from "lucide-react";
import Reveal, { SectionHeading } from "./Reveal";
import SwanLogo from "./SwanLogo";
import WaveDivider from "./WaveDivider";

const ABOVE = [
  { icon: Sparkles, title: "Effortless experiences", body: "Interfaces your customers enjoy using." },
  { icon: Clock, title: "On-time delivery", body: "Predictable timelines and honest updates." },
  { icon: MessageCircle, title: "One calm point of contact", body: "A partner who speaks business, not jargon." },
];

const BELOW = [
  { icon: Layers, title: "Solid architecture", body: "Scalable foundations designed for change." },
  { icon: TestTube2, title: "Automated testing", body: "Quality checks on every single release." },
  { icon: Lock, title: "Security by default", body: "Best practices baked in from day one." },
];

function Item({ icon: Icon, title, body, light }: { icon: typeof Sparkles; title: string; body: string; light?: boolean }) {
  return (
    <div className="flex gap-4">
      <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${light ? "bg-white/10 text-aqua ring-1 ring-white/15" : "bg-foam text-lake"}`}>
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <h3 className={`font-bold ${light ? "text-white" : "text-navy"}`}>{title}</h3>
        <p className={`mt-1 text-sm leading-relaxed ${light ? "text-white/65" : "text-navy/60"}`}>{body}</p>
      </div>
    </div>
  );
}

export default function Surface() {
  return (
    <section id="why" data-stream className="relative">
      <div className="bg-mist pb-16 pt-24 md:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Why Saachi Labs"
            title="Like a swan: calm above, powerful below"
            body="What you see is a smooth, stress-free partnership. What makes it possible is serious engineering beneath the surface."
          />
          <p className="mt-12 text-xs font-semibold uppercase tracking-[0.2em] text-navy/45">Above the surface</p>
          <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {ABOVE.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.08}>
                <Item {...a} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <div className="relative">
        <WaveDivider top="#f5f9fc" bottom="#0b2545" />
        <SwanLogo className="absolute bottom-[38%] left-1/2 h-16 w-16 -translate-x-1/2 text-navy md:h-20 md:w-20" />
      </div>

      <div className="bg-gradient-to-b from-navy to-[#0e3a6b] pb-24 pt-12 md:pb-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-aqua/80">Below the surface</p>
          <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {BELOW.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.08}>
                <Item {...b} light />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

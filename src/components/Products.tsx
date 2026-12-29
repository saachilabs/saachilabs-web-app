import { Bell } from "lucide-react";
import { RippleButton } from "./Ripple";
import Reveal, { SectionHeading } from "./Reveal";
import SwanLogo from "./SwanLogo";

export default function Products() {
  return (
    <section id="products" data-stream className="bg-mist py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Products" title="Something new is taking shape" />
        <Reveal delay={0.1}>
          <div className="relative mt-12 overflow-hidden rounded-3xl border border-navy/[0.07] bg-white px-8 py-16 text-center shadow-[0_20px_45px_-25px_rgba(30,111,217,0.35)] md:py-20">
            <div className="pointer-events-none absolute -bottom-24 left-1/2 h-48 w-[80%] -translate-x-1/2 rounded-[100%] bg-aqua/20 blur-3xl" />
            <SwanLogo className="relative mx-auto h-16 w-16 text-navy" />
            <span className="relative mt-6 inline-flex items-center gap-2 rounded-full bg-foam px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-lake">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-aqua" /> Coming soon
            </span>
            <p className="relative mx-auto mt-5 max-w-xl text-lg leading-relaxed text-navy/65">
              We&apos;re building our first Saachi Labs products. Be the first to hear when they launch.
            </p>
            <div className="relative mt-8 flex justify-center">
              <RippleButton href="mailto:hello@saachilabs.com?subject=Notify%20me%20about%20Saachi%20Labs%20products">
                <Bell className="h-4 w-4" /> Notify me
              </RippleButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

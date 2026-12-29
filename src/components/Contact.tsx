import { ArrowRight, Mail } from "lucide-react";
import { RippleButton } from "./Ripple";
import Reveal from "./Reveal";
import SwanLogo from "./SwanLogo";

export default function Contact() {
  return (
    <>
      <section id="contact" className="relative overflow-hidden bg-[#0e3a6b] py-24 text-center md:py-32">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-lake/30 blur-3xl" />
        <Reveal className="relative mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">Let&apos;s make your IT flow.</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/70">
            Tell us where you want to go. We&apos;ll map the current and handle what&apos;s beneath the surface.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <RippleButton href="mailto:hello@saachilabs.com" variant="light">
              <Mail className="h-4 w-4" /> hello@saachilabs.com
            </RippleButton>
            <RippleButton href="mailto:hello@saachilabs.com?subject=Discovery%20call" className="!bg-aqua !text-navy">
              Book a discovery call <ArrowRight className="h-4 w-4" />
            </RippleButton>
          </div>
        </Reveal>
      </section>
      <footer className="bg-navy py-10 text-white/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center text-sm sm:px-6 md:flex-row md:text-left">
          <div className="flex items-center gap-2 text-white">
            <SwanLogo className="h-7 w-7" />
            <span className="font-bold">Saachi Labs</span>
          </div>
          <p>© {new Date().getFullYear()} Saachi Labs. Graceful on the surface. Engineered underneath.</p>
        </div>
      </footer>
    </>
  );
}

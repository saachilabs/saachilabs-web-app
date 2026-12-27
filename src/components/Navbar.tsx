"use client";

import { useEffect, useState } from "react";
import SwanLogo from "./SwanLogo";
import { RippleButton } from "./Ripple";

const links = [
  { href: "#services", label: "Services" },
  { href: "#products", label: "Products" },
  { href: "#process", label: "Process" },
  { href: "#why", label: "Why Saachi" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-white/80 shadow-[0_1px_0_rgba(11,37,69,0.06)] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2.5 text-navy">
          <SwanLogo className="h-9 w-9" />
          <span className="text-lg font-bold tracking-tight">
            Saachi <span className="font-medium text-lake">Labs</span>
          </span>
        </a>
        <ul className="hidden items-center gap-9 text-sm font-medium text-navy/75 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="group relative py-1 transition-colors hover:text-navy">
                {l.label}
                <span className="absolute -bottom-0.5 left-0 h-[2px] w-full origin-left scale-x-0 rounded-full bg-gradient-to-r from-lake to-aqua transition-transform duration-500 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>
        <RippleButton href="#contact" className="!px-5 !py-2.5">
          Let&apos;s talk
        </RippleButton>
      </nav>
    </header>
  );
}

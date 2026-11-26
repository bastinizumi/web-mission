import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { spatialState } from '../../utils/spatialState';

const SERVICES_COL = [
  { label: 'UI/UX Design', idx: 0 },
  { label: 'Website Development', idx: 1 },
  { label: 'Digital Marketing & SEO', idx: 2 },
  { label: 'Web & Mobile Apps', idx: 3 },
  { label: '3D Visualization', idx: 4 },
  { label: 'Branding & Cloud', idx: 5 },
];

const COMPANY_COL = [
  { label: 'Home', href: '#home' },
  { label: 'Case Studies', href: '#projects' },
  { label: 'Our Story', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const CONNECT_COL = [
  { label: 'WhatsApp Studio', href: 'https://wa.me/9186376623600', external: true },
  { label: 'Instagram', href: 'https://instagram.com', external: true },
  { label: 'LinkedIn', href: 'https://linkedin.com', external: true },
  { label: 'GitHub', href: 'https://github.com/bastinizumi/web-mission', external: true },
];

function getChennaiTimeFormatted() {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return '03:54:46 PM';
  }
}

export default function Footer() {
  const [chennaiTime, setChennaiTime] = useState(getChennaiTimeFormatted);

  useEffect(() => {
    const id = setInterval(() => {
      setChennaiTime(getChennaiTimeFormatted());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const [timeDigits, period] = chennaiTime.split(' ');

  const scrollToSection = (href) => {
    const el = document.querySelector(href);
    if (el) {
      if (window.__lenis) window.__lenis.scrollTo(el, { duration: 1.1 });
      else el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative z-10 w-full text-white pt-16 sm:pt-24 pb-12 px-5 sm:px-10 lg:px-16 overflow-hidden">
      <div className="mx-auto max-w-[1380px] w-full">
        {/* ================= 1. DRAMATIC FINALE BAND: "Let's Create Something That Matters" (Matches Video 00:52 - 00:56) ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-20 sm:pb-28 border-b border-white/[0.08]">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight text-white leading-[1.08]">
              Let&apos;s Create Something
              <span className="block mt-1 font-semibold italic bg-gradient-to-r from-[#fff2be] via-[#e2b755] to-[#d4af37] bg-clip-text text-transparent">
                That Matters
              </span>
            </h2>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('#contact')}
                className="rounded-full border border-[#d4af37]/50 bg-[#d4af37]/15 px-6 py-2.5 font-sans text-xs sm:text-sm font-medium text-[#fce89f] hover:bg-[#d4af37]/25 transition-all cursor-pointer"
              >
                Start a Project
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('#projects')}
                className="inline-flex items-center gap-2 font-sans text-xs sm:text-sm font-medium text-slate-300 hover:text-white transition-colors cursor-pointer group"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Right: 24K Gold Orbital Spatial Explorer Emblem Sculpture */}
          <div className="lg:col-span-5 flex items-center justify-center lg:justify-end">
            <div className="relative h-56 w-56 sm:h-64 sm:w-64 flex items-center justify-center select-none pointer-events-none">
              {/* Outer Ambient 24K Halo */}
              <div className="absolute inset-4 rounded-full bg-[#d4af37]/[0.12] blur-3xl" />

              {/* Gyroscopic Golden Orbital Rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-3 rounded-full border border-[#d4af37]/30 border-dashed"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                style={{ transform: 'rotateX(62deg)' }}
                className="absolute inset-8 rounded-full border border-[#fce89f]/40 shadow-[0_0_20px_rgba(212,175,55,0.2)]"
              />

              {/* Subtle Golden Orbit Tether */}
              <svg
                viewBox="0 0 240 240"
                className="absolute inset-0 h-full w-full opacity-55"
                aria-hidden="true"
              >
                <path
                  d="M -20,165 C 60,185 110,130 165,95 C 200,72 225,55 255,40"
                  fill="none"
                  stroke="url(#wm-tether-grad)"
                  strokeWidth="1.2"
                />
                <defs>
                  <linearGradient id="wm-tether-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#d4af37" stopOpacity="0" />
                    <stop offset="50%" stopColor="#fce89f" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#d4af37" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Floating Web Mission 24K Gold Crest Centerpiece */}
              <motion.div
                animate={{ y: [-7, 7, -7] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center rounded-full border border-[#fce89f]/45 bg-gradient-to-b from-[#17130a] to-[#060709] p-5 shadow-[0_0_45px_rgba(212,175,55,0.28)]"
              >
                <img
                  src="/images/web-mission-emblem-transparent.png"
                  alt="Web Mission 24K Gold Crest"
                  className="h-full w-full object-contain drop-shadow-[0_0_16px_rgba(252,232,159,0.7)]"
                />
              </motion.div>
            </div>
          </div>
        </div>

        {/* ================= 2. MAIN EDITORIAL FOOTER & GIANT LIVE CHENNAI CLOCK (Video 00:35 - 00:38!) ================= */}
        <div className="pt-14 sm:pt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          {/* Left Column: Brand Contact + Giant Live Ticking Digital Clock */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            <div className="space-y-2">
              <div className="flex items-center gap-3 mb-4">
                <img
                  src="/images/web-mission-emblem-transparent.png"
                  alt="Web Mission Emblem"
                  className="h-7 w-7 object-contain drop-shadow-[0_0_8px_rgba(212,175,55,0.6)]"
                />
                <span className="font-display text-sm font-bold tracking-[0.16em] text-white uppercase">
                  WEB MISSION
                </span>
              </div>

              <a
                href="mailto:hello@webmissions.in"
                className="block font-sans text-sm text-slate-300 hover:text-[#fce89f] transition-colors"
              >
                hello@webmissions.in
              </a>
              <a
                href="tel:+9186376623600"
                className="block font-sans text-sm text-slate-400 hover:text-[#fce89f] transition-colors"
              >
                +91 86376 623600 &bull; Chennai, India
              </a>
            </div>

            {/* Live Studio Location & Giant Monospace Clock (Exact Video 00:36 Signature!) */}
            <div className="pt-4">
              <span className="block font-mono text-[10px] tracking-[0.2em] text-slate-500 uppercase mb-2">
                Padi, Chennai HQ &bull; IST Time
              </span>
              <div className="flex items-baseline gap-2.5 tabular-nums select-none">
                <span className="font-display text-4xl sm:text-6xl font-light tracking-tight text-white">
                  {timeDigits}
                </span>
                <span className="font-mono text-xs sm:text-sm font-semibold text-[#e2b755] uppercase">
                  {period}
                </span>
              </div>
            </div>
          </div>

          {/* Right Columns: 3 Crisp Editorial Link Groups */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* Services */}
            <div>
              <span className="block font-mono text-[10px] tracking-[0.2em] text-slate-500 uppercase mb-4">
                Services
              </span>
              <ul className="space-y-2.5">
                {SERVICES_COL.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => {
                        if (spatialState.onJumpToService) {
                          spatialState.onJumpToService(item.idx);
                        } else {
                          scrollToSection('#services');
                        }
                      }}
                      className="font-sans text-xs sm:text-[13px] text-slate-400 hover:text-[#fce89f] transition-colors text-left cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <span className="block font-mono text-[10px] tracking-[0.2em] text-slate-500 uppercase mb-4">
                Company
              </span>
              <ul className="space-y-2.5">
                {COMPANY_COL.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.href);
                      }}
                      className="font-sans text-xs sm:text-[13px] text-slate-400 hover:text-[#fce89f] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect */}
            <div>
              <span className="block font-mono text-[10px] tracking-[0.2em] text-slate-500 uppercase mb-4">
                Connect
              </span>
              <ul className="space-y-2.5">
                {CONNECT_COL.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-sans text-xs sm:text-[13px] text-slate-400 hover:text-[#fce89f] transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-60" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* ================= 3. BOTTOM LEGAL BAR ================= */}
        <div className="mt-14 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[10px] text-slate-500">
          <span>
            Web Mission &copy; {new Date().getFullYear()}. All rights reserved. Pioneering since 2017.
          </span>
          <span className="text-slate-400">
            Empowering Businesses Online &bull; Chennai, Tamil Nadu
          </span>
        </div>
      </div>
    </footer>
  );
}

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function CtaWaveSection() {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      if (window.__lenis) window.__lenis.scrollTo(el, { duration: 1.1 });
      else el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      aria-label="Start Your Project"
      className="relative z-10 w-full py-12 sm:py-20 px-5 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-[1380px] w-full">
        {/* Dramatic Curved Liquid Gold Wave Frame (Matches Video 00:34 - 00:36!) */}
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#080a0f] min-h-[320px] sm:min-h-[390px] flex items-center p-8 sm:p-14 lg:p-20 shadow-[0_30px_90px_rgba(0,0,0,0.9)]">
          {/* Flowing 24K Champagne & Bullion Gold Liquid Aurora Wave */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 500"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
          >
            <defs>
              <radialGradient id="wm-wave-glow" cx="72%" cy="48%" r="60%">
                <stop offset="0%" stopColor="#fce89f" stopOpacity="0.48" />
                <stop offset="35%" stopColor="#d4af37" stopOpacity="0.28" />
                <stop offset="70%" stopColor="#936a32" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#080a0f" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="wm-ribbon-1" x1="0%" y1="50%" x2="100%" y2="20%">
                <stop offset="0%" stopColor="#080a0f" stopOpacity="0" />
                <stop offset="35%" stopColor="#936a32" stopOpacity="0.35" />
                <stop offset="68%" stopColor="#d4af37" stopOpacity="0.65" />
                <stop offset="92%" stopColor="#fce89f" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0.35" />
              </linearGradient>
              <linearGradient id="wm-ribbon-2" x1="10%" y1="80%" x2="100%" y2="10%">
                <stop offset="0%" stopColor="#080a0f" stopOpacity="0" />
                <stop offset="45%" stopColor="#b8860b" stopOpacity="0.25" />
                <stop offset="80%" stopColor="#e2b755" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#fce89f" stopOpacity="0.4" />
              </linearGradient>
              <filter id="wm-wave-blur" x="-15%" y="-15%" width="130%" height="130%">
                <feGaussianBlur stdDeviation="24" />
              </filter>
            </defs>

            <rect width="1200" height="500" fill="url(#wm-wave-glow)" />

            <path
              d="M -100,420 C 260,440 460,120 790,190 C 980,230 1090,80 1280,20 L 1280,500 Z"
              fill="url(#wm-ribbon-1)"
              filter="url(#wm-wave-blur)"
            />
            <path
              d="M 100,500 C 420,420 560,210 860,250 C 1030,275 1120,160 1260,110 L 1260,500 Z"
              fill="url(#wm-ribbon-2)"
              filter="url(#wm-wave-blur)"
            />
          </svg>

          {/* Left Crisp Display Narrative & Button */}
          <div className="relative z-10 max-w-xl">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-white leading-[1.12]">
              We turn bold ideas into{' '}
              <span className="block mt-1 font-semibold bg-gradient-to-r from-[#fff2be] via-[#e2b755] to-[#d4af37] bg-clip-text text-transparent">
                powerful digital realities.
              </span>
            </h2>

            <motion.button
              type="button"
              onClick={scrollToContact}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-xl px-6 py-3 font-sans text-xs sm:text-sm font-medium text-white shadow-[0_8px_30px_rgba(0,0,0,0.6)] transition-all hover:border-[#fce89f]/70 hover:bg-[#d4af37]/20 hover:text-[#fce89f] cursor-pointer group"
            >
              <span>Let&apos;s work together</span>
              <ArrowRight className="h-4 w-4 text-[#fce89f] transition-transform group-hover:translate-x-1" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}

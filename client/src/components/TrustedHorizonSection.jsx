import React from 'react';
import {
  Boxes,
  Code2,
  Cpu,
  Globe2,
  Layers,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';

const ECOSYSTEM_PARTNERS = [
  { name: 'Enerjoy Solar', icon: Zap },
  { name: 'SS Constructions', icon: Layers },
  { name: 'Keystone IAS', icon: Globe2 },
  { name: 'Twinstone Spatial', icon: Boxes },
  { name: 'Balaji B2B', icon: Cpu },
  { name: 'Sri Annapurani', icon: Sparkles },
  { name: 'RB Gaming', icon: Terminal },
  { name: 'React & Three.js', icon: Code2 },
];

export default function TrustedHorizonSection() {
  return (
    <section
      aria-label="Trusted Clients and Technology Ecosystem"
      className="relative z-10 w-full text-white pt-20 sm:pt-28 pb-10 overflow-hidden select-none"
    >
      {/* Top Editorial Header */}
      <div className="relative z-20 mx-auto max-w-4xl px-5 text-center mb-10 sm:mb-14">
        <span className="block font-mono text-[10px] tracking-[0.25em] text-[#e2b755] uppercase mb-2">
          PARTNER ECOSYSTEM
        </span>
        <h2 className="font-display text-2xl sm:text-4xl font-normal tracking-tight text-white">
          Trusted by{' '}
          <span className="bg-gradient-to-r from-[#fff2be] via-[#e2b755] to-[#d4af37] bg-clip-text text-transparent font-medium">
            Visionary Brands
          </span>
        </h2>
        <p className="mt-2.5 font-sans text-sm sm:text-[15px] text-slate-200">
          Powering digital flagships and 3D experiences across Chennai, India, and global markets since 2017.
        </p>
      </div>

      {/* Glowing Planetary Curved Horizon Arc (Matches Video 00:32 - 00:34!) */}
      <div className="relative mx-auto w-full h-[180px] sm:h-[220px] flex items-center justify-center overflow-hidden">
        {/* Soft 24K Gold Horizon Halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 h-[900px] sm:h-[1300px] w-[160vw] min-w-[1100px] rounded-[100%] border-t border-[#d4af37]/45 bg-gradient-to-b from-[#d4af37]/[0.07] via-[#090b10]/90 to-[#040507] shadow-[0_-25px_80px_rgba(212,175,55,0.22)]"
        />

        {/* Smooth Scrolling Brand & Partner Strip Along the Horizon */}
        <div className="relative z-10 w-full mt-6">
          {/* Edge Fade Masks */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-40 z-20 bg-gradient-to-r from-[#040507] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-40 z-20 bg-gradient-to-l from-[#040507] to-transparent" />

          <div className="flex w-max items-center animate-tech-marquee hover:[animation-play-state:paused]">
            {[...ECOSYSTEM_PARTNERS, ...ECOSYSTEM_PARTNERS, ...ECOSYSTEM_PARTNERS].map(
              (item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={`${item.name}-${idx}`}
                    className="mx-6 sm:mx-10 flex items-center gap-2.5 text-slate-100 hover:text-[#fce89f] transition-colors"
                  >
                    <Icon className="h-4 w-4 text-[#d4af37]/80" />
                    <span className="font-display text-sm sm:text-base font-medium tracking-wide whitespace-nowrap">
                      {item.name}
                    </span>
                  </div>
                );
              }
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

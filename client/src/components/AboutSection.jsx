import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

// Clean stylized dot-matrix world continent coordinates (viewBox 100x50 grid)
const CONTINENT_ROWS = [
  { y: 10, spans: [[12, 26], [30, 35], [46, 56], [62, 82]] },
  { y: 13, spans: [[10, 29], [44, 58], [60, 86]] },
  { y: 16, spans: [[12, 27], [43, 60], [62, 88]] },
  { y: 19, spans: [[14, 25], [45, 57], [60, 85]] },
  { y: 22, spans: [[16, 23], [46, 55], [64, 80]] },
  { y: 25, spans: [[18, 22], [44, 56], [66, 77]] },
  { y: 28, spans: [[24, 31], [44, 54], [67, 74]] },
  { y: 31, spans: [[25, 34], [46, 54], [69, 73]] },
  { y: 34, spans: [[26, 33], [48, 53], [77, 85]] },
  { y: 37, spans: [[27, 32], [49, 52], [79, 87]] },
  { y: 40, spans: [[28, 30], [81, 86]] },
];

const HIGHLIGHTS = [
  {
    title: 'Design-First Innovation',
    metric: 'Since 2017',
    description:
      'Every product starts with Swiss typographic clarity, purposeful motion, and bespoke identity systems built in Chennai.',
  },
  {
    title: 'Engineering Excellence',
    metric: '300+ Platforms',
    description:
      'Production MERN, Next.js, and Three.js software architected for sub-0.8s load speed and 99.9% uptime velocity.',
  },
  {
    title: 'Real-World Impact',
    metric: '4.9★ Trust Rating',
    description:
      'From startups to industrial enterprises, we engineer high-converting funnels that drive measurable revenue growth.',
  },
];

const CORE_BELIEFS = [
  'Design first, always. — Every flagship starts with empathy, storytelling, and clear brand positioning.',
  '3D should amplify value, never distract. — Every particle, transition, and frame serves conversion.',
  'Innovation is only meaningful when it drives measurable business growth.',
  'We move fast — without ever cutting corners on code quality, SEO, or security integrity.',
];

export default function AboutSection() {
  const scrollTo = (selector) => {
    const el = document.querySelector(selector);
    if (el) {
      if (window.__lenis) window.__lenis.scrollTo(el, { duration: 1.1 });
      else el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="about"
      className="relative z-10 w-full text-white py-24 sm:py-36 px-5 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-[1380px] w-full space-y-24 sm:space-y-36">
        {/* ================= 1. EDITORIAL MANIFESTO INTRO (Matches Video 00:40 - 00:42) ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3 pt-2">
            <p className="font-mono text-[11px] tracking-[0.2em] text-slate-300 uppercase leading-relaxed">
              Companies build websites.
              <br />
              <span className="text-[#fce89f] font-semibold">Web Mission creates impact.</span>
            </p>
          </div>

          <div className="lg:col-span-9 max-w-3xl">
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-light tracking-tight text-white leading-[1.12]">
              We&apos;re a design-led digital studio turning complex challenges into{' '}
              <span className="bg-gradient-to-r from-[#fff2be] via-[#e2b755] to-[#d4af37] bg-clip-text text-transparent font-medium">
                measurable results.
              </span>
            </h2>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => scrollTo('#contact')}
                className="rounded-full border border-[#d4af37]/50 bg-[#d4af37]/15 px-5 py-2 font-sans text-xs font-medium text-[#fce89f] hover:bg-[#d4af37]/25 transition-colors cursor-pointer"
              >
                Partner With Us
              </button>

              <button
                type="button"
                onClick={() => scrollTo('#projects')}
                className="inline-flex items-center gap-2 font-sans text-xs font-medium text-slate-300 hover:text-[#fce89f] transition-colors cursor-pointer group"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>

        {/* ================= 2. OUR STORY + DOT-MATRIX WORLD MAP (Matches Video 00:43 - 00:45) ================= */}
        <div>
          <span className="block font-mono text-[10px] tracking-[0.25em] text-[#e2b755] uppercase mb-4">
            OUR STORY
          </span>
          <h3 className="font-display text-2xl sm:text-4xl lg:text-[2.6rem] font-normal tracking-tight text-white max-w-4xl leading-tight mb-12 sm:mb-16">
            Web Mission operates at the intersection of cutting-edge full-stack engineering and{' '}
            <span className="bg-gradient-to-r from-[#fff2be] via-[#e2b755] to-[#d4af37] bg-clip-text text-transparent font-medium">
              transformative 3D design.
            </span>
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Dot-Matrix World Constellation Map centered on Chennai HQ */}
            <div className="lg:col-span-7 relative rounded-3xl border border-white/[0.06] bg-[#07090d]/75 p-5 sm:p-8 overflow-hidden">
              <svg
                viewBox="0 0 100 50"
                className="w-full h-auto select-none"
                role="img"
                aria-label="Global Reach from Chennai HQ Map"
              >
                {/* Generate Dot Matrix Continent Lattice */}
                {CONTINENT_ROWS.map((row) =>
                  row.spans.flatMap(([start, end]) => {
                    const dots = [];
                    for (let x = start; x <= end; x += 2.2) {
                      const isNearChennai = Math.hypot(x - 69.5, row.y - 30.5) < 5.5;
                      dots.push(
                        <circle
                          key={`${row.y}-${x}`}
                          cx={x}
                          cy={row.y}
                          r={isNearChennai ? 0.55 : 0.36}
                          fill={isNearChennai ? '#d4af37' : '#334155'}
                          opacity={isNearChennai ? 0.85 : 0.45}
                        />
                      );
                    }
                    return dots;
                  })
                )}

                {/* Subtle Golden Curved Telemetry Arcs radiating from Chennai (69.5, 30.5) */}
                <path
                  d="M 69.5 30.5 Q 58 14 48 16"
                  fill="none"
                  stroke="#d4af37"
                  strokeWidth="0.22"
                  strokeDasharray="1 1"
                  opacity="0.5"
                />
                <path
                  d="M 69.5 30.5 Q 45 10 20 18"
                  fill="none"
                  stroke="#d4af37"
                  strokeWidth="0.22"
                  strokeDasharray="1 1"
                  opacity="0.4"
                />
                <path
                  d="M 69.5 30.5 Q 76 22 83 20"
                  fill="none"
                  stroke="#d4af37"
                  strokeWidth="0.22"
                  strokeDasharray="1 1"
                  opacity="0.45"
                />

                {/* Glowing Chennai HQ Beacon */}
                <circle cx="69.5" cy="30.5" r="3.2" fill="#d4af37" opacity="0.18">
                  <animate attributeName="r" values="1.6;4.2;1.6" dur="2.8s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.35;0.05;0.35" dur="2.8s" repeatCount="indefinite" />
                </circle>
                <circle cx="69.5" cy="30.5" r="0.95" fill="#fce89f" />
              </svg>

              <div className="mt-4 flex items-center justify-between text-xs font-mono text-slate-200 border-t border-white/[0.08] pt-3">
                <span className="flex items-center gap-2 text-[#fce89f]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#fce89f] animate-pulse" />
                  Chennai HQ &bull; 13.0827&deg; N, 80.2707&deg; E
                </span>
                <span className="hidden sm:inline text-slate-300 uppercase tracking-wider">
                  India &bull; Global Clients
                </span>
              </div>
            </div>

            {/* Right Story Narrative */}
            <div className="lg:col-span-5 space-y-6">
              <p className="font-sans text-sm sm:text-base text-slate-100 leading-relaxed">
                Founded in <strong className="text-white font-semibold">Chennai in 2017</strong> by builders, spatial designers, and full-stack engineers, <strong className="text-[#fce89f] font-semibold">Web Mission</strong> was created to make high-converting web platforms and 3D digital experiences accessible and deeply effective for ambitious businesses.
              </p>

              {/* Compact Studio Preview Strip */}
              <div className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#090b10] p-3.5">
                <img
                  src="/images/chennai-hq-lab.jpg"
                  alt="Web Mission Chennai Studio"
                  className="h-14 w-20 rounded-xl object-cover shrink-0 border border-white/10"
                />
                <div className="min-w-0">
                  <div className="font-display text-sm font-semibold text-white">
                    Chennai Digital Studio
                  </div>
                  <div className="font-mono text-[11px] text-slate-300 mt-0.5 truncate">
                    Padi, Chennai &bull; Est. 2017 &bull; Active Sprints
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= 3. KEY HIGHLIGHTS TRIO (Matches Video 00:46 + 24K Gold Highlight) ================= */}
        <div>
          <div className="text-center mb-12 sm:mb-14">
            <span className="block font-mono text-[10px] tracking-[0.25em] text-[#e2b755] uppercase mb-2">
              MILESTONES &amp; BENCHMARKS
            </span>
            <h3 className="font-display text-3xl sm:text-4xl font-normal tracking-tight text-white">
              Key{' '}
              <span className="bg-gradient-to-r from-[#fff2be] via-[#e2b755] to-[#d4af37] bg-clip-text text-transparent font-medium">
                Highlights
              </span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {HIGHLIGHTS.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="min-h-[240px] rounded-2xl border border-white/[0.08] bg-[#080a0f]/90 p-7 sm:p-8 flex flex-col justify-between hover:border-[#d4af37]/35 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <h4 className="font-display text-xl sm:text-2xl font-medium text-white leading-snug max-w-[200px]">
                    {item.title}
                  </h4>
                  <span className="font-mono text-[10px] font-semibold text-[#e2b755] uppercase tracking-wider shrink-0 pt-1">
                    {item.metric}
                  </span>
                </div>

                <p className="mt-8 font-sans text-sm text-slate-200 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ================= 4. HOW WE THINK & CORE BELIEFS (Matches Video 00:49 - 00:50 + 24K Gold Highlight) ================= */}
        <div className="pt-4">
          <div className="text-center max-w-xl mx-auto mb-14 sm:mb-16">
            <h3 className="font-display text-3xl sm:text-4xl font-normal tracking-tight text-white">
              How We{' '}
              <span className="bg-gradient-to-r from-[#fff2be] via-[#e2b755] to-[#d4af37] bg-clip-text text-transparent font-medium">
                Think
              </span>
            </h3>
            <p className="mt-2.5 font-sans text-sm sm:text-[15px] text-slate-200">
              We don&apos;t just craft digital products &mdash; we build momentum.
            </p>
          </div>

          <div>
            <span className="block font-mono text-[10px] tracking-[0.25em] text-[#e2b755] uppercase mb-6">
              CORE BELIEFS
            </span>

            <div className="divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
              {CORE_BELIEFS.map((belief) => {
                const [lead, ...rest] = belief.split(' — ');
                return (
                  <div
                    key={lead}
                    className="group py-5 sm:py-6 font-display text-base sm:text-xl font-light text-slate-300 tracking-tight transition-colors"
                  >
                    <span className="text-[#fce89f] font-medium group-hover:text-white transition-colors">
                      {lead}
                    </span>
                    {rest.length > 0 && (
                      <span className="text-slate-200"> &mdash; {rest.join(' — ')}</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

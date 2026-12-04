import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';

const METRICS = [
  { value: '300+', label: 'Platforms\nDeployed' },
  { value: '<0.8s', label: 'Core Web\nVitals' },
  { value: '4.9★', label: 'Client\nSatisfaction' },
];

export default function HeroSection() {
  const heroRef = useRef(null);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const bottomBarRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.75 });

      tl.fromTo(
        line1Ref.current,
        { opacity: 0, y: 36 },
        { opacity: 1, y: 0, duration: 0.9 }
      )
        .fromTo(
          line2Ref.current,
          { opacity: 0, y: 36 },
          { opacity: 1, y: 0, duration: 0.9 },
          '-=0.68'
        )
        .fromTo(
          bottomBarRef.current,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.85 },
          '-=0.55'
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (selector) => {
    const target = document.querySelector(selector);
    if (!target) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(target, { duration: 1.15 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-[100dvh] w-full text-white pt-24 sm:pt-32 pb-7 sm:pb-14 px-5 sm:px-10 lg:px-16 flex flex-col justify-end sm:justify-between overflow-hidden"
    >
      {/* Left-Side Subtle Obsidian Readability Backdrop (Keeps headline ultra-crisp against 3D Sparkles) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-[62%] bg-gradient-to-r from-[#040507]/80 via-[#040507]/45 to-transparent z-[5]"
      />

      {/* Dedicated Upper Stage Window on Mobile so 3D Sparkle Sphere + WEB MISSION Watermark sit completely unobstructed */}
      <div className="h-[34vh] sm:h-12 shrink-0" />

      {/* Headline — Below Sphere on Mobile (Zero Watermark/Headline Overlap), Floating Center-Left on Desktop */}
      <div className="relative z-10 mx-auto max-w-[1380px] w-full sm:my-auto py-3 sm:py-12 pointer-events-none">
        <div className="max-w-5xl mx-auto lg:mx-0 lg:ml-[8%]">
          <h1 className="font-display tracking-tight leading-[1.08] sm:leading-[1.06] select-none">
            <span
              ref={line1Ref}
              className="block text-[1.62rem] sm:text-5xl md:text-6xl lg:text-[4.65rem] font-light text-white drop-shadow-[0_6px_30px_rgba(0,0,0,0.98)]"
            >
              We Build Digital
            </span>

            <span
              ref={line2Ref}
              className="block mt-1 sm:mt-2 pl-0 sm:pl-16 md:pl-28 lg:pl-44 text-[1.62rem] sm:text-5xl md:text-6xl lg:text-[4.85rem] font-semibold tracking-tight text-white drop-shadow-[0_6px_35px_rgba(0,0,0,0.98)]"
            >
              Experiences{' '}
              <span className="bg-gradient-to-r from-[#fff2be] via-[#e2b755] to-[#d4af37] bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(212,175,55,0.3)]">
                That Inspire.
              </span>
            </span>
          </h1>
        </div>
      </div>

      {/* Bottom Split Anchor Strip: Description + CTA Left | Editorial 3-Metric Strip Right */}
      <div
        ref={bottomBarRef}
        className="relative z-10 mx-auto max-w-[1380px] w-full grid grid-cols-1 lg:grid-cols-12 items-end gap-6 sm:gap-8 lg:gap-10 pt-3 sm:pt-8"
      >
        {/* Bottom-Left Narrative & Pill Action */}
        <div className="lg:col-span-5 flex flex-col items-start gap-4 sm:gap-5">
          <p className="max-w-md font-sans text-[13px] sm:text-[15px] text-slate-100 font-normal leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
            Empowering businesses online since 2017 from Chennai. We engineer bespoke full-stack applications, growth funnels, and real-time 3D web flagships.
          </p>

          <motion.button
            type="button"
            onClick={() => scrollToSection('#contact')}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-3 rounded-full border border-[#d4af37]/50 bg-gradient-to-r from-[#2c210e] via-[#4a3714] to-[#1a140b] px-6 py-2.5 sm:py-3 font-sans text-xs sm:text-[13px] font-medium text-[#fce89f] shadow-[0_0_25px_rgba(212,175,55,0.28)] transition-all hover:border-[#fce89f]/80 hover:shadow-[0_0_35px_rgba(212,175,55,0.5)] cursor-pointer group"
          >
            <span>Start Your Project</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#fce89f] transition-transform group-hover:translate-x-1" />
          </motion.button>
        </div>

        {/* Bottom-Right Minimal Editorial Telemetry Metrics (Clean 3-Column Row on Mobile, Airy Horizontal on Desktop) */}
        <div className="lg:col-span-7 grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:items-center sm:justify-end sm:gap-12 lg:gap-14 pt-2 sm:pt-0">
          {METRICS.map((metric) => (
            <div key={metric.value} className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-3">
              <span className="font-display text-xl sm:text-3xl md:text-4xl font-medium tracking-tight bg-gradient-to-b from-white via-[#fce89f] to-[#d4af37] bg-clip-text text-transparent">
                {metric.value}
              </span>
              <span className="whitespace-pre-line font-sans text-[10px] sm:text-xs font-medium text-slate-100 leading-tight tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

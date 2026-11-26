import React, { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Code2,
  Layout,
  Boxes,
  Cpu,
  TrendingUp,
  Sparkles,
  Check,
  Terminal,
  Layers,
  Globe2,
  Zap,
} from 'lucide-react';
import { spatialState } from '../utils/spatialState';

gsap.registerPlugin(ScrollTrigger);

export const SERVICES_SHOWCASE_DATA = [
  {
    number: '01',
    id: 'uiux',
    title: 'UI/UX Design',
    shapeLabel: '3D Isometric Cube',
    icon: Layout,
    description:
      'Rooted in conversion logic and Swiss typographic craft. We architect intuitive user journeys, Figma systems, and responsive spatial interfaces.',
    deliverables: [
      'UI UX Design',
      'Interactive Prototyping',
      'UX Strategy',
      'Figma Design Systems',
      'Design Engineering',
    ],
    badges: [Layers, Layout],
  },
  {
    number: '02',
    id: 'web-dev',
    title: 'Website Development',
    shapeLabel: '3D Code Brackets < / >',
    icon: Code2,
    description:
      'Production-ready web platforms engineered to scale seamlessly and stay resilient with modern MERN, Next.js, and headless architectures.',
    deliverables: [
      'Full-Stack Engineering',
      'E-Commerce Storefronts',
      'Next.js & React 19',
      'Core Web Vitals <0.8s',
      'Security & SEO Markup',
    ],
    badges: [Terminal, Code2, Globe2, Zap],
  },
  {
    number: '03',
    id: 'growth-seo',
    title: 'Digital Marketing & SEO',
    shapeLabel: '3D Growth Analytics',
    icon: TrendingUp,
    description:
      'From positioning to predictable traffic velocity. We craft technical Chennai & global SEO engines paired with high-intent conversion funnels.',
    deliverables: [
      'Technical & Local SEO',
      'Revenue Sales Funnels',
      'Performance Campaigns',
      'Keyword Domination',
      'Conversion Analytics',
    ],
    badges: [TrendingUp, Zap],
  },
  {
    number: '04',
    id: 'apps',
    title: 'Web & Mobile Apps',
    shapeLabel: '3D DNA Double Helix',
    icon: Cpu,
    description:
      'Robust full-stack web portals and cross-platform apps built for enterprise concurrency, real-time synchronization, and seamless scaling.',
    deliverables: [
      'Multi-Tenant SaaS Portals',
      'iOS & Android Mobile Apps',
      'Real-Time Telemetry Sync',
      'Cloud REST & GraphQL APIs',
      'Role-Based Access Security',
    ],
    badges: [Cpu, Layers],
  },
  {
    number: '05',
    id: 'spatial-3d',
    title: '3D Visualization',
    shapeLabel: '3D Sparkle Stars',
    icon: Boxes,
    description:
      'Transform flat web presence into living interactive 3D worlds using Three.js, React Three Fiber, custom WebGL shaders, and fluid 60 FPS motion.',
    deliverables: [
      'Three.js Spatial Engines',
      '3D Product Visualizers',
      'Custom GLSL Shaders',
      'Scroll-Driven Particle Morphs',
      'Hardware-Accelerated UI',
    ],
    badges: [Boxes, Sparkles],
  },
  {
    number: '06',
    id: 'branding-cloud',
    title: 'Branding & Cloud',
    shapeLabel: '3D Constellation Globe',
    icon: Sparkles,
    description:
      'Unforgettable visual identities united with enterprise cloud reliability—positioning your brand as an undeniable category leader.',
    deliverables: [
      'Iconic Brand Crest Design',
      'Luxury Typography Tokens',
      'Cloud Infrastructure Setup',
      'Motion Identity Systems',
      'Long-Term Scaling Care',
    ],
    badges: [Globe2, Sparkles],
  },
];

export default function ServicesSection() {
  const sectionRef = useRef(null);
  const pinWrapperRef = useRef(null);
  const triggerRef = useRef(null);
  const dwellBarRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [cardStepPx, setCardStepPx] = useState(238);

  useEffect(() => {
    const updateStep = () => {
      setCardStepPx(window.innerWidth < 1280 ? 216 : 238);
    };
    updateStep();
    window.addEventListener('resize', updateStep);
    return () => window.removeEventListener('resize', updateStep);
  }, []);

  const total = SERVICES_SHOWCASE_DATA.length;

  // Register global jump callback so Navbar mega-menu links navigate cleanly
  const jumpToService = useCallback((idx) => {
    const clampedIdx = Math.max(0, Math.min(total - 1, idx));
    setActiveIndex(clampedIdx);
    spatialState.activeServiceContinuous = clampedIdx;
    spatialState.targetServiceIndex = clampedIdx;

    if (triggerRef.current && window.innerWidth >= 1024) {
      const trig = triggerRef.current;
      // Target dead-center inside each card's 68% solid 3D shape dwell hold window
      const frac = (clampedIdx + 0.30) / total;
      const targetY = trig.start + frac * (trig.end - trig.start);
      if (window.__lenis) {
        window.__lenis.scrollTo(targetY, { duration: 0.9 });
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    } else if (sectionRef.current) {
      sectionRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [total]);

  useEffect(() => {
    spatialState.onJumpToService = jumpToService;
    return () => {
      if (spatialState.onJumpToService === jumpToService) {
        spatialState.onJumpToService = null;
      }
    };
  }, [jumpToService]);

  // Desktop-Only GSAP ScrollTrigger Pinned Sequence (exact video 00:13 -> 00:25 sync!)
  // Mobile/Tablet (<1024px) scrolls cleanly without scroll-hijacking.
  useEffect(() => {
    if (!pinWrapperRef.current) return;

    const setupTrigger = () => {
      if (triggerRef.current) {
        triggerRef.current.kill();
        triggerRef.current = null;
      }

      if (window.innerWidth < 1024) {
        return;
      }

      const trig = ScrollTrigger.create({
        trigger: pinWrapperRef.current,
        start: 'top top',
        end: '+=5400',
        pin: true,
        pinSpacing: true,
        scrub: 0.3,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = Math.max(0, Math.min(0.9999, self.progress));
          const t = p * total; // 0.0 -> 6.0
          const segment = Math.min(total - 1, Math.floor(t));
          const frac = t - segment;

          // Step-Dwell Hold Physics:
          // Hold each crisp 3D sparkle shape completely steady for the first 68% of scroll time,
          // then smoothly morph across to the next shape during the remaining 32%.
          const holdRatio = 0.68;
          let continuousShapeIdx = segment;

          if (segment < total - 1) {
            if (frac > holdRatio) {
              const norm = (frac - holdRatio) / (1 - holdRatio);
              const eased = norm * norm * (3 - 2 * norm);
              continuousShapeIdx = segment + eased;
            }
          } else {
            // Final card (06 Branding & Cloud) holds its Constellation Globe 100% through exit
            continuousShapeIdx = total - 1;
          }

          if (dwellBarRef.current) {
            dwellBarRef.current.style.width = `${Math.round(Math.min(1, frac / holdRatio) * 100)}%`;
          }

          spatialState.activeServiceContinuous = continuousShapeIdx;
          spatialState.targetServiceIndex = segment;
          setActiveIndex((prev) => (prev !== segment ? segment : prev));
        },
      });

      triggerRef.current = trig;
    };

    setupTrigger();

    const handleResize = () => {
      setupTrigger();
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (triggerRef.current) {
        triggerRef.current.kill();
        triggerRef.current = null;
      }
    };
  }, [total]);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      if (window.__lenis) window.__lenis.scrollTo(el, { duration: 1.1 });
      else el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative z-10 w-full text-white overflow-visible"
    >
      {/* PINNED VIEWPORT CONTAINER */}
      <div
        ref={pinWrapperRef}
        className="relative min-h-screen w-full flex flex-col justify-center py-20 lg:py-24 px-5 sm:px-10 lg:px-16"
      >
        <div className="mx-auto max-w-[1380px] w-full">
          {/* ================= TOP RIGHT EDITORIAL HEADER (Matches Video 00:13 - 00:25) ================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10 lg:mb-14">
            {/* Left empty/subtle stage badge spacing above 3D sparkle canvas */}
            <div className="lg:col-span-5 hidden lg:flex items-center gap-3 pb-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#fce89f] animate-pulse shadow-[0_0_8px_#d4af37]" />
              <span className="font-mono text-[10px] tracking-[0.22em] text-slate-400 uppercase">
                0{activeIndex + 1} / 0{total} &bull; {SERVICES_SHOWCASE_DATA[activeIndex].shapeLabel}
              </span>
            </div>

            {/* Right Header Split: "Our Services" (24K Gold Accent) + Crisp Editorial Description */}
            <div className="lg:col-span-7 lg:pl-8 xl:pl-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-8">
              <div>
                <span className="block font-mono text-[10px] tracking-[0.25em] text-[#e2b755] uppercase mb-2">
                  CAPABILITIES &amp; EXPERTISE
                </span>
                <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-normal tracking-tight text-white leading-none">
                  Our{' '}
                  <span className="bg-gradient-to-r from-[#fff2be] via-[#e2b755] to-[#d4af37] bg-clip-text text-transparent font-medium">
                    Services
                  </span>
                </h2>
              </div>
              <p className="max-w-xs font-sans text-xs sm:text-[13px] text-slate-400 leading-relaxed">
                We offer comprehensive digital solutions that transform your business into an unforgettable 3D web flagship.
              </p>
            </div>
          </div>

          {/* ================= 2-COLUMN SPATIAL SPLIT STAGE ================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* LEFT COLUMN (42%): Open 3D Morphing Sparkle Sculpture Viewport */}
            <div className="lg:col-span-5 flex flex-col justify-end min-h-[220px] sm:min-h-[280px] lg:min-h-[400px] relative select-none pointer-events-none">
              {/* Mobile Stage Indicator Pill */}
              <div className="lg:hidden inline-flex self-center items-center gap-2 rounded-full border border-[#d4af37]/30 bg-[#090b10]/85 px-3.5 py-1 mb-4 pointer-events-auto">
                <span className="h-1.5 w-1.5 rounded-full bg-[#fce89f] animate-pulse" />
                <span className="font-mono text-[10px] tracking-widest text-[#fce89f] uppercase">
                  {SERVICES_SHOWCASE_DATA[activeIndex].shapeLabel}
                </span>
              </div>

              {/* Desktop Bottom Subtle Stepper & Shape Readout inside Left Stage */}
              <div className="hidden lg:flex items-center justify-between pt-8 mt-auto pointer-events-auto">
                <div className="flex items-center gap-2">
                  {SERVICES_SHOWCASE_DATA.map((svc, idx) => (
                    <button
                      key={svc.id}
                      type="button"
                      onClick={() => jumpToService(idx)}
                      aria-label={`Select ${svc.title}`}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${idx === activeIndex
                          ? 'w-7 bg-gradient-to-r from-[#fce89f] to-[#d4af37] shadow-[0_0_10px_rgba(212,175,55,0.6)]'
                          : 'w-2 bg-white/15 hover:bg-[#d4af37]/50'
                        }`}
                    />
                  ))}
                </div>
                <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest">
                  Scroll or click card
                </span>
              </div>
            </div>

            {/* RIGHT COLUMN (58%): HORIZONTAL SLIDING & EXPANDING CARDS DECK */}
            <div className="lg:col-span-7 lg:pl-8 xl:pl-12 relative">
              {/* Mobile Horizontal Service Pills Selector (<1024px) */}
              <div className="flex lg:hidden overflow-x-auto no-scrollbar gap-2 pb-4">
                {SERVICES_SHOWCASE_DATA.map((svc, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={`mob-svc-${svc.id}`}
                      type="button"
                      onClick={() => jumpToService(idx)}
                      className={`shrink-0 flex items-center gap-2 rounded-full border px-4 py-2 font-sans text-xs transition-all cursor-pointer ${isCurrent
                          ? 'border-[#e2b755] bg-[#d4af37]/20 text-[#fce89f] shadow-[0_0_20px_rgba(212,175,55,0.25)]'
                          : 'border-white/10 bg-[#090b10]/80 text-slate-400'
                        }`}
                    >
                      <span className="font-mono text-[10px] opacity-70">{svc.number}</span>
                      <span className="font-medium whitespace-nowrap">{svc.title}</span>
                    </button>
                  );
                })}
              </div>

              {/* Desktop Horizontal Sliding Deck Window (Matches Video 00:14 - 00:25 Card Flow!) */}
              <div className="hidden lg:block overflow-hidden relative py-2">
                <div
                  style={{
                    transform: `translate3d(-${activeIndex * cardStepPx}px, 0, 0)`,
                  }}
                  className="flex items-stretch gap-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                >
                  {SERVICES_SHOWCASE_DATA.map((svc, idx) => {
                    const isActive = idx === activeIndex;
                    const Icon = svc.icon;

                    return (
                      <div
                        key={svc.id}
                        onClick={() => {
                          if (!isActive) jumpToService(idx);
                        }}
                        className={`shrink-0 rounded-2xl transition-all duration-500 flex flex-col justify-between overflow-hidden relative ${isActive
                            ? 'w-[360px] xl:w-[400px] 2xl:w-[430px] h-[385px] border border-[#e2b755]/45 bg-gradient-to-b from-[#d4af37]/28 via-[#261c0a]/80 to-[#090b10]/95 p-7 shadow-[0_25px_70px_rgba(0,0,0,0.9),0_0_40px_rgba(212,175,55,0.12)]'
                            : 'w-[196px] xl:w-[218px] h-[385px] border border-white/[0.08] bg-[#090b10]/90 p-6 opacity-80 hover:opacity-100 hover:border-[#d4af37]/35 cursor-pointer'
                          }`}
                      >
                        {/* Top Luminous Highlight Edge & Dwell Progress Bar when Active */}
                        {isActive && (
                          <>
                            <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#fce89f]/70 to-transparent" />
                            <div className="absolute bottom-0 inset-x-0 h-[2px] bg-white/[0.06] overflow-hidden">
                              <div
                                ref={dwellBarRef}
                                className="h-full w-full bg-gradient-to-r from-[#936a32] via-[#e2b755] to-[#fce89f] shadow-[0_0_10px_rgba(212,175,55,0.65)] transition-[width] duration-75"
                              />
                            </div>
                          </>
                        )}

                        {isActive ? (
                          /* ================= ACTIVE EXPANDED CARD VIEW ================= */
                          <>
                            <div className="flex items-start justify-between gap-4">
                              <h3 className="font-display text-2xl font-medium text-white tracking-tight">
                                {svc.title}
                              </h3>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  scrollToContact();
                                }}
                                aria-label={`Inquire about ${svc.title}`}
                                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-[#fce89f] hover:border-[#fce89f]/60 hover:bg-[#d4af37]/20 transition-all cursor-pointer"
                              >
                                <ArrowUpRight className="h-4 w-4" />
                              </button>
                            </div>

                            <p className="mt-4 font-sans text-xs sm:text-[13px] text-slate-200/90 leading-relaxed">
                              {svc.description}
                            </p>

                            {/* Bottom Deliverables & Mini Tech Badges Strip */}
                            <div className="mt-auto pt-5 border-t border-white/10 flex items-end justify-between gap-4">
                              <ul className="space-y-1.5">
                                {svc.deliverables.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-center gap-2 font-sans text-[11px] text-slate-300"
                                  >
                                    <Check className="h-3 w-3 text-[#e2b755] shrink-0" />
                                    <span className="truncate">{item}</span>
                                  </li>
                                ))}
                              </ul>

                              {/* Crisp Mini Tech Icon Row matching Video 00:17 */}
                              <div className="flex flex-col items-end gap-1.5 shrink-0">
                                <div className="flex items-center gap-1.5">
                                  {svc.badges.map((BadgeIcon, bIdx) => (
                                    <div
                                      key={bIdx}
                                      className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-black/50 text-[#fce89f]/90"
                                    >
                                      <BadgeIcon className="h-3.5 w-3.5" />
                                    </div>
                                  ))}
                                </div>
                                <span className="font-mono text-[9px] text-slate-400 uppercase tracking-widest">
                                  #{svc.number}
                                </span>
                              </div>
                            </div>
                          </>
                        ) : (
                          /* ================= COLLAPSED UPCOMING CARD VIEW ================= */
                          <>
                            <div className="flex items-start justify-between">
                              <span className="font-display text-4xl font-light text-white/85 tracking-tight">
                                {svc.number}
                              </span>
                              <ArrowUpRight className="h-4 w-4 text-slate-500" />
                            </div>

                            <div className="mt-auto">
                              <div className="flex items-center gap-2 mb-2 text-[#d4af37]/75">
                                <Icon className="h-4 w-4" />
                                <span className="h-px flex-1 bg-white/10" />
                              </div>
                              <h4 className="font-display text-base font-medium text-slate-200 leading-snug">
                                {svc.title}
                              </h4>
                            </div>
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Mobile Active Service Expanded Card (<1024px) */}
              <div className="block lg:hidden">
                {(() => {
                  const svc = SERVICES_SHOWCASE_DATA[activeIndex];
                  return (
                    <div className="rounded-2xl border border-[#e2b755]/40 bg-gradient-to-b from-[#d4af37]/25 via-[#221909]/80 to-[#090b10]/95 p-6 shadow-2xl">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <span className="font-mono text-[10px] font-bold tracking-widest text-[#e2b755] uppercase">
                            SERVICE {svc.number} / 0{total}
                          </span>
                          <h3 className="mt-1 font-display text-2xl font-medium text-white">
                            {svc.title}
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={scrollToContact}
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#fce89f]/40 bg-[#d4af37]/15 text-[#fce89f]"
                          aria-label="Inquire Service"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </button>
                      </div>

                      <p className="mt-3 font-sans text-xs text-slate-300 leading-relaxed">
                        {svc.description}
                      </p>

                      <div className="mt-5 pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {svc.deliverables.map((item) => (
                          <div key={item} className="flex items-center gap-2 text-xs text-slate-200">
                            <Check className="h-3.5 w-3.5 text-[#e2b755] shrink-0" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })()}
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

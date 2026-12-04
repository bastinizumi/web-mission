import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  Layout,
  Code2,
  TrendingUp,
  Cpu,
  Boxes,
  Sparkles,
} from 'lucide-react';
import { spatialState } from '../../utils/spatialState';

const SERVICES_DROPDOWN = [
  {
    idx: 0,
    title: 'UI/UX Design',
    desc: 'Figma systems & human-centric UX flows',
    icon: Layout,
  },
  {
    idx: 1,
    title: 'Website Development',
    desc: 'Custom MERN, Next.js & headless builds',
    icon: Code2,
  },
  {
    idx: 2,
    title: 'Digital Marketing & SEO',
    desc: 'Technical SEO & conversion funnels',
    icon: TrendingUp,
  },
  {
    idx: 3,
    title: 'Web & Mobile Apps',
    desc: 'Cross-platform SaaS & enterprise apps',
    icon: Cpu,
  },
  {
    idx: 4,
    title: '3D Visualization',
    desc: 'Interactive Three.js & spatial WebGL',
    icon: Boxes,
  },
  {
    idx: 5,
    title: 'Branding & Cloud',
    desc: 'Visual authority & cloud architecture',
    icon: Sparkles,
  },
];

const NAV_LINKS = [
  { label: 'Work', href: '#projects' },
  { label: 'Company', href: '#about' },
  { label: 'Services', href: '#services', hasDropdown: true },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesHovered, setServicesHovered] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownTimerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
      if (mobileOpen && window.scrollY > 30) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileOpen]);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    setServicesHovered(false);
    const el = document.querySelector(href);
    if (el) {
      if (window.__lenis) {
        window.__lenis.scrollTo(el, { duration: 1.1 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleDropdownServiceClick = (idx) => {
    setServicesHovered(false);
    setMobileOpen(false);
    if (spatialState.onJumpToService) {
      spatialState.onJumpToService(idx);
    } else {
      document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openDropdown = () => {
    if (dropdownTimerRef.current) clearTimeout(dropdownTimerRef.current);
    setServicesHovered(true);
  };

  const closeDropdown = () => {
    dropdownTimerRef.current = setTimeout(() => {
      setServicesHovered(false);
    }, 140);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
        ? 'bg-[#040507]/80 backdrop-blur-xl border-b border-white/[0.06] py-3.5'
        : 'bg-transparent py-5 sm:py-6'
        }`}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-10 lg:px-16 flex items-center justify-between gap-2">
        {/* Left: Official Web Mission Crest & Clean Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="flex items-center gap-2.5 sm:gap-3.5 min-w-0 group focus:outline-none"
        >
          <div className="relative flex h-11 w-11 sm:h-15 sm:w-15 items-center justify-center rounded-xl border border-[#d4af37]/50 bg-[#0b0d12]/95 p-0.5 shadow-[0_0_28px_rgba(212,175,55,0.35)] transition-transform group-hover:scale-105 shrink-0">
            <img
              src="/images/web-mission-emblem-transparent.png"
              alt="Web Mission Crest"
              className="h-full w-full object-contain drop-shadow-[0_0_12px_rgba(252,232,159,0.75)]"
            />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-display text-[15px] sm:text-xl font-bold tracking-[0.12em] sm:tracking-[0.14em] text-white uppercase leading-none truncate">
              WEB MISSION
            </span>
            <span className="mt-1 font-mono text-[8px] sm:text-[10px] font-medium tracking-[0.10em] sm:tracking-[0.18em] text-[#fce89f] uppercase leading-none truncate">
              Empowering Businesses Online
            </span>
          </div>
        </a>

        {/* Center: Ultra-Minimal Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-11 relative">
          {NAV_LINKS.map((item) =>
            item.hasDropdown ? (
              <div
                key={item.label}
                onMouseEnter={openDropdown}
                onMouseLeave={closeDropdown}
                className="relative"
              >
                <a
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="inline-flex items-center gap-1.5 font-sans text-[13px] lg:text-sm font-medium tracking-wide text-slate-100 hover:text-[#fce89f] transition-colors py-2"
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${servicesHovered ? 'rotate-180 text-[#fce89f]' : ''
                      }`}
                  />
                </a>

                {/* Glassmorphism Mega Dropdown (Matches Reference Video 00:57-00:59!) */}
                <AnimatePresence>
                  {servicesHovered && (
                    <motion.div
                      initial={{ opacity: 0, y: 12, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      onMouseEnter={openDropdown}
                      onMouseLeave={closeDropdown}
                      className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[620px] rounded-2xl border border-white/10 bg-[#0b0d13]/95 p-4 backdrop-blur-2xl shadow-[0_25px_70px_rgba(0,0,0,0.9)]"
                    >
                      <div className="grid grid-cols-12 gap-4">
                        {/* Left Highlight Featured Work Card */}
                        <div
                          onClick={(e) => handleLinkClick(e, '#projects')}
                          className="col-span-5 flex flex-col justify-between rounded-xl border border-white/[0.08] bg-gradient-to-b from-[#171923] to-[#0b0d13] p-4 cursor-pointer group/card hover:border-[#d4af37]/40 transition-colors"
                        >
                          <div>
                            <div className="relative h-28 w-full overflow-hidden rounded-lg mb-3 border border-white/10">
                              <img
                                src="/images/proj-interior.jpg"
                                alt="Featured Project Showcase"
                                className="h-full w-full object-cover transition-transform duration-500 group-hover/card:scale-105"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                            </div>
                            <span className="font-mono text-[9px] font-bold tracking-[0.2em] text-[#e2b755] uppercase">
                              OUR LATEST LAUNCH
                            </span>
                            <h4 className="mt-1 font-display text-sm font-semibold text-white group-hover/card:text-[#fce89f] transition-colors">
                              Atelier Vôtre Spatial
                            </h4>
                          </div>
                          <span className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] text-slate-200 group-hover/card:text-white">
                            Explore case studies &rarr;
                          </span>
                        </div>

                        {/* Right 2-Column 6 Services Directory */}
                        <div className="col-span-7 grid grid-cols-2 gap-2">
                          {SERVICES_DROPDOWN.map((svc) => {
                            const Icon = svc.icon;
                            return (
                              <button
                                key={svc.title}
                                type="button"
                                onClick={() => handleDropdownServiceClick(svc.idx)}
                                className="group/item flex items-start gap-2.5 rounded-xl border border-transparent p-2.5 text-left transition-all hover:border-[#d4af37]/30 hover:bg-[#d4af37]/[0.08] cursor-pointer"
                              >
                                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#12151f] text-[#e2b755] group-hover/item:border-[#d4af37]/50 group-hover/item:text-[#fce89f]">
                                  <Icon className="h-3.5 w-3.5" />
                                </div>
                                <div className="min-w-0">
                                  <div className="font-display text-xs font-semibold text-white group-hover/item:text-[#fce89f] truncate">
                                    {svc.title}
                                  </div>
                                  <p className="mt-0.5 text-[11px] text-slate-300 line-clamp-2 leading-snug">
                                    {svc.desc}
                                  </p>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="font-sans text-[13px] lg:text-sm font-medium tracking-wide text-slate-100 hover:text-[#fce89f] transition-colors"
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        {/* Right: Sleek Minimal CTA Pill + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            className="hidden md:inline-flex items-center gap-2.5 rounded-full border border-[#d4af37]/40 bg-gradient-to-r from-[#18140c] via-[#241c0d] to-[#12100b] pl-5 pr-2 py-1.5 font-sans text-xs font-medium text-[#fce89f] shadow-[0_0_25px_rgba(212,175,55,0.2)] transition-all hover:border-[#fce89f]/70 hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] cursor-pointer group"
          >
            <span>Start Your Project</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#fce89f] via-[#d4af37] to-[#936a32] text-[#090704] transition-transform group-hover:scale-105">
              <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" />
            </span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
            className="md:hidden flex h-10 w-10 items-center justify-center rounded-full border border-[#d4af37]/40 bg-[#0b0d12]/90 text-[#fce89f] cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="md:hidden mx-4 mt-3 rounded-2xl border border-[#d4af37]/25 bg-[#090b10]/98 p-5 backdrop-blur-2xl shadow-2xl"
          >
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="font-display text-sm font-medium text-slate-200 hover:text-[#fce89f] py-1.5 border-b border-white/[0.05] last:border-0"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, '#contact')}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#b8860b] via-[#e2b755] to-[#996515] py-3 font-sans text-xs font-bold uppercase tracking-wider text-[#140e04]"
              >
                <span>Start Your Project</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

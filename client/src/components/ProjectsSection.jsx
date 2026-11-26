import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Sparkles,
  X,
  CheckCircle2,
  TrendingUp,
} from 'lucide-react';

const PROJECTS = [
  {
    id: 'catering',
    number: '01',
    title: 'Event Catering & Culinary Services',
    client: 'Sri Annapurani / AURA Banquets',
    category: 'Hospitality',
    tags: ['HOSPITALITY', 'UI/UX DESIGN', 'BOOKING ENGINE'],
    impactMetric: '+340% Booking Inquiries',
    image: '/images/proj-catering.jpg',
    description:
      'A bespoke luxury catering and private banquet platform featuring interactive tasting menus, instant date reservation funnels, and automated quotation pipelines for grand events.',
    challenge:
      'Manual spreadsheet booking conflicts and an outdated static site failed to convert high-ticket wedding and corporate banquet inquiries.',
    solution:
      'Engineered an immersive web flagship with interactive menu exploration, streamlined calendar booking slots, and direct WhatsApp sales automation.',
    stack: ['React 19', 'Next.js App Router', 'Tailwind CSS', 'Node.js API', 'PostgreSQL'],
    results: [
      '+340% inbound private event inquiries in 90 days',
      'Average booking conversion value increased by 45%',
      '<0.7s Core Web Vitals load speed',
    ],
  },
  {
    id: 'interior',
    number: '02',
    title: 'Luxury Interior & Architecture Studio',
    client: 'Twinstone / Atelier Vôtre Spatial',
    category: 'Architecture',
    tags: ['ARCHITECTURE', '3D SPATIAL', 'WEBGL'],
    impactMetric: '4.2x Client Retention',
    image: '/images/proj-interior.jpg',
    description:
      'Architectural portfolio featuring Three.js WebGL spatial walkthroughs, kinetic scroll choreography, and editorial imagery showcasing multimillion-dollar residential interiors.',
    challenge:
      'Showcasing architectural detail and 3D room concepts across mobile and Retina desktop displays without losing 60 FPS frame rates.',
    solution:
      'Built a custom WebGL spatial showcase with progressive asset streaming, fluid camera motion, and Swiss typographic hierarchy.',
    stack: ['Three.js', 'React Three Fiber', 'GSAP ScrollTrigger', 'GLSL Shaders', 'Vite'],
    results: [
      '4.2x longer average session duration',
      'Rank 1 in Chennai for luxury interior architecture',
      'Featured in International Spatial Web Showcases',
    ],
  },
  {
    id: 'academy',
    number: '03',
    title: 'IAS Academy & Civil Services Portal',
    client: 'Keystone IAS Academy',
    category: 'EdTech',
    tags: ['EDTECH', 'MERN LMS', 'HIGH SCALE'],
    impactMetric: '85,000+ Enrolled Aspirants',
    image: '/images/proj-academy.jpg',
    description:
      'Full-stack civil services learning ecosystem featuring live video classrooms, real-time prelims test engines, student rank telemetry, and daily current affairs modules.',
    challenge:
      'Handling sudden spikes of 25,000+ simultaneous exam takers during national mock tests without server timeouts or latency.',
    solution:
      'Architected a distributed MERN cluster with Redis caching, WebSocket rank updates, and instant cloud CDN content delivery.',
    stack: ['MERN Stack', 'Redis Cache', 'WebSockets', 'AWS CloudFront', 'Docker'],
    results: [
      '85,000+ registered civil services aspirants',
      'Zero downtime during peak national mock exams',
      '99.98% overall platform availability',
    ],
  },
  {
    id: 'solar',
    number: '04',
    title: 'Solar Energy & Green Power Solutions',
    client: 'Enerjoy Solar CleanTech',
    category: 'CleanTech',
    tags: ['CLEANTECH', '3D ROI ENGINE', 'NEXT.JS'],
    impactMetric: '+45% Quote Conversions',
    image: '/images/proj-solar.jpg',
    description:
      'Enterprise CleanTech showcase engineered to educate commercial buyers on solar ROI with real-time energy payback calculators and live installation telemetry.',
    challenge:
      'Translating complex commercial solar financials into an intuitive experience that drives immediate B2B quote requests.',
    solution:
      'Built an interactive 3D solar visualizer with instant kWh yield estimators and one-tap quotation workflows.',
    stack: ['React 19', 'Next.js', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    results: [
      '+45% qualified quote conversion lift in 60 days',
      '14,000+ commercial solar assessments completed',
      '<0.6s First Contentful Paint globally',
    ],
  },
  {
    id: 'enterprise',
    number: '05',
    title: 'Enterprise Business & B2B Logistics',
    client: 'Balaji Enterprises & Apex Global',
    category: 'Enterprise',
    tags: ['ENTERPRISE', 'SAAS ERP', 'APIS'],
    impactMetric: '99.99% Cloud Uptime',
    image: '/images/proj-enterprise.jpg',
    description:
      'Multi-tenant B2B resource and shipping operations suite handling real-time fleet tracking, GST invoice reconciliation, and role-based telemetry across trade hubs.',
    challenge:
      'Fragmented legacy spreadsheets slowed customs clearance, vendor billing, and cross-facility shipment visibility.',
    solution:
      'Engineered a unified real-time web portal with RBAC access control, live telemetry feeds, and automated PDF billing exports.',
    stack: ['React', 'Express.js', 'MongoDB Atlas', 'Tailwind CSS', 'REST API'],
    results: [
      'Automated 68% of manual invoice reconciliations',
      'Sub-50ms real-time shipment status updates',
      'Deployed reliably across 14 distribution hubs',
    ],
  },
  {
    id: 'gaming',
    number: '06',
    title: 'E-Sports & Gaming Arena Portal',
    client: 'RB Gaming Lounge',
    category: 'Entertainment',
    tags: ['UI DESIGN', 'UX FLOW', 'DEVELOPMENT'],
    impactMetric: '68% Faster Booking Flow',
    image: '/images/proj-gaming.jpg',
    description:
      'Kinetic esports tournament hub and arena slot-booking platform combining high-contrast arena aesthetics with instant seat reservations.',
    challenge:
      'Streamlining walk-in and tournament team bookings on mobile devices while conveying cutting-edge arena visuals.',
    solution:
      'Designed a mobile-first dark spatial booking flow synced directly with automated confirmation alerts.',
    stack: ['React 19', 'Framer Motion', 'Tailwind CSS', 'Node.js'],
    results: [
      '68% faster seat reservation completion time',
      '2.9x increase in tournament team registrations',
      'Seamless mobile touch experience',
    ],
  },
];

export default function ProjectsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);

  const activeProject = PROJECTS[activeIdx] || PROJECTS[0];

  // Lock background scroll, Lenis, and listen for Escape key when Case Study modal opens
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };

    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.__lenis?.stop?.();
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
      window.__lenis?.start?.();
    }
    return () => {
      document.body.style.overflow = '';
      window.__lenis?.start?.();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      if (window.__lenis) window.__lenis.scrollTo(el, { duration: 1.1 });
      else el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="projects"
      className="relative z-10 w-full text-white py-24 sm:py-36 px-5 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-[1380px] w-full">
        {/* ================= SECTION HEADER (Video 00:27 Layout + 24K Gold Highlight) ================= */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 sm:pb-16 border-b border-white/[0.08]">
          <div>
            <span className="block font-mono text-[10px] tracking-[0.25em] text-[#e2b755] uppercase mb-2.5">
              SELECTED PORTFOLIO
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.6rem] font-normal tracking-tight text-white leading-none">
              Case{' '}
              <span className="bg-gradient-to-r from-[#fff2be] via-[#e2b755] to-[#d4af37] bg-clip-text text-transparent font-medium">
                Studies
              </span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
            <p className="max-w-xs font-sans text-xs sm:text-[13px] text-slate-400 leading-relaxed">
              Proven results, measurable impact—explore how our Chennai studio engineers high-converting digital flagships.
            </p>

            <button
              type="button"
              onClick={scrollToContact}
              className="inline-flex items-center gap-2 self-start rounded-full border border-[#d4af37]/40 bg-[#0b0d12] px-5 py-2.5 font-sans text-xs font-medium text-[#fce89f] transition-all hover:border-[#fce89f] hover:bg-[#d4af37]/15 cursor-pointer group"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* ================= 2-COLUMN SPLIT SHOWCASE LIST ================= */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Clean Interactive Project Index List */}
          <div className="lg:col-span-6 flex flex-col divide-y divide-white/[0.08]">
            {PROJECTS.map((project, idx) => {
              const isActive = idx === activeIdx;
              return (
                <div
                  key={project.id}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    setActiveIdx(idx);
                    setSelectedProject(project);
                  }}
                  className={`group relative flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-5 sm:py-6 px-3 sm:px-4 rounded-xl transition-all duration-300 cursor-pointer ${isActive
                      ? 'bg-[#d4af37]/[0.07]'
                      : 'hover:bg-white/[0.03]'
                    }`}
                >
                  {/* Active Left 24K Gold Hairline Bar */}
                  <div
                    className={`absolute left-0 top-3 bottom-3 w-[2px] rounded-full transition-opacity duration-300 ${isActive ? 'bg-gradient-to-b from-[#fce89f] to-[#d4af37] opacity-100' : 'opacity-0'
                      }`}
                  />

                  <div className="flex items-center gap-4 sm:gap-5 min-w-0">
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums transition-colors ${isActive ? 'text-[#fce89f]' : 'text-slate-500'
                        }`}
                    >
                      {project.number}
                    </span>

                    <div className="min-w-0">
                      <h3
                        className={`font-display text-base sm:text-xl font-medium tracking-tight truncate transition-colors ${isActive ? 'text-white' : 'text-slate-300 group-hover:text-white'
                          }`}
                      >
                        {project.title}
                      </h3>
                      <span className="block font-sans text-[11px] text-slate-500 mt-0.5 truncate">
                        {project.client} &bull; {project.impactMetric}
                      </span>
                    </div>
                  </div>

                  {/* Clean Pill Tags */}
                  <div className="flex flex-wrap items-center gap-1.5 pl-8 sm:pl-0 shrink-0">
                    {project.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[9px] tracking-wider uppercase transition-colors ${isActive
                            ? 'border-[#d4af37]/45 bg-[#d4af37]/15 text-[#fce89f]'
                            : 'border-white/10 bg-white/[0.03] text-slate-400'
                          }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Sticky Framed Project Viewport (Exact Video 00:27-00:29 Preview Frame) */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div
              onClick={() => setSelectedProject(activeProject)}
              className="group relative h-[320px] sm:h-[420px] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#090b10] shadow-[0_30px_80px_rgba(0,0,0,0.9)] cursor-pointer"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <img
                    src={activeProject.image}
                    alt={activeProject.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 brightness-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040507] via-[#040507]/35 to-transparent" />
                </motion.div>
              </AnimatePresence>

              {/* Top Overlay Strip */}
              <div className="relative z-10 p-5 sm:p-7 flex items-center justify-between">
                <span className="rounded-full border border-white/15 bg-black/70 backdrop-blur-md px-3.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#fce89f] uppercase">
                  {activeProject.client}
                </span>

                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/70 backdrop-blur-md text-white transition-all group-hover:border-[#fce89f] group-hover:bg-[#d4af37] group-hover:text-black">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              {/* Bottom Editorial Caption inside Preview */}
              <div className="absolute bottom-0 left-0 right-0 z-10 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-[#e2b755] mb-1.5">
                    <Sparkles className="h-3 w-3" />
                    <span>{activeProject.impactMetric}</span>
                  </div>
                  <h4 className="font-display text-xl sm:text-2xl font-medium text-white leading-tight">
                    {activeProject.title}
                  </h4>
                </div>

                <span className="shrink-0 font-mono text-[11px] font-semibold text-[#fce89f] uppercase tracking-wider group-hover:underline">
                  View Case Study &rarr;
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= CASE STUDY DETAIL MODAL (Portaled above Navbar z-50!) ================= */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedProject && (
              <div
                data-lenis-prevent="true"
                className="fixed inset-0 z-[999] flex items-center justify-center p-3 sm:p-6 overflow-hidden overscroll-contain"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSelectedProject(null)}
                  className="fixed inset-0 bg-black/85 backdrop-blur-md"
                />

                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 18 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                  data-lenis-prevent="true"
                  className="relative z-10 w-full max-w-3xl overflow-hidden rounded-3xl border border-[#d4af37]/35 bg-[#090b10] shadow-[0_30px_90px_rgba(0,0,0,0.95)] max-h-[88dvh] flex flex-col text-white overscroll-contain"
                >
                  {/* Modal Header (Always cleanly visible on mobile & desktop above Navbar) */}
                  <div className="shrink-0 flex items-center justify-between gap-3 border-b border-white/[0.08] bg-[#06070a] px-4 sm:px-6 py-3.5 sm:py-4">
                    <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                      <span className="font-mono text-xs font-bold text-[#fce89f] bg-[#d4af37]/15 border border-[#d4af37]/35 rounded-lg px-2.5 py-1 shrink-0">
                        {selectedProject.number}
                      </span>
                      <span className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-200 truncate">
                        {selectedProject.client}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      aria-label="Close case study"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#d4af37]/50 bg-[#141720] text-[#fce89f] shadow-[0_0_15px_rgba(212,175,55,0.2)] hover:border-[#fce89f] hover:bg-[#d4af37]/20 transition-all cursor-pointer"
                    >
                      <X className="h-4 w-4 stroke-[2.2]" />
                    </button>
                  </div>

                  {/* Scrollable Content */}
                  <div
                    data-lenis-prevent="true"
                    className="p-5 sm:p-8 overflow-y-auto space-y-6 flex-1 overscroll-contain"
                  >
                    <div className="relative h-52 sm:h-72 w-full overflow-hidden rounded-2xl border border-white/10">
                      <img
                        src={selectedProject.image}
                        alt={selectedProject.title}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 rounded-full border border-[#d4af37]/40 bg-black/85 px-3.5 sm:px-4 py-1.5 font-mono text-[11px] sm:text-xs font-semibold text-[#fce89f]">
                        Impact: {selectedProject.impactMetric}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-display text-xl sm:text-3xl font-medium text-white">
                        {selectedProject.title}
                      </h3>
                      <p className="mt-2.5 sm:mt-3 font-sans text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {selectedProject.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 sm:p-5">
                        <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#e2b755] mb-2">
                          The Challenge
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {selectedProject.challenge}
                        </p>
                      </div>

                      <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 sm:p-5">
                        <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#e2b755] mb-2">
                          Architectural Solution
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {selectedProject.solution}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-[#d4af37]/25 bg-[#d4af37]/[0.06] p-4 sm:p-5">
                      <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#fce89f] mb-3 flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-[#e2b755]" />
                        <span>Measurable Business Outcomes</span>
                      </div>
                      <div className="space-y-2">
                        {selectedProject.results.map((res) => (
                          <div key={res} className="flex items-center gap-2.5 text-xs text-slate-200">
                            <CheckCircle2 className="h-4 w-4 text-[#e2b755] shrink-0" />
                            <span>{res}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-2">
                        Technology Stack
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-[#fce89f]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="shrink-0 border-t border-white/[0.08] bg-[#06070a] px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      className="sm:hidden rounded-full border border-white/15 bg-white/5 px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-slate-300 cursor-pointer"
                    >
                      Close
                    </button>
                    <span className="font-mono text-[11px] text-slate-400 hidden sm:inline">
                      Ready to engineer your flagship platform?
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedProject(null);
                        scrollToContact();
                      }}
                      className="rounded-full bg-gradient-to-r from-[#b8860b] via-[#e2b755] to-[#996515] px-5 sm:px-6 py-2.5 font-sans text-xs font-bold uppercase tracking-wider text-[#140e04] shadow-[0_0_20px_rgba(212,175,55,0.4)] cursor-pointer"
                    >
                      Start Similar Project &rarr;
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}

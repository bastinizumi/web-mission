import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const startTime = performance.now();
    const duration = 850; // Crisp sub-second luxury reveal matching 00:00 -> 00:01 video tempo
    let rafId;

    const tick = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Fast start, silky deceleration near 100%
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.round(eased * 100);
      setProgress(val);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          if (onComplete) onComplete();
        }, 120);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-[#040507] p-6 sm:p-12 select-none"
        >
          {/* Ambient 24K Gold Glow */}
          <div className="pointer-events-none absolute -top-20 -left-20 h-[420px] w-[420px] rounded-full bg-[#d4af37]/10 blur-[140px]" />

          {/* Framed Architectural Viewport Loader (Matches Video 00:00 Frame) */}
          <div className="relative h-[62vh] sm:h-[70vh] w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d12] shadow-[0_30px_100px_rgba(0,0,0,0.95)] flex flex-col justify-between p-6 sm:p-10">
            {/* Background faint giant brand watermark */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
              <span className="font-display text-[13vw] sm:text-[9.5rem] font-bold tracking-widest text-white/[0.03] uppercase whitespace-nowrap">
                WEB MISSION
              </span>
            </div>

            {/* Sweeping Left-Side Luminous 24K Gold Gradient Reveal Column (Exact 00:00 Video Motif) */}
            <motion.div
              style={{ width: `${Math.max(18, progress * 0.28)}%` }}
              className="pointer-events-none absolute inset-y-0 left-0 bg-gradient-to-b from-[#0b0d12] via-[#2b210e] to-[#d4af37]/45 border-r border-[#fce89f]/25 transition-[width] duration-75"
            />

            {/* Top Percentage Readout & Crest */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="font-display text-4xl sm:text-6xl font-light tracking-tight text-white tabular-nums">
                {progress}%
              </span>

              <div className="flex items-center gap-2.5 opacity-95">
                <img
                  src="/images/web-mission-emblem-transparent.png"
                  alt="Web Mission Emblem"
                  className="h-8 w-8 object-contain drop-shadow-[0_0_12px_rgba(212,175,55,0.75)]"
                />
                <span className="font-mono text-[11px] font-medium tracking-[0.22em] text-[#fce89f] uppercase hidden sm:inline">
                  WEB MISSION STUDIO
                </span>
              </div>
            </div>

            {/* Bottom Minimal Loading Micro Status */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#fce89f] animate-pulse shadow-[0_0_8px_#d4af37]" />
                <span className="font-mono text-[11px] font-medium tracking-[0.25em] text-slate-100 uppercase">
                  LOADING...
                </span>
              </div>

              <span className="font-mono text-[11px] text-slate-300 uppercase tracking-widest">
                SPATIAL ENGINE READY
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import React from 'react';
import { motion } from 'framer-motion';

const TESTIMONIALS = {
  featured: {
    quote:
      'Web Mission completely transformed our commercial online inquiries. Within 60 days of launching our interactive portal, qualified client leads increased by over 340% while page load dropped under a second.',
    author: 'Karthik Subramanian',
    role: 'Managing Director • Enerjoy CleanTech',
  },
  secondary: [
    {
      quote:
        'Their Chennai engineering team rebuilt our EdTech assessment portal from the ground up, effortlessly handling 25,000+ simultaneous exam takers with zero lag.',
      author: 'Suresh Narayanan',
      role: 'Academic Founder • Keystone IAS Academy',
    },
    {
      quote:
        'The level of 3D visual taste and responsive craftsmanship set our architecture studio apart instantly in the ultra-luxury market.',
      author: 'Ananya Radhakrishnan',
      role: 'Principal Architect • Twinstone Interiors',
    },
  ],
};

export default function TestimonialsSection() {
  return (
    <section
      aria-label="Client Testimonials"
      className="relative z-10 w-full text-white py-20 sm:py-32 px-5 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-[1380px] w-full">
        {/* Heading (Matches Video 00:30 - 00:32 + 24K Gold Brand Highlight) */}
        <div className="mb-12 sm:mb-16 max-w-md">
          <span className="block font-mono text-[10px] tracking-[0.25em] text-[#e2b755] uppercase mb-2.5">
            CLIENT VOICES
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-normal tracking-tight text-white leading-[1.12]">
            What our clients
            <span className="block bg-gradient-to-r from-[#fff2be] via-[#e2b755] to-[#d4af37] bg-clip-text text-transparent font-medium">
              say about us
            </span>
          </h2>
        </div>

        {/* Asymmetric 2-Column Editorial Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {/* Left Featured Tall Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5 rounded-2xl border border-white/[0.08] bg-[#090b10]/90 p-7 sm:p-9 flex flex-col justify-between min-h-[320px] hover:border-[#d4af37]/35 transition-colors"
          >
            <div>
              <span className="block font-serif text-5xl leading-none text-[#d4af37]/60 select-none mb-5">
                &ldquo;
              </span>
              <p className="font-sans text-sm sm:text-base text-slate-100 leading-relaxed">
                {TESTIMONIALS.featured.quote}
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-white/[0.06]">
              <div className="font-display text-[15px] font-semibold text-[#fce89f]">
                {TESTIMONIALS.featured.author}
              </div>
              <div className="font-sans text-xs sm:text-[13px] text-slate-300 mt-0.5">
                {TESTIMONIALS.featured.role}
              </div>
            </div>
          </motion.div>

          {/* Right Stacked Twin Cards */}
          <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
            {TESTIMONIALS.secondary.map((item, idx) => (
              <motion.div
                key={item.author}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: 0.1 * (idx + 1) }}
                className="flex-1 rounded-2xl border border-white/[0.08] bg-[#090b10]/90 p-7 sm:p-9 flex flex-col justify-between hover:border-[#d4af37]/35 transition-colors"
              >
                <p className="font-sans text-sm sm:text-base text-slate-100 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>

                <div className="mt-6 pt-4 border-t border-white/[0.06]">
                  <div className="font-display text-[15px] font-semibold text-[#fce89f]">
                    {item.author}
                  </div>
                  <div className="font-sans text-xs sm:text-[13px] text-slate-300 mt-0.5">
                    {item.role}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

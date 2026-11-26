import React, { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import MorphingParticleEngine from './components/3d/MorphingParticleEngine';
import Preloader from './components/common/Preloader';
import Navbar from './components/layout/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import ProjectsSection from './components/ProjectsSection';
import TestimonialsSection from './components/TestimonialsSection';
import TrustedHorizonSection from './components/TrustedHorizonSection';
import CtaWaveSection from './components/CtaWaveSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/layout/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  // Silky smooth kinetic scrolling synced cleanly with GSAP ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    window.__lenis = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#040507] text-white font-sans selection:bg-[#d4af37] selection:text-[#040507] overflow-x-clip">
      {/* 00: Cinematic Frame Loader matching Video Intro */}
      <Preloader />

      {/* 3D WebGL Morphing Sparkle Backdrop Engine (Hero Sphere -> 6 Services Shapes in 24K Gold) */}
      <MorphingParticleEngine />

      {/* Minimal Luxury Top Bar with Interactive Mega Dropdown */}
      <Navbar />

      {/* Main Spatial Agency Flow Matching Reference Architecture */}
      <main className="relative z-10">
        {/* 01: Hero — Colossal Brand Watermark + 3D Neural Sphere + Editorial Headline */}
        <HeroSection />

        {/* 02: Our Services — Pinned 3D Sparkle Shapes (Cube, </>, Growth Chart, DNA Helix, Star Trio, Constellation Globe) */}
        <ServicesSection />

        {/* 03: Case Studies — Interactive Split Showcase List & High-Res Viewport */}
        <ProjectsSection />

        {/* 04: Client Voices — Asymmetric Editorial Testimonials */}
        <TestimonialsSection />

        {/* 05: Trusted by Visionary Brands — Luminous 24K Gold Horizon Arc */}
        <TrustedHorizonSection />

        {/* 06: CTA Wave — Flowing 24K Liquid Gold Light Ribbon */}
        <CtaWaveSection />

        {/* 07: Company & Story — Manifesto, Chennai-to-World Dot Matrix Map, Highlights & Core Beliefs */}
        <AboutSection />

        {/* 08: Contact & Brief — Chennai HQ Channels + Brief Inquiry Form */}
        <ContactSection />
      </main>

      {/* 09: Finale & Footer — "Let's Create Something That Matters" + Live Chennai IST Clock */}
      <Footer />
    </div>
  );
}

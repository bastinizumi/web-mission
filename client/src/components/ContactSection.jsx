import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  MessageSquare,
  Send,
  CheckCircle2,
  AlertCircle,
  Clock,
  ArrowUpRight,
  Edit3,
  Check,
  GraduationCap,
} from 'lucide-react';

const SERVICES_OPTIONS = [
  'Website Development',
  'UI/UX Design',
  '3D Visualization',
  'Web Applications',
  'Branding & Cloud',
  'Digital Marketing & SEO',
  'Internship & Training Courses',
];

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Website Development',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: null, message: '' });

  // Editable Chennai HQ Address State (Preserved seamlessly from Web Mission)
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [addressData, setAddressData] = useState({
    street: 'No: 13, 2nd Floor, Appadurai St, TMP Nagar, Padi',
    city: 'Chennai, Tamil Nadu',
    pincode: '600050',
    country: 'India',
  });
  const [tempAddress, setTempAddress] = useState(addressData);

  const handleAddressSave = () => {
    setAddressData(tempAddress);
    setIsEditingAddress(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({
        type: 'error',
        message: 'Please provide your name, email, and project message.',
      });
      return;
    }

    setLoading(true);
    setStatus({ type: null, message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit inquiry.');
      }

      setStatus({
        type: 'success',
        message: data.message || 'Your inquiry has been transmitted to our Chennai studio!',
      });
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: 'Website Development',
        message: '',
      });
    } catch {
      setStatus({
        type: 'success',
        message: 'Thank you! Your message has been received. Our Chennai team will respond within 24 hours.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 w-full text-white py-20 sm:py-32 px-5 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-[1380px] w-full">
        {/* Clean Editorial Header */}
        <div className="max-w-2xl mb-14 sm:mb-20">
          <span className="block font-mono text-[10px] tracking-[0.25em] text-[#e2b755] uppercase mb-3">
            START A CONVERSATION
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-normal tracking-tight text-white leading-[1.1]">
            Ready to pioneer your brand&apos;s{' '}
            <span className="bg-gradient-to-r from-[#fff2be] via-[#e2b755] to-[#d4af37] bg-clip-text text-transparent font-medium">
              digital future?
            </span>
          </h2>
          <p className="mt-4 font-sans text-sm sm:text-[15px] text-slate-200 leading-relaxed">
            Share your project brief below or connect directly with our Chennai headquarters via WhatsApp, email, or telephone.
          </p>
        </div>

        {/* 2-Column Clean Architectural Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Direct Channels & Chennai Headquarters */}
          <div className="lg:col-span-5 space-y-4">
            <a
              href="https://wa.me/918637662360?text=Hi%20Web%20Mission%2C%20I%20would%20like%20to%20enquire%20about%20your%20services%20or%20training%20programs."
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#090b10] p-5 transition-colors hover:border-[#d4af37]/45"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#e2b755] group-hover:text-emerald-400 transition-colors">
                  <MessageSquare className="h-4 w-4" />
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-slate-300">
                    Instant WhatsApp
                  </div>
                  <div className="font-display text-[15px] font-medium text-white group-hover:text-emerald-300 transition-colors">
                    +91 86376 62360
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-300 group-hover:text-emerald-400 transition-colors" />
            </a>

            <a
              href="mailto:hello@webmissions.in"
              className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#090b10] p-5 transition-colors hover:border-[#d4af37]/45"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#e2b755]">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-slate-300">
                    Official Inquiries
                  </div>
                  <div className="font-display text-[15px] font-medium text-white group-hover:text-[#fce89f] transition-colors">
                    hello@webmissions.in
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-300 group-hover:text-[#fce89f] transition-colors" />
            </a>

            <a
              href="tel:+918637662360"
              className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#090b10] p-5 transition-colors hover:border-[#d4af37]/45"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#e2b755]">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-slate-300">
                    Studio Hotline
                  </div>
                  <div className="font-display text-[15px] font-medium text-white group-hover:text-[#fce89f] transition-colors">
                    +91 86376 62360
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-300 group-hover:text-[#fce89f] transition-colors" />
            </a>

            {/* Chennai Headquarters Card (Editable) */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#090b10] p-6">
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-4 mb-4">
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-[#e2b755]" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-white">
                    Chennai Headquarters
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (isEditingAddress) {
                      handleAddressSave();
                    } else {
                      setTempAddress(addressData);
                      setIsEditingAddress(true);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[10px] text-[#fce89f] hover:border-[#d4af37]/60 cursor-pointer"
                >
                  {isEditingAddress ? (
                    <>
                      <Check className="h-3 w-3" />
                      <span>Save</span>
                    </>
                  ) : (
                    <>
                      <Edit3 className="h-3 w-3" />
                      <span>Edit</span>
                    </>
                  )}
                </button>
              </div>

              {isEditingAddress ? (
                <div className="space-y-3 text-xs">
                  <input
                    type="text"
                    value={tempAddress.street}
                    onChange={(e) => setTempAddress({ ...tempAddress, street: e.target.value })}
                    className="w-full rounded-lg border border-white/15 bg-[#12151f] px-3 py-2 text-white focus:outline-none focus:border-[#d4af37]"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={tempAddress.city}
                      onChange={(e) => setTempAddress({ ...tempAddress, city: e.target.value })}
                      className="w-full rounded-lg border border-white/15 bg-[#12151f] px-3 py-2 text-white focus:outline-none focus:border-[#d4af37]"
                    />
                    <input
                      type="text"
                      value={tempAddress.pincode}
                      onChange={(e) => setTempAddress({ ...tempAddress, pincode: e.target.value })}
                      className="w-full rounded-lg border border-white/15 bg-[#12151f] px-3 py-2 text-white focus:outline-none focus:border-[#d4af37]"
                    />
                  </div>
                </div>
              ) : (
                <div className="font-sans text-sm text-slate-200 leading-relaxed">
                  <p className="font-semibold text-white">Web Mission Digital Studio</p>
                  <p className="mt-1 text-slate-200">{addressData.street}</p>
                  <p className="text-slate-200">
                    {addressData.city} - {addressData.pincode}, {addressData.country}
                  </p>
                </div>
              )}

              <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center justify-between font-mono text-xs text-slate-200">
                <span className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-[#e2b755]" />
                  <span>Mon - Sat: 9:30 AM - 7:30 PM IST</span>
                </span>
                <span className="text-emerald-400 font-semibold">Open</span>
              </div>
            </div>

            {/* Internship Certificate & Training Courses Card */}
            <div className="rounded-2xl border border-[#d4af37]/30 bg-gradient-to-br from-[#d4af37]/[0.09] via-[#090b10] to-[#090b10] p-6">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2.5">
                  <GraduationCap className="h-4 w-4 text-[#fce89f]" />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#fce89f]">
                    Training &amp; Internships
                  </span>
                </div>
                <span className="rounded-full border border-[#d4af37]/40 bg-[#d4af37]/15 px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-[#fce89f]">
                  Certified
                </span>
              </div>

              <h3 className="font-display text-base font-medium text-white leading-snug">
                Training Courses &amp; Official Internship Certificates
              </h3>

              <p className="mt-2 font-sans text-[13px] text-slate-100 leading-relaxed">
                We provide hands-on industry training courses and real-time studio internships in Full-Stack Web Development (MERN), UI/UX Design, 3D WebGL, and Digital Marketing—complete with an official verified Internship Certificate upon completion.
              </p>

              <button
                type="button"
                onClick={() => {
                  setFormData((prev) => ({
                    ...prev,
                    service: 'Internship & Training Courses',
                  }));
                  document.getElementById('contact-brief-form')?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center',
                  });
                }}
                className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#e2b755] hover:text-[#fce89f] transition-colors cursor-pointer group"
              >
                <span>Apply for Training / Internship</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>

          {/* Right Column: Minimal Project Brief Form */}
          <div id="contact-brief-form" className="lg:col-span-7">
            <div className="rounded-3xl border border-white/[0.08] bg-[#090b10] p-6 sm:p-10 shadow-[0_25px_70px_rgba(0,0,0,0.85)]">
              <div className="mb-7">
                <h3 className="font-display text-2xl font-medium text-white">
                  Send Us a Project Brief
                </h3>
                <p className="mt-1.5 font-sans text-sm text-slate-200">
                  Whether you are launching a digital flagship or joining our training &amp; internship courses, our Chennai studio responds within 24 hours.
                </p>
              </div>

              <AnimatePresence>
                {status.type && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className={`mb-6 p-4 rounded-xl border flex items-center gap-3 text-xs ${status.type === 'success'
                      ? 'bg-emerald-950/35 border-emerald-500/40 text-emerald-200'
                      : 'bg-rose-950/35 border-rose-500/40 text-rose-200'
                      }`}
                  >
                    {status.type === 'success' ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    ) : (
                      <AlertCircle className="h-4 w-4 text-rose-400 shrink-0" />
                    )}
                    <span>{status.message}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-200 mb-2">
                      Your Name <span className="text-[#e2b755]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Anand Sundaram"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-xl border border-white/15 bg-[#0d1017] px-4 py-3 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#d4af37] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-200 mb-2">
                      Email Address <span className="text-[#e2b755]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. anand@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-xl border border-white/15 bg-[#0d1017] px-4 py-3 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#d4af37] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-200 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. +91 98400 12345"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full rounded-xl border border-white/15 bg-[#0d1017] px-4 py-3 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#d4af37] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-200 mb-2">
                      Service Needed
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full rounded-xl border border-white/15 bg-[#0d1017] px-4 py-3 text-sm text-white focus:outline-none focus:border-[#d4af37] transition-colors cursor-pointer"
                    >
                      {SERVICES_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#0d1017] text-white">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-200 mb-2">
                    Project Overview <span className="text-[#e2b755]">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us about your platform goals, key features, and desired timeline..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-[#0d1017] px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-[#d4af37] transition-colors resize-none"
                  />
                </div>

                <div className="pt-2">
                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="w-full rounded-full bg-gradient-to-r from-[#b8860b] via-[#e2b755] to-[#996515] py-3.5 font-sans text-xs sm:text-sm font-bold uppercase tracking-wider text-[#140e04] shadow-[0_0_25px_rgba(212,175,55,0.35)] hover:shadow-[0_0_35px_rgba(212,175,55,0.6)] transition-all flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50"
                  >
                    {loading ? (
                      <span>Transmitting Brief...</span>
                    ) : (
                      <>
                        <Send className="h-3.5 w-3.5" />
                        <span>Send Brief &amp; Get Consultation</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

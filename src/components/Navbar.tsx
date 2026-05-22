"use client";

import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

function QuoteModal({ onClose }: { onClose: () => void }) {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => { setSubmitting(false); setSubmitted(true); }, 1200);
  };

  return (
    <div
      ref={overlayRef}
      onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}
      className="fixed inset-0 z-[999] flex items-start sm:items-center justify-center p-4 pt-8 sm:pt-4 bg-black/70 backdrop-blur-sm overflow-y-auto"
      style={{ animation: "fadeInOverlay 0.2s ease both" }}
    >
      <div
        className="relative w-full max-w-lg bg-white rounded-[1.5rem] sm:rounded-[2rem] shadow-2xl overflow-hidden my-auto"
        style={{ animation: "slideUpModal 0.3s cubic-bezier(0.22,1,0.36,1) both" }}
      >
        {/* top red bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#d90928] to-[#9e0419]" />

        {/* close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 h-9 w-9 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-400 hover:text-black hover:border-gray-300 transition-colors z-10"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <div className="px-8 py-8">
          {submitted ? (
            <div className="text-center py-8 flex flex-col items-center">
              <div className="h-16 w-16 rounded-full bg-green-50 border border-green-200 flex items-center justify-center mb-5">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h3 className="text-2xl font-black text-black mb-2">Request Sent!</h3>
              <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
                Our team will review your request and respond within <span className="font-bold text-black">24 hours</span>.
              </p>
              <button
                onClick={onClose}
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-black text-white px-7 py-3 text-sm font-bold hover:bg-[#d90928] transition-colors"
              >
                Close
              </button>
            </div>
          ) : (
            <>
              {/* header */}
              <div className="mb-7">
                <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#d90928] mb-2">
                  <span className="h-px w-5 bg-[#d90928]" /> Quick Enquiry
                </span>
                <h2 className="text-2xl font-black text-black leading-tight">Get a Quote</h2>
                <p className="mt-1 text-sm text-gray-400">Fill in your requirement — we respond in under 24 hours.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">Full Name *</label>
                    <input
                      required
                      type="text"
                      placeholder="Jane Smith"
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-black placeholder-gray-300 focus:border-[#d90928] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#d90928]/10 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">Company</label>
                    <input
                      type="text"
                      placeholder="Your Company"
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-black placeholder-gray-300 focus:border-[#d90928] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#d90928]/10 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">Email *</label>
                  <input
                    required
                    type="email"
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-black placeholder-gray-300 focus:border-[#d90928] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#d90928]/10 transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">Phone</label>
                    <input
                      type="tel"
                      placeholder="+1 555 000 0000"
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-black placeholder-gray-300 focus:border-[#d90928] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#d90928]/10 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">Product</label>
                    <select className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-black focus:border-[#d90928] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#d90928]/10 transition-all appearance-none">
                      <option>Tea</option>
                      <option>Coffee</option>
                      <option>Spices</option>
                      <option>Marine Products</option>
                      <option>Rubber</option>
                      <option>Agri & Processed Foods</option>
                      <option>Tobacco</option>
                      <option>Coir Products</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">Message</label>
                  <textarea
                    rows={3}
                    placeholder="Quantity, destination, packaging preferences..."
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-black placeholder-gray-300 focus:border-[#d90928] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#d90928]/10 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-full bg-[#d90928] text-white py-4 text-sm font-bold shadow-lg shadow-[#d90928]/25 hover:bg-[#aa0000] hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>Send Quote Request →</>
                  )}
                </button>

                <p className="text-center text-[11px] text-gray-300">
                  By submitting you agree to be contacted by the CKM team.
                </p>
              </form>
            </>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeInOverlay { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUpModal { from { opacity: 0; transform: translateY(24px) scale(0.97); } to { opacity: 1; transform: translateY(0) scale(1); } }
      `}</style>
    </div>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all bg-white border-b ${
          scrolled ? "border-line shadow-sm" : "border-line/60"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 lg:px-8 h-20 flex items-center justify-between">
          <a href="/" className="flex items-center">
            <Logo />
          </a>

          <nav className="hidden lg:flex items-center gap-9">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-ink-2 hover:text-brand transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => setQuoteOpen(true)}
              className="inline-flex items-center gap-2 rounded-full brand-gradient text-white text-sm font-semibold px-5 py-2.5 shadow-md shadow-brand/20 hover:shadow-lg hover:-translate-y-0.5 transition-all"
            >
              Get a Quote
              <span aria-hidden>→</span>
            </button>
          </div>

          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-md border border-line bg-white"
          >
            <span className="sr-only">Menu</span>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              ) : (
                <>
                  <path d="M4 7h16" strokeLinecap="round" />
                  <path d="M4 12h16" strokeLinecap="round" />
                  <path d="M4 17h16" strokeLinecap="round" />
                </>
              )}
            </svg>
          </button>
        </div>

        {open && (
          <div className="lg:hidden border-t border-line bg-white">
            <nav className="px-5 py-4 flex flex-col gap-1">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="px-3 py-3 rounded-md text-base font-medium text-ink-2 hover:bg-surface"
                >
                  {l.label}
                </a>
              ))}
              <button
                onClick={() => { setOpen(false); setQuoteOpen(true); }}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full brand-gradient text-white text-sm font-semibold px-5 py-3"
              >
                Get a Quote →
              </button>
            </nav>
          </div>
        )}
      </header>

      {quoteOpen && <QuoteModal onClose={() => setQuoteOpen(false)} />}
    </>
  );
}

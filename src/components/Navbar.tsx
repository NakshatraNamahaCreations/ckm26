"use client";

import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { PRODUCT_CATEGORIES } from "@/data/products";

// Single source of truth — always in sync with the data file & route IDs
const NAV_PRODUCTS = PRODUCT_CATEGORIES.map((c) => ({
  id:    c.id,
  title: c.title,
  count: c.navCount,
  color: c.color,
}));

// ── Quote modal ────────────────────────────────────────────────────────────
function QuoteModal({ onClose }: { onClose: () => void }) {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") ?? ""),
      company: String(fd.get("company") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      commodity: String(fd.get("product") ?? ""),
      message: String(fd.get("message") ?? ""),
      source: "navbar",
    };
    setSubmitting(true);
    setError(null);
    try {
      const endpoint = process.env.NEXT_PUBLIC_MAIL_ENDPOINT ?? "/api/send-mail";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? `Request failed (${res.status})`);
      }
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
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
        <div className="h-1.5 w-full bg-gradient-to-r from-[#d90928] to-[#9e0419]" />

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
                    <input required name="name" type="text" placeholder="Jane Smith"
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-black placeholder-gray-300 focus:border-[#d90928] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#d90928]/10 transition-all" />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">Company</label>
                    <input name="company" type="text" placeholder="Your Company"
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-black placeholder-gray-300 focus:border-[#d90928] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#d90928]/10 transition-all" />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">Email *</label>
                  <input required name="email" type="email" placeholder="you@company.com"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-black placeholder-gray-300 focus:border-[#d90928] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#d90928]/10 transition-all" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">Phone</label>
                    <input name="phone" type="tel" placeholder="+1 555 000 0000"
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-black placeholder-gray-300 focus:border-[#d90928] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#d90928]/10 transition-all" />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">Product</label>
                    <select name="product" className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-black focus:border-[#d90928] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#d90928]/10 transition-all appearance-none">
                      {NAV_PRODUCTS.map((p) => (
                        <option key={p.id} value={p.title}>{p.title}</option>
                      ))}
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">Message *</label>
                  <textarea required name="message" rows={3} placeholder="Quantity, destination, packaging preferences..."
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-black placeholder-gray-300 focus:border-[#d90928] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#d90928]/10 transition-all resize-none" />
                </div>

                {error && (
                  <div role="alert" className="rounded-xl border border-[#d90928]/40 bg-[#d90928]/5 px-4 py-3 text-xs font-medium text-[#d90928]">
                    {error}
                  </div>
                )}

                <button type="submit" disabled={submitting}
                  className="w-full rounded-full bg-[#d90928] text-white py-4 text-sm font-bold shadow-lg shadow-[#d90928]/25 hover:bg-[#aa0000] hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed">
                  {submitting ? (
                    <><div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Sending...</>
                  ) : <>Send Quote Request →</>}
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

// ── Products mega-dropdown ─────────────────────────────────────────────────
function ProductsDropdown({ visible }: { visible: boolean }) {
  return (
    <div
      className="absolute top-full mt-3 rounded-2xl bg-white overflow-hidden"
      style={{
        /* position: centered under "Products" but kept inside viewport */
        left: "50%",
        width: "820px",
        opacity: visible ? 1 : 0,
        visibility: visible ? "visible" : "hidden",
        transform: visible
          ? "translateX(-50%) translateY(0) scale(1)"
          : "translateX(-50%) translateY(8px) scale(0.97)",
        transition: visible
          ? "opacity 0.2s ease-out, transform 0.26s cubic-bezier(0.22,1,0.36,1), visibility 0s"
          : "opacity 0.16s ease-in, transform 0.2s ease-in, visibility 0s 0.18s",
        boxShadow: "0 20px 60px -8px rgba(0,0,0,0.22), 0 6px 20px -4px rgba(0,0,0,0.08)",
        border: "1px solid rgba(0,0,0,0.06)",
        pointerEvents: visible ? "auto" : "none",
        zIndex: 60,
      }}
    >
      {/* caret */}
      <div
        className="absolute -top-[6px] left-1/2 -translate-x-1/2 h-3 w-3 rotate-45 rounded-sm"
        style={{ background: "#d90928" }}
      />

      {/* ── compact header ── */}
      <div
        className="relative flex items-center justify-between px-5 py-3 overflow-hidden"
        style={{ background: "linear-gradient(120deg,#d90928 0%,#9e0419 100%)" }}
      >
        {/* decorative circles */}
        <div className="absolute -right-4 -top-5 h-20 w-20 rounded-full bg-white/10 pointer-events-none" />
        <div className="absolute right-16 bottom-0 h-10 w-10 rounded-full bg-white/8 pointer-events-none" />

        <div className="relative flex items-center gap-3">
          {/* small grid icon */}
          <div className="h-7 w-7 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
            <svg className="h-3.5 w-3.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
            </svg>
          </div>
          <div>
            <div className="text-[9px] font-bold uppercase tracking-[0.22em] text-white/60 leading-none mb-0.5">CKM Exports &amp; Imports</div>
            <div className="text-sm font-black text-white leading-none">Our Products</div>
          </div>
        </div>

        <div className="relative flex items-center gap-2">
          <span className="text-[10px] font-bold text-white/75 bg-white/15 border border-white/20 px-2.5 py-0.5 rounded-full">
            {NAV_PRODUCTS.length} categories
          </span>
          <a
            href="/products"
            className="inline-flex items-center gap-1 text-[10px] font-bold text-white bg-white/20 hover:bg-white/30 border border-white/25 px-3 py-1 rounded-full transition-colors"
          >
            View All →
          </a>
        </div>
      </div>

      {/* ── 3-column category grid ── */}
      <div className="p-3 grid grid-cols-3 gap-0.5">
        {NAV_PRODUCTS.map((p) => (
          <a
            key={p.id}
            href={`/products/${p.id}`}
            className="group relative flex items-center gap-2.5 rounded-xl px-3 py-2 hover:bg-gray-50 transition-all duration-150 overflow-hidden"
          >
            {/* colored left accent bar on hover */}
            <div
              className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-0 rounded-r-full opacity-0 group-hover:h-[60%] group-hover:opacity-100 transition-all duration-200"
              style={{ background: p.color }}
            />

            {/* colored icon square */}
            <div
              className="h-7 w-7 rounded-lg shrink-0 flex items-center justify-center transition-transform duration-200 group-hover:scale-110"
              style={{ background: `${p.color}18` }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ background: p.color }}
              />
            </div>

            {/* text */}
            <div className="min-w-0 flex-1">
              <div
                className="text-[12px] font-semibold text-gray-700 group-hover:font-bold leading-tight truncate transition-colors"
                style={{ color: undefined }}
              >
                {p.title}
              </div>
              <div className="text-[10px] text-gray-400 leading-none mt-0.5">{p.count}</div>
            </div>

            {/* tiny count pill — appears on hover */}
            <span
              className="shrink-0 text-[9px] font-bold px-1.5 py-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-150 whitespace-nowrap"
              style={{ background: `${p.color}18`, color: p.color }}
            >
              {p.count.split(" ")[0]}
            </span>
          </a>
        ))}
      </div>

      {/* ── footer ── */}
      <div className="flex items-center justify-between px-4 py-2.5 border-t border-gray-100 bg-gray-50/70">
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
          <span className="text-[10px] text-gray-400 font-medium">All products in stock · Ready to export</span>
        </div>
        <a
          href="/products"
          className="inline-flex items-center gap-1 text-[11px] font-bold text-[#d90928] hover:gap-2 transition-all duration-150"
        >
          View full catalogue
          <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </div>
  );
}

// ── Navbar ─────────────────────────────────────────────────────────────────
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleProductsEnter = () => {
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
    setProductsMenuOpen(true);
  };

  const handleProductsLeave = () => {
    leaveTimer.current = setTimeout(() => setProductsMenuOpen(false), 300);
  };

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

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {/* Home */}
            <a href="/" className="text-sm font-medium text-ink-2 hover:text-brand transition-colors">
              Home
            </a>

            {/* About */}
            <a href="/about" className="text-sm font-medium text-ink-2 hover:text-brand transition-colors">
              About
            </a>

            {/* Products — with dropdown */}
            <div
              className="relative"
              onMouseEnter={handleProductsEnter}
              onMouseLeave={handleProductsLeave}
            >
              <a
                href="/products/#products-grid"
                className={`flex items-center gap-1 text-sm font-medium transition-colors ${
                  productsMenuOpen ? "text-brand" : "text-ink-2 hover:text-brand"
                }`}
              >
                Products
                <svg
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${productsMenuOpen ? "rotate-180 text-brand" : ""}`}
                  viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </a>

              <ProductsDropdown visible={productsMenuOpen} />
            </div>

            {/* Services */}
            <a href="/services" className="text-sm font-medium text-ink-2 hover:text-brand transition-colors">
              Services
            </a>

            {/* Contact */}
            <a href="/contact" className="text-sm font-medium text-ink-2 hover:text-brand transition-colors">
              Contact
            </a>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => setQuoteOpen(true)}
              className="inline-flex items-center gap-2 rounded-full brand-gradient text-white text-sm font-semibold px-5 py-2.5 shadow-md shadow-brand/20 hover:shadow-lg hover:-translate-y-0.5 transition-all"
            >
              Get a Quote
              <span aria-hidden>→</span>
            </button>
          </div>

          {/* Hamburger */}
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

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden border-t border-line bg-white">
            <nav className="px-5 py-4 flex flex-col gap-1">
              <a href="/" onClick={() => setOpen(false)}
                className="px-3 py-3 rounded-md text-base font-medium text-ink-2 hover:bg-surface">
                Home
              </a>
              <a href="/about" onClick={() => setOpen(false)}
                className="px-3 py-3 rounded-md text-base font-medium text-ink-2 hover:bg-surface">
                About
              </a>

              {/* Products accordion */}
              <div>
                <button
                  onClick={() => setMobileProductsOpen((v) => !v)}
                  className="w-full flex items-center justify-between px-3 py-3 rounded-md text-base font-medium text-ink-2 hover:bg-surface"
                >
                  <span>Products</span>
                  <svg
                    className={`h-4 w-4 transition-transform duration-200 ${mobileProductsOpen ? "rotate-180" : ""}`}
                    viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>

                {mobileProductsOpen && (
                  <div className="mt-1 mb-2 ml-3 rounded-xl border border-line overflow-hidden bg-gray-50">
                    {/* mini header */}
                    <div className="bg-[#d90928] px-4 py-2.5 flex items-center justify-between">
                      <span className="text-xs font-black text-white">All Categories</span>
                      <span className="text-[10px] text-white/70 font-bold">{NAV_PRODUCTS.length} total</span>
                    </div>
                    <div className="py-1">
                      {NAV_PRODUCTS.map((p) => (
                        <a
                          key={p.id}
                          href={`/products/${p.id}`}
                          onClick={() => { setOpen(false); setMobileProductsOpen(false); }}
                          className="flex items-center gap-3 px-4 py-2.5 hover:bg-white transition-colors"
                        >
                          <span className="h-2 w-2 rounded-full shrink-0" style={{ background: p.color }} />
                          <span className="text-sm font-medium text-gray-700 flex-1">{p.title}</span>
                          <span className="text-[10px] text-gray-400">{p.count}</span>
                        </a>
                      ))}
                    </div>
                    <div className="border-t border-line px-4 py-2.5">
                      <a href="/products" onClick={() => { setOpen(false); setMobileProductsOpen(false); }}
                        className="text-xs font-bold text-[#d90928]">
                        View All Products →
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <a href="/services" onClick={() => setOpen(false)}
                className="px-3 py-3 rounded-md text-base font-medium text-ink-2 hover:bg-surface">
                Services
              </a>
              <a href="/contact" onClick={() => setOpen(false)}
                className="px-3 py-3 rounded-md text-base font-medium text-ink-2 hover:bg-surface">
                Contact
              </a>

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

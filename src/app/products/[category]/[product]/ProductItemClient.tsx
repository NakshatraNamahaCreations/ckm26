"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PRODUCT_CATEGORIES, slugify } from "@/data/products";

type Category = (typeof PRODUCT_CATEGORIES)[0];

/* ─── Professional SVG icons (no emojis) ────────────────────────────────── */
const Icon = {
  leaf: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6" />
    </svg>
  ),
  beaker: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M4.5 3h15" />
      <path d="M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3" />
      <path d="M6 14h12" />
    </svg>
  ),
  ship: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76" />
      <path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6" />
      <path d="M12 10v4M12 2v3" />
    </svg>
  ),
  lock: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  ),
  bolt: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
  package: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d="M16.5 9.4 7.55 4.24" />
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <path d="M3.27 6.96 12 12.01l8.73-5.05" />
      <path d="M12 22.08V12" />
    </svg>
  ),
};

/* ─── Enquiry form ─────────────────────────────────────────────────────── */
function EnquiryForm({ category, productName }: { category: Category; productName: string }) {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") ?? ""),
      company: String(fd.get("company") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      country: String(fd.get("country") ?? ""),
      quantity: String(fd.get("quantity") ?? ""),
      message: String(fd.get("message") ?? ""),
      productName,
      category: category.title,
      source: "product",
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

  if (submitted) {
    return (
      <div className="flex flex-col items-center text-center py-10 px-5 sm:px-6">
        <div
          className="h-14 w-14 sm:h-16 sm:w-16 rounded-full flex items-center justify-center mb-4 sm:mb-5 shadow-lg"
          style={{ background: `${category.color}15`, border: `2px solid ${category.color}40` }}
        >
          <svg className="h-6 w-6 sm:h-7 sm:w-7" style={{ color: category.color }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h3 className="text-lg sm:text-xl font-black text-gray-900 mb-2">Enquiry Sent!</h3>
        <p className="text-xs sm:text-sm text-gray-400 max-w-xs leading-relaxed">
          We&apos;ll respond about <span className="font-bold" style={{ color: category.color }}>{productName}</span> within <strong className="text-gray-700">24 hours</strong>.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-5 text-xs sm:text-sm font-bold px-5 py-2 rounded-full text-white hover:-translate-y-0.5 transition-all"
          style={{ background: category.color }}
        >
          Send Another →
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="p-4 sm:p-5 space-y-3.5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">Full Name *</label>
          <input required name="name" type="text" placeholder="Jane Smith"
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:bg-white transition-all"
            onFocus={e => { e.target.style.borderColor = category.color; e.target.style.boxShadow = `0 0 0 3px ${category.color}15`; }}
            onBlur={e => { e.target.style.borderColor = ""; e.target.style.boxShadow = ""; }} />
        </div>
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">Company</label>
          <input name="company" type="text" placeholder="Your Company"
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:bg-white transition-all"
            onFocus={e => { e.target.style.borderColor = category.color; e.target.style.boxShadow = `0 0 0 3px ${category.color}15`; }}
            onBlur={e => { e.target.style.borderColor = ""; e.target.style.boxShadow = ""; }} />
        </div>
      </div>

      <div>
        <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">Email *</label>
        <input required name="email" type="email" placeholder="you@company.com"
          className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:bg-white transition-all"
          onFocus={e => { e.target.style.borderColor = category.color; e.target.style.boxShadow = `0 0 0 3px ${category.color}15`; }}
          onBlur={e => { e.target.style.borderColor = ""; e.target.style.boxShadow = ""; }} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">Phone</label>
          <input name="phone" type="tel" placeholder="+1 555 000 0000"
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:bg-white transition-all"
            onFocus={e => { e.target.style.borderColor = category.color; e.target.style.boxShadow = `0 0 0 3px ${category.color}15`; }}
            onBlur={e => { e.target.style.borderColor = ""; e.target.style.boxShadow = ""; }} />
        </div>
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">Country</label>
          <input name="country" type="text" placeholder="Destination country"
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:bg-white transition-all"
            onFocus={e => { e.target.style.borderColor = category.color; e.target.style.boxShadow = `0 0 0 3px ${category.color}15`; }}
            onBlur={e => { e.target.style.borderColor = ""; e.target.style.boxShadow = ""; }} />
        </div>
      </div>

      <div>
        <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">Product</label>
        <div
          className="w-full rounded-xl border px-3 py-2.5 text-sm font-semibold flex items-center gap-2"
          style={{ borderColor: `${category.color}40`, background: `${category.color}08`, color: category.color }}
        >
          <span className="h-2 w-2 rounded-full shrink-0" style={{ background: category.color }} />
          <span className="truncate">{productName}</span>
        </div>
      </div>

      <div>
        <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">Quantity Required</label>
        <input name="quantity" type="text" placeholder="e.g. 5 MT, 1 container, 10,000 kg"
          className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:bg-white transition-all"
          onFocus={e => { e.target.style.borderColor = category.color; e.target.style.boxShadow = `0 0 0 3px ${category.color}15`; }}
          onBlur={e => { e.target.style.borderColor = ""; e.target.style.boxShadow = ""; }} />
      </div>

      <div>
        <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">Message / Requirements *</label>
        <textarea required name="message" rows={3} placeholder="Grade, packaging, delivery terms, special requirements..."
          className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:bg-white transition-all resize-none"
          onFocus={e => { e.target.style.borderColor = category.color; e.target.style.boxShadow = `0 0 0 3px ${category.color}15`; }}
          onBlur={e => { e.target.style.borderColor = ""; e.target.style.boxShadow = ""; }} />
      </div>

      {error && (
        <div role="alert" className="rounded-xl border px-4 py-3 text-xs font-medium"
          style={{ borderColor: `${category.color}55`, background: `${category.color}0d`, color: category.color }}>
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-full py-3 sm:py-3.5 text-sm font-black text-white flex items-center justify-center gap-2 hover:-translate-y-0.5 active:translate-y-0 transition-all disabled:opacity-70"
        style={{
          background: `linear-gradient(135deg, ${category.color} 0%, ${category.color}bb 100%)`,
          boxShadow: `0 8px 24px ${category.color}40`,
        }}
      >
        {submitting ? (
          <><div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Sending…</>
        ) : (
          <>Send Enquiry →</>
        )}
      </button>

      <p className="text-center text-[10px] text-gray-300">
        We respond within 24 hours. Details kept confidential.
      </p>
    </form>
  );
}

/* ─── Main client component ─────────────────────────────────────────────── */
export function ProductItemClient({ categoryId, productSlug }: { categoryId: string; productSlug: string }) {
  const category = PRODUCT_CATEGORIES.find((c) => c.id === categoryId);
  const productName = category?.items.find((item) => slugify(item) === productSlug);

  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    setLoaded(true);
    if (!category || !productName) window.location.href = "/products";
  }, [category, productName]);

  if (!category || !productName) return null;

  const otherItems = category.items.filter((i) => i !== productName);
  const relatedCategories = PRODUCT_CATEGORIES.filter((c) => c.id !== category.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-20 min-h-[340px] sm:min-h-[400px] lg:min-h-[480px] flex items-end">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={category.image}
            alt={category.title}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
            style={{ filter: "brightness(0.22)" }}
          />
          <div className="absolute inset-0"
            style={{ background: `linear-gradient(135deg, ${category.color}60 0%, #000000dd 70%)` }} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
        </div>

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-5 lg:px-8 pb-10 sm:pb-14 lg:pb-20">
          {/* breadcrumb */}
          <nav
            className="flex items-center flex-wrap gap-1.5 text-[10px] sm:text-[11px] font-semibold mb-6 sm:mb-8 transition-all duration-700"
            style={{ opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(-8px)" }}
          >
            <a href="/" className="text-white/40 hover:text-white transition-colors">Home</a>
            <span className="text-white/20">/</span>
            <a href="/products" className="text-white/40 hover:text-white transition-colors">Products</a>
            <span className="text-white/20">/</span>
            <a href={`/products/${category.id}`} className="text-white/40 hover:text-white transition-colors">{category.title}</a>
            <span className="text-white/20">/</span>
            <span className="font-bold" style={{ color: category.color }}>{productName}</span>
          </nav>

          <div
            className="transition-all duration-700"
            style={{ opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(20px)", transitionDelay: "80ms" }}
          >
            {/* category title only — no badge pill */}
            <div className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.22em] mb-3"
              style={{ color: category.color }}>
              {category.title}
            </div>

            <h1
              className="text-3xl sm:text-5xl lg:text-7xl font-black text-white leading-[0.95] tracking-tighter mb-3 sm:mb-4"
              style={{ opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(16px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)", transitionDelay: "140ms" }}
            >
              {productName}
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-white/55 max-w-xl leading-relaxed">
              Premium export-grade {productName} — sourced directly from certified producers, fully compliant, ready to ship worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ─────────────────────────────────────────────────── */}
      <div style={{ background: category.color }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-5 lg:px-8 py-3 sm:py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4">
          {category.features.map((f) => (
            <div key={f.label} className="flex items-baseline gap-2">
              <span className="text-[10px] sm:text-xs font-bold text-white/60 uppercase tracking-wider shrink-0">{f.label}:</span>
              <span className="text-xs sm:text-sm font-black text-white truncate">{f.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── MAIN CONTENT ──────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-5 lg:px-8 py-10 sm:py-14 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-start">

          {/* LEFT */}
          <div className="lg:col-span-7 space-y-8 sm:space-y-10">

            <div>
              <h2 className="text-xl sm:text-2xl font-black text-gray-900 mb-2 sm:mb-3">About {productName}</h2>
              <p className="text-sm sm:text-base text-gray-500 leading-relaxed">
                {productName} is one of the premium products within our {category.title} range. {category.description}
              </p>
            </div>

            <div>
              <h3 className="text-base sm:text-lg font-black text-gray-900 mb-3 sm:mb-4">Product Details</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { label: "Category", value: category.title },
                  { label: "Certification", value: category.certifications[0] },
                  ...category.features,
                ].map((f) => (
                  <div
                    key={f.label}
                    className="flex items-center gap-3 rounded-2xl border p-3 sm:p-4"
                    style={{ borderColor: `${category.color}20`, background: `${category.color}05` }}
                  >
                    <div
                      className="h-7 w-7 sm:h-8 sm:w-8 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: `${category.color}15` }}
                    >
                      <span className="h-2 w-2 rounded-full" style={{ background: category.color }} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400">{f.label}</div>
                      <div className="text-sm font-bold text-gray-800 truncate">{f.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-base sm:text-lg font-black text-gray-900 mb-3 sm:mb-4">Certifications & Compliance</h3>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {category.certifications.map((cert) => (
                  <div
                    key={cert}
                    className="flex items-center gap-2 sm:gap-2.5 rounded-2xl border px-3 sm:px-4 py-2 sm:py-3"
                    style={{ borderColor: `${category.color}30`, background: `${category.color}08` }}
                  >
                    <div
                      className="h-5 w-5 rounded-full flex items-center justify-center shrink-0"
                      style={{ background: `${category.color}25` }}
                    >
                      <svg className="h-3 w-3" style={{ color: category.color }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <span className="text-xs sm:text-sm font-bold" style={{ color: category.color }}>{cert}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <h3 className="text-base sm:text-lg font-black text-gray-900">
                  Other {category.title} Products
                </h3>
                <a
                  href={`/products/${category.id}`}
                  className="text-[11px] sm:text-xs font-bold hover:underline shrink-0 ml-2"
                  style={{ color: category.color }}
                >
                  View all →
                </a>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5">
                {otherItems.map((item) => (
                  <a
                    key={item}
                    href={`/products/${category.id}/${slugify(item)}`}
                    className="group flex items-center gap-2 sm:gap-2.5 rounded-xl border px-3 py-2.5 sm:px-3.5 sm:py-3 hover:-translate-y-0.5 transition-all duration-200"
                    style={{ borderColor: `${category.color}20` }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLAnchorElement).style.background = `${category.color}08`;
                      (e.currentTarget as HTMLAnchorElement).style.borderColor = `${category.color}50`;
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLAnchorElement).style.background = "";
                      (e.currentTarget as HTMLAnchorElement).style.borderColor = `${category.color}20`;
                    }}
                  >
                    <span className="h-1.5 w-1.5 rounded-full shrink-0" style={{ background: category.color }} />
                    <span className="text-[11px] sm:text-xs font-semibold text-gray-600 group-hover:text-gray-900 truncate transition-colors">{item}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Why CKM — professional SVG icons */}
            <div>
              <h3 className="text-base sm:text-lg font-black text-gray-900 mb-3 sm:mb-4">Why Source From CKM?</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                {[
                  { icon: Icon.leaf,   title: "Farm Direct",   body: "No middlemen — straight from certified farms & cooperatives." },
                  { icon: Icon.beaker, title: "Lab Tested",    body: "Third-party QC testing on every lot before shipment." },
                  { icon: Icon.ship,   title: "Door to Port",  body: "FCL & LCL freight to 25+ countries, fully documented." },
                ].map((f) => (
                  <div
                    key={f.title}
                    className="rounded-2xl border border-gray-100 bg-gray-50 p-4 sm:p-5 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLDivElement).style.background = `${category.color}06`;
                      (e.currentTarget as HTMLDivElement).style.borderColor = `${category.color}30`;
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLDivElement).style.background = "";
                      (e.currentTarget as HTMLDivElement).style.borderColor = "";
                    }}
                  >
                    <div
                      className="h-10 w-10 rounded-xl flex items-center justify-center mb-3"
                      style={{ background: `${category.color}15`, color: category.color }}
                    >
                      {f.icon}
                    </div>
                    <h4 className="text-sm font-black text-gray-900 mb-1">{f.title}</h4>
                    <p className="text-xs text-gray-500 leading-relaxed">{f.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT — enquiry form (sticky on lg, normal on mobile) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div
              className="rounded-3xl overflow-hidden border border-gray-100"
              style={{ boxShadow: `0 20px 60px -10px ${category.color}30, 0 8px 20px -4px rgba(0,0,0,0.08)` }}
            >
              <div
                className="relative px-5 sm:px-6 py-4 sm:py-5 overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${category.color} 0%, ${category.color}bb 100%)` }}
              >
                <div className="absolute -right-5 -top-5 h-24 w-24 rounded-full bg-white/10 pointer-events-none" />
                <div className="absolute right-8 bottom-0 h-10 w-10 rounded-full bg-white/8 pointer-events-none" />
                <div className="relative">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-white/70 animate-pulse" />
                    <span className="text-[9px] font-black uppercase tracking-widest text-white/65">
                      Product Enquiry
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-white leading-tight">{productName}</h3>
                  <p className="text-[11px] text-white/60 mt-0.5">{category.title}</p>
                  <p className="text-[10px] text-white/50 mt-1.5">Free samples · Quote within 24 h</p>
                </div>
              </div>

              <div className="bg-white">
                <EnquiryForm category={category} productName={productName} />
              </div>
            </div>

            {/* trust badges — professional SVG icons */}
            <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-2.5">
              {[
                { icon: Icon.lock,    label: "Confidential" },
                { icon: Icon.bolt,    label: "24h Response" },
                { icon: Icon.package, label: "Samples Free" },
              ].map((b) => (
                <div key={b.label} className="rounded-xl border border-gray-100 bg-gray-50 p-2.5 sm:p-3 text-center">
                  <div className="flex justify-center mb-1 text-gray-500">{b.icon}</div>
                  <div className="text-[9px] sm:text-[10px] font-bold text-gray-400 leading-tight">{b.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── RELATED CATEGORIES ────────────────────────────────────────── */}
      <section className="bg-gray-50 py-10 sm:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-5 lg:px-8">
          <div className="flex items-end justify-between mb-6 sm:mb-8">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#d90928]">Explore More</span>
              <h2 className="mt-1 text-lg sm:text-xl font-black text-gray-900">Other Categories</h2>
            </div>
            <a href="/products" className="text-xs sm:text-sm font-bold text-[#d90928] hover:underline">View All →</a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            {relatedCategories.map((rel) => (
              <a
                key={rel.id}
                href={`/products/${rel.id}`}
                className="group rounded-2xl overflow-hidden border border-gray-100 bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative h-32 sm:h-32 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={rel.image} alt={rel.title} referrerPolicy="no-referrer"
                    className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <div className="text-xs font-black text-white">{rel.title}</div>
                    <div className="text-[9px] text-white/60">{rel.count}</div>
                  </div>
                </div>
                <div className="px-4 py-3 flex items-center justify-between">
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wide truncate">{rel.title}</span>
                  <span className="text-[11px] font-bold shrink-0 ml-2" style={{ color: rel.color }}>Explore →</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

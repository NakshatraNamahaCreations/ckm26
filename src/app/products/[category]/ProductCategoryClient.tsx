"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PRODUCT_CATEGORIES, slugify } from "@/data/products";

type Product = (typeof PRODUCT_CATEGORIES)[0];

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
      <path d="M4.5 3h15" /><path d="M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3" /><path d="M6 14h12" />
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
      <path d="M3.27 6.96 12 12.01l8.73-5.05" /><path d="M12 22.08V12" />
    </svg>
  ),
};

/* ─── Enquiry form ────────────────────────────────────────────────────────── */
function EnquiryForm({ product }: { product: Product }) {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: { preventDefault(): void; currentTarget: HTMLFormElement }) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") ?? ""),
      company: String(fd.get("company") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      country: String(fd.get("country") ?? ""),
      productName: String(fd.get("productName") ?? ""),
      quantity: String(fd.get("quantity") ?? ""),
      message: String(fd.get("message") ?? ""),
      category: product.title,
      source: "category",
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
      <div className="flex flex-col items-center justify-center text-center py-12 px-6">
        <div
          className="h-20 w-20 rounded-full flex items-center justify-center mb-6 shadow-lg"
          style={{ background: `${product.color}18`, border: `2px solid ${product.color}40` }}
        >
          <svg className="h-8 w-8" style={{ color: product.color }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h3 className="text-2xl font-black text-gray-900 mb-2">Enquiry Sent!</h3>
        <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
          Our team will review your enquiry for{" "}
          <span className="font-bold" style={{ color: product.color }}>{product.title}</span>{" "}
          and respond within <span className="font-bold text-gray-900">24 hours</span>.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-6 text-sm font-bold px-6 py-2.5 rounded-full text-white transition-all hover:-translate-y-0.5"
          style={{ background: product.color }}
        >
          Send Another →
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">Full Name *</label>
          <input required name="name" type="text" placeholder="Jane Smith"
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:bg-white transition-all"
            onFocus={e => { e.target.style.borderColor = product.color; e.target.style.boxShadow = `0 0 0 3px ${product.color}18`; }}
            onBlur={e => { e.target.style.borderColor = ""; e.target.style.boxShadow = ""; }}
          />
        </div>
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">Company</label>
          <input name="company" type="text" placeholder="Your Company"
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:bg-white transition-all"
            onFocus={e => { e.target.style.borderColor = product.color; e.target.style.boxShadow = `0 0 0 3px ${product.color}18`; }}
            onBlur={e => { e.target.style.borderColor = ""; e.target.style.boxShadow = ""; }}
          />
        </div>
      </div>

      <div>
        <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">Email Address *</label>
        <input required name="email" type="email" placeholder="you@company.com"
          className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:bg-white transition-all"
          onFocus={e => { e.target.style.borderColor = product.color; e.target.style.boxShadow = `0 0 0 3px ${product.color}18`; }}
          onBlur={e => { e.target.style.borderColor = ""; e.target.style.boxShadow = ""; }}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">Phone</label>
          <input name="phone" type="tel" placeholder="+1 555 000 0000"
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:bg-white transition-all"
            onFocus={e => { e.target.style.borderColor = product.color; e.target.style.boxShadow = `0 0 0 3px ${product.color}18`; }}
            onBlur={e => { e.target.style.borderColor = ""; e.target.style.boxShadow = ""; }}
          />
        </div>
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">Country</label>
          <input name="country" type="text" placeholder="Destination country"
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:bg-white transition-all"
            onFocus={e => { e.target.style.borderColor = product.color; e.target.style.boxShadow = `0 0 0 3px ${product.color}18`; }}
            onBlur={e => { e.target.style.borderColor = ""; e.target.style.boxShadow = ""; }}
          />
        </div>
      </div>

      <div>
        <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">Specific Product / Grade</label>
        <select
          name="productName"
          className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-900 focus:outline-none focus:bg-white transition-all appearance-none"
          onFocus={e => { e.target.style.borderColor = product.color; e.target.style.boxShadow = `0 0 0 3px ${product.color}18`; }}
          onBlur={e => { e.target.style.borderColor = ""; e.target.style.boxShadow = ""; }}
        >
          <option value="">Select a product…</option>
          {product.items.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">Quantity Required</label>
        <input name="quantity" type="text" placeholder="e.g. 5 MT, 1 container, 10,000 kg"
          className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:bg-white transition-all"
          onFocus={e => { e.target.style.borderColor = product.color; e.target.style.boxShadow = `0 0 0 3px ${product.color}18`; }}
          onBlur={e => { e.target.style.borderColor = ""; e.target.style.boxShadow = ""; }}
        />
      </div>

      <div>
        <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">Additional Requirements *</label>
        <textarea required name="message" rows={3} placeholder="Packaging spec, grade requirements, delivery terms..."
          className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:bg-white transition-all resize-none"
          onFocus={e => { e.target.style.borderColor = product.color; e.target.style.boxShadow = `0 0 0 3px ${product.color}18`; }}
          onBlur={e => { e.target.style.borderColor = ""; e.target.style.boxShadow = ""; }}
        />
      </div>

      {error && (
        <div role="alert" className="rounded-xl border px-4 py-3 text-xs font-medium"
          style={{ borderColor: `${product.color}55`, background: `${product.color}0d`, color: product.color }}>
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-full py-3.5 text-sm font-black text-white shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
        style={{
          background: `linear-gradient(135deg, ${product.color} 0%, ${product.color}cc 100%)`,
          boxShadow: `0 8px 24px ${product.color}40`,
        }}
      >
        {submitting ? (
          <><div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Sending Enquiry…</>
        ) : (
          <>Send Enquiry →</>
        )}
      </button>

      <p className="text-center text-[10px] text-gray-300">
        We respond within 24 hours. Your details are kept confidential.
      </p>
    </form>
  );
}

/* ─── Main client component ───────────────────────────────────────────────── */
export function ProductCategoryClient({ category }: { category: string }) {
  const product = PRODUCT_CATEGORIES.find((p) => p.id === category);

  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    setLoaded(true);
    if (!product) window.location.href = "/products";
  }, [product]);

  if (!product) return null;

  const related = PRODUCT_CATEGORIES.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-20">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image}
            alt={product.title}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
            style={{ filter: "brightness(0.28)" }}
          />
          <div className="absolute inset-0"
            style={{ background: `linear-gradient(135deg, ${product.color}55 0%, #000000cc 60%)` }} />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 py-16 lg:py-24">
          {/* breadcrumb */}
          <nav
            className="flex items-center gap-2 text-[11px] font-semibold mb-8 transition-all duration-700"
            style={{ opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(-10px)" }}
          >
            <a href="/" className="text-white/50 hover:text-white transition-colors">Home</a>
            <span className="text-white/30">/</span>
            <a href="/products" className="text-white/50 hover:text-white transition-colors">Products</a>
            <span className="text-white/30">/</span>
            <span style={{ color: product.color }}>{product.title}</span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-8 items-end">
            <div
              className="transition-all duration-700"
              style={{ opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(24px)", transitionDelay: "100ms" }}
            >
              <h1 className="text-3xl sm:text-5xl lg:text-7xl font-black text-white leading-[0.95] tracking-tighter mb-3 sm:mb-4">
                {product.title}
              </h1>
              <p className="text-sm sm:text-lg text-white/60 leading-relaxed max-w-md mb-5 sm:mb-8">
                {product.tagline}
              </p>

              <div className="flex flex-wrap gap-2">
                {product.features.map((f) => (
                  <div key={f.label}
                    className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3 py-1.5 backdrop-blur-sm">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-white/50">{f.label}</span>
                    <span className="h-3 w-px bg-white/20" />
                    <span className="text-[10px] font-bold text-white">{f.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* stat cluster */}
            <div
              className="grid grid-cols-3 gap-2 sm:gap-4 transition-all duration-700"
              style={{ opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(24px)", transitionDelay: "220ms" }}
            >
              <div className="rounded-2xl bg-white/8 border border-white/12 backdrop-blur-sm p-3 sm:p-5 text-center">
                <div className="text-2xl sm:text-3xl font-black text-white">{product.count.split("+")[0]}+</div>
                <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-white/50 mt-1">Varieties</div>
              </div>
              <div className="rounded-2xl border p-3 sm:p-5 text-center"
                style={{ background: `${product.color}25`, borderColor: `${product.color}50` }}>
                <div className="text-2xl sm:text-3xl font-black" style={{ color: product.color }}>{product.certifications.length}</div>
                <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-white/50 mt-1">Certifications</div>
              </div>
              <div className="rounded-2xl bg-white/8 border border-white/12 backdrop-blur-sm p-3 sm:p-5 text-center">
                <div className="text-2xl sm:text-3xl font-black text-white">25+</div>
                <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-white/50 mt-1">Countries</div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* ── MAIN CONTENT ─────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-14 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">

          {/* LEFT — product details */}
          <div className="lg:col-span-7 space-y-10">

            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-8 w-8 rounded-xl flex items-center justify-center"
                  style={{ background: `${product.color}15` }}>
                  <span style={{ color: product.color }}>{product.icon}</span>
                </div>
                <h2 className="text-2xl font-black text-gray-900">About {product.title}</h2>
              </div>
              <p className="text-base text-gray-500 leading-relaxed">{product.description}</p>
            </div>

            <div>
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-xl font-black text-gray-900">Available Products</h3>
                <span className="text-xs font-bold px-3 py-1 rounded-full text-white"
                  style={{ background: product.color }}>{product.count}</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {product.items.map((item, i) => (
                  <a
                    key={item}
                    href={`/products/${product.id}/${slugify(item)}`}
                    className="group relative rounded-2xl border p-4 hover:-translate-y-1 transition-all duration-200 overflow-hidden block"
                    style={{ borderColor: `${product.color}20`, background: i % 3 === 0 ? `${product.color}06` : "white" }}
                  >
                    <div className="absolute left-0 top-0 bottom-0 w-1 rounded-r-full opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ background: product.color }} />
                    <div className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-2 w-2 rounded-full shrink-0 flex-none"
                        style={{ background: product.color }} />
                      <span className="text-sm font-semibold text-gray-700 group-hover:text-gray-900 leading-snug">{item}</span>
                    </div>
                    <div className="mt-2 flex items-center gap-1 text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ color: product.color }}>
                      View & Enquire
                      <svg className="h-2.5 w-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-black text-gray-900 mb-4">Certifications & Compliance</h3>
              <div className="flex flex-wrap gap-3">
                {product.certifications.map((cert) => (
                  <div key={cert}
                    className="flex items-center gap-2.5 rounded-2xl border px-4 py-3"
                    style={{ borderColor: `${product.color}30`, background: `${product.color}08` }}>
                    <div className="h-6 w-6 rounded-full flex items-center justify-center shrink-0"
                      style={{ background: `${product.color}20` }}>
                      <svg className="h-3 w-3" style={{ color: product.color }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <span className="text-sm font-bold" style={{ color: product.color }}>{cert}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-black text-gray-900 mb-5">Why Source From CKM?</h3>
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  { icon: Icon.leaf,   title: "Direct Sourcing", body: "No middlemen. We source directly from certified farms and cooperatives." },
                  { icon: Icon.beaker, title: "Lab Tested",       body: "Every batch undergoes third-party testing before export clearance." },
                  { icon: Icon.ship,   title: "Global Shipping",  body: "FCL & LCL to 25+ countries with full documentation handled." },
                ].map((f) => (
                  <div key={f.title}
                    className="rounded-2xl border border-gray-100 bg-gray-50 p-4 sm:p-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLDivElement).style.background = `${product.color}08`;
                      (e.currentTarget as HTMLDivElement).style.borderColor = `${product.color}30`;
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLDivElement).style.background = "";
                      (e.currentTarget as HTMLDivElement).style.borderColor = "";
                    }}
                  >
                    <div
                      className="h-10 w-10 rounded-xl flex items-center justify-center mb-3"
                      style={{ background: `${product.color}15`, color: product.color }}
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

          {/* RIGHT — sticky enquiry form */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-gray-100"
              style={{ boxShadow: `0 24px 60px -12px ${product.color}25, 0 8px 24px -4px rgba(0,0,0,0.08)` }}>

              <div className="relative px-6 py-5 overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${product.color} 0%, ${product.color}cc 100%)` }}>
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/10 pointer-events-none" />
                <div className="absolute right-8 bottom-0 h-12 w-12 rounded-full bg-white/8 pointer-events-none" />
                <div className="relative">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="h-2 w-2 rounded-full bg-white/70 animate-pulse" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-white/70">Quick Enquiry</span>
                  </div>
                  <h3 className="text-xl font-black text-white">Enquire About {product.title}</h3>
                  <p className="text-xs text-white/60 mt-1">Get a quote within 24 hours · Free samples available</p>
                </div>
              </div>

              <div className="bg-white">
                <EnquiryForm product={product} />
              </div>
            </div>

            <div className="mt-4 sm:mt-5 grid grid-cols-3 gap-2 sm:gap-3">
              {[
                { icon: Icon.lock,    label: "Confidential" },
                { icon: Icon.bolt,    label: "24h Response" },
                { icon: Icon.package, label: "Samples Free" },
              ].map((b) => (
                <div key={b.label} className="rounded-xl border border-gray-100 bg-gray-50 p-2.5 sm:p-3 text-center">
                  <div className="flex justify-center mb-1 text-gray-500">{b.icon}</div>
                  <div className="text-[9px] sm:text-[10px] font-bold text-gray-500 leading-tight">{b.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── RELATED PRODUCTS ─────────────────────────────────────────────── */}
      <section className="bg-gray-50 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#d90928]">More from CKM</span>
              <h2 className="mt-2 text-2xl lg:text-3xl font-black text-gray-900">Related Categories</h2>
            </div>
            <a href="/products" className="text-sm font-bold text-[#d90928] hover:underline whitespace-nowrap">
              View All →
            </a>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((rel) => (
              <a
                key={rel.id}
                href={`/products/${rel.id}`}
                className="group rounded-2xl overflow-hidden border border-gray-100 bg-white hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className="relative h-36 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={rel.image} alt={rel.title} referrerPolicy="no-referrer"
                    className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute top-3 right-3 text-white"
                    style={{ background: `${rel.color}30`, backdropFilter: "blur(8px)", padding: "4px", borderRadius: "8px" }}>
                    {rel.icon}
                  </div>
                  <div className="absolute bottom-3 left-3">
                    <div className="text-xs font-black text-white leading-tight">{rel.title}</div>
                    <div className="text-[9px] text-white/60 mt-0.5">{rel.count}</div>
                  </div>
                </div>
                <div className="px-4 py-3 flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wide text-gray-400">{rel.badge}</span>
                  <span className="text-[11px] font-bold" style={{ color: rel.color }}>Explore →</span>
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

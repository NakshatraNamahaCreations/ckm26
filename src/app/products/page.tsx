"use client";

import { useEffect, useRef, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PRODUCT_CATEGORIES } from "@/data/products";

const categories = PRODUCT_CATEGORIES;

/* ── helpers ─────────────────────────────────────────────────────────────── */
function useInView(threshold = 0.08) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function FadeUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, inView } = useInView();
  return (
    <div ref={ref} className={className} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(32px)",
      transition: `opacity 0.65s ease, transform 0.65s cubic-bezier(0.22,1,0.36,1)`,
      transitionDelay: `${delay}ms`,
    }}>
      {children}
    </div>
  );
}

/* ── page ────────────────────────────────────────────────────────────────── */
export default function ProductsPage() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => { setIsLoaded(true); }, []);

  const renderDrop = (text: string, baseDelay: number, color?: string) =>
    text.split(" ").map((word, wi) => (
      <span key={wi} className="inline-block whitespace-nowrap mr-3 sm:mr-4">
        {word.split("").map((char, ci) => (
          <span key={ci} className="inline-block transition-all duration-500"
            style={{
              transitionDelay: `${baseDelay + (wi * 4 + ci) * 28}ms`,
              transitionTimingFunction: "cubic-bezier(0.34,1.56,0.64,1)",
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? "translateY(0)" : "translateY(-38px)",
              color: color ?? undefined,
            }}>{char}</span>
        ))}
      </span>
    ));

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative bg-black overflow-hidden pt-28 pb-14 lg:pt-40 lg:pb-28">
        <div className="absolute -top-40 -right-40 w-[800px] h-[800px] bg-[#d90928]/12 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-white/3 rounded-full blur-[100px] pointer-events-none" />
        <div className="hero-grid absolute inset-0 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <h1 className="text-[2.4rem] sm:text-5xl lg:text-[5.5rem] font-black leading-[0.93] tracking-tighter text-white flex flex-col gap-1 mb-6 lg:mb-8">
                <span className="block">{renderDrop("Premium", 100)}</span>
                <span className="block">{renderDrop("Indian", 280, "#d90928")}</span>
                <span className="block">{renderDrop("Commodities.", 480)}</span>
              </h1>
              <p className="text-base lg:text-lg text-white/50 leading-relaxed max-w-lg mb-8 lg:mb-10 transition-all duration-700"
                style={{ opacity: isLoaded ? 1 : 0, transform: isLoaded ? "translateY(0)" : "translateY(20px)", transitionDelay: "900ms" }}>
                14 commodity categories. 25+ export destinations. Every product origin-verified, board-certified and ready for global trade.
              </p>
              <div className="flex flex-wrap gap-3 transition-all duration-700"
                style={{ opacity: isLoaded ? 1 : 0, transform: isLoaded ? "translateY(0)" : "translateY(20px)", transitionDelay: "1100ms" }}>
                <a href="/contact" className="inline-flex items-center gap-2 rounded-full bg-[#d90928] text-white px-7 py-3.5 text-sm font-bold shadow-lg shadow-[#d90928]/25 hover:-translate-y-0.5 transition-all">
                  Request Samples →
                </a>
                <a href="#categories" className="inline-flex items-center gap-2 rounded-full border border-white/20 text-white px-7 py-3.5 text-sm font-semibold hover:bg-white/10 transition-colors">
                  Browse All →
                </a>
              </div>
            </div>

            {/* right: floating category pills */}
            <div className="hidden lg:block lg:col-span-6 transition-all duration-700"
              style={{ opacity: isLoaded ? 1 : 0, transform: isLoaded ? "translateY(0)" : "translateY(20px)", transitionDelay: "700ms" }}>
              <div className="grid grid-cols-4 gap-3">
                {categories.map((c) => (
                  <a
                    key={c.id}
                    href={`/products/${c.id}`}
                    className={`group rounded-2xl border p-4 text-center transition-all duration-300 hover:-translate-y-1 ${
                      activeCategory.id === c.id
                        ? "border-transparent shadow-xl scale-105"
                        : "border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20"
                    }`}
                    style={activeCategory.id === c.id ? { background: c.color, borderColor: c.color } : {}}
                    onMouseEnter={() => setActiveCategory(c)}
                  >
                    <div className="flex justify-center mb-2 text-white">{c.icon}</div>
                    <div className="text-xs font-black text-white leading-tight">{c.title}</div>
                    <div className="text-[9px] text-white/50 mt-0.5">{c.count}</div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── QUICK STATS ── */}
      <div className="bg-[#d90928]">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-5 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { v: "14", l: "Commodity Categories" },
            { v: "140+", l: "Individual Products" },
            { v: "25+", l: "Export Destinations" },
            { v: "100%", l: "Board Certified" },
          ].map((s) => (
            <div key={s.l} className="flex items-baseline gap-2">
              <span className="text-2xl lg:text-4xl font-black text-white">{s.v}</span>
              <span className="text-[10px] lg:text-xs font-bold uppercase tracking-wider text-white/65">{s.l}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── INTERACTIVE CATEGORY EXPLORER ── */}
      <section id="categories" className="py-14 lg:py-28 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <FadeUp>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-12">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#d90928]">
                  <span className="h-px w-6 bg-[#d90928]" /> Our Products
                </span>
                <h2 className="mt-3 text-3xl lg:text-5xl font-black text-white leading-tight tracking-tight">
                  Browse by<br /><span className="text-[#d90928]">category.</span>
                </h2>
              </div>
              <p className="lg:max-w-sm text-sm text-white/40 leading-relaxed">
                Click any category to open its full product page with enquiry form.
              </p>
            </div>
          </FadeUp>

          <div id="category-explorer" className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start scroll-mt-28">
            {/* LEFT: category tab list */}
            <div className="lg:col-span-4 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 lg:sticky lg:top-28">
              {categories.map((c) => {
                const isActive = activeCategory.id === c.id;
                return (
                  <button
                    key={c.id}
                    onClick={() => {
                      setActiveCategory(c);
                      document
                        .getElementById("category-explorer")
                        ?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    onMouseEnter={() => setHoveredId(c.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className={`flex-shrink-0 lg:flex-shrink text-left rounded-2xl px-5 py-4 border transition-all duration-300 flex items-center gap-4 group ${
                      isActive
                        ? "border-transparent shadow-2xl"
                        : "border-white/8 bg-white/3 hover:bg-white/8 hover:border-white/15"
                    }`}
                    style={isActive ? { background: c.color } : {}}
                  >
                    <span className="flex-shrink-0 text-white">{c.icon}</span>
                    <div className="hidden lg:block min-w-0">
                      <div className={`font-black text-sm leading-tight ${isActive ? "text-white" : "text-white/70"}`}>{c.title}</div>
                      <div className={`text-[10px] font-medium mt-0.5 ${isActive ? "text-white/65" : "text-white/30"}`}>{c.count}</div>
                    </div>
                    <div className={`hidden lg:flex ml-auto h-7 w-7 rounded-full items-center justify-center flex-shrink-0 transition-all ${
                      isActive ? "bg-white/20 text-white" : "border border-white/10 text-white/20"
                    }`}>→</div>
                  </button>
                );
              })}
            </div>

            {/* RIGHT: detail panel */}
            <div className="lg:col-span-8 lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-[2rem] overflow-hidden border border-white/8 shadow-2xl">
                {/* photo */}
                <div className="relative h-64 lg:h-80 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    key={activeCategory.id}
                    src={activeCategory.image}
                    alt={activeCategory.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-all duration-700"
                    style={{ filter: "brightness(0.7)" }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
                  <div className="absolute top-5 left-5 flex items-center gap-2">
                    <span className="text-white">{activeCategory.icon}</span>
                    <span className="px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-white"
                      style={{ background: activeCategory.color }}>
                      {activeCategory.badge}
                    </span>
                  </div>
                  <div className="absolute top-5 right-5 px-4 py-2 rounded-full bg-black/50 backdrop-blur-md border border-white/10">
                    <span className="text-xs font-black text-white">{activeCategory.count}</span>
                  </div>
                  <div className="absolute bottom-5 left-5 right-5">
                    <h3 className="text-3xl lg:text-4xl font-black text-white leading-tight">{activeCategory.title}</h3>
                    <p className="mt-1 text-sm text-white/60">{activeCategory.tagline}</p>
                  </div>
                </div>

                {/* content */}
                <div className="bg-[#111] p-7 lg:p-8">
                  <p className="text-sm lg:text-base text-white/60 leading-relaxed mb-7">
                    {activeCategory.description}
                  </p>
                  <div className="mb-7">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-3">Products</div>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                      {activeCategory.items.map((item) => (
                        <div key={item} className="rounded-xl bg-white/5 border border-white/8 px-3 py-2.5 text-center hover:border-white/20 hover:bg-white/8 transition-all cursor-default">
                          <span className="text-xs font-semibold text-white/65">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="mb-7">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-3">Certifications</div>
                    <div className="flex flex-wrap gap-2">
                      {activeCategory.certifications.map((cert) => (
                        <span key={cert} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11px] font-bold"
                          style={{ borderColor: `${activeCategory.color}50`, background: `${activeCategory.color}15`, color: activeCategory.color }}>
                          <span className="h-1.5 w-1.5 rounded-full flex-shrink-0" style={{ background: activeCategory.color }} />
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-white/8">
                    <a href={`/products/${activeCategory.id}`}
                      className="inline-flex items-center gap-2 rounded-full text-white px-6 py-3 text-sm font-bold shadow-lg hover:-translate-y-0.5 transition-all"
                      style={{ background: activeCategory.color, boxShadow: `0 8px 24px ${activeCategory.color}40` }}>
                      View Full Details & Enquire →
                    </a>
                    <a href={`/products/${activeCategory.id}`}
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 text-white/70 px-6 py-3 text-sm font-semibold hover:bg-white/8 transition-colors">
                      Get Bulk Quote
                    </a>
                    <div className="ml-auto flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
                      <span className="text-xs text-white/35 font-medium">In stock · Ready to ship</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ALL PRODUCTS GRID ── */}
      <section id="products-grid" className="py-14 lg:py-28 bg-[#f7f7f7] scroll-mt-28">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <FadeUp>
            <div className="text-center max-w-xl mx-auto mb-14">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#d90928]">Full Range</span>
              <h2 className="mt-3 text-3xl lg:text-5xl font-black tracking-tight text-black leading-tight">
                All categories,<br /><span className="text-[#d90928]">at a glance.</span>
              </h2>
            </div>
          </FadeUp>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {categories.map((c, i) => (
              <FadeUp key={c.id} delay={i * 60}>
                <a
                  href={`/products/${c.id}`}
                  className="group w-full text-left rounded-3xl overflow-hidden border border-gray-100 bg-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-400 block"
                >
                  <div className="relative h-44 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.image} alt={c.title} referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-600" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <div className="absolute top-3 right-3 text-white bg-black/40 backdrop-blur-sm rounded-lg p-1.5">{c.icon}</div>
                    <div className="absolute bottom-3 left-3">
                      <span className="text-[9px] font-black uppercase tracking-widest text-white/70">{c.badge}</span>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="text-base font-black text-black group-hover:text-[#d90928] transition-colors flex-1 min-w-0 leading-tight">{c.title}</h3>
                      <span className="text-[10px] font-bold text-white px-2 py-0.5 rounded-full shrink-0 whitespace-nowrap mt-0.5" style={{ background: c.color }}>{c.count}</span>
                    </div>
                    <p className="text-xs text-gray-400 leading-snug line-clamp-2">{c.tagline}</p>
                    <div className="mt-4 flex items-center gap-1.5 text-xs font-bold" style={{ color: c.color }}>
                      View & Enquire <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
                    </div>
                  </div>
                </a>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY SOURCE FROM US ── */}
      <section className="py-14 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <FadeUp>
            <div className="text-center max-w-xl mx-auto mb-14">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#d90928]">Why CKM</span>
              <h2 className="mt-3 text-3xl lg:text-5xl font-black tracking-tight text-black leading-tight">
                Sourced right.<br /><span className="text-[#d90928]">Shipped right.</span>
              </h2>
            </div>
          </FadeUp>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                    <path d="M12 22V12" /><path d="M12 12C12 7 8 4 3 4c0 5 3 8 9 8z" /><path d="M12 12c0-5 4-8 9-8 0 5-3 8-9 8z" />
                  </svg>
                ),
                title: "Farm Direct", body: "No brokers. Direct from certified farms, cooperatives and processing units."
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                    <path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v11m0 0H5a2 2 0 0 1-2-2V9m6 5h10a2 2 0 0 0 2-2V9m0 0H3" /><circle cx="12" cy="18" r="3" /><path d="m9.5 15.5 1 1" />
                  </svg>
                ),
                title: "Lab Tested", body: "Third-party testing and pre-shipment QC inspection on every lot."
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="9" y1="13" x2="15" y2="13" /><line x1="9" y1="17" x2="15" y2="17" /><polyline points="9 9 10 9 11 9" />
                  </svg>
                ),
                title: "Full Docs", body: "Complete documentation — Phyto, FSSAI, COO, APEDA, MPEDA and more."
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                    <path d="M2 20h20M6 20V10l6-7 6 7v10" /><path d="M10 20v-5h4v5" />
                  </svg>
                ),
                title: "Global Shipping", body: "FCL & LCL ocean freight to 25+ countries with live shipment tracking."
              },
            ].map((f, i) => (
              <FadeUp key={f.title} delay={i * 70}>
                <div className="group rounded-3xl bg-[#f7f7f7] border border-gray-100 p-7 hover:bg-[#d90928] hover:border-[#d90928] transition-all duration-300 cursor-default hover:shadow-2xl hover:-translate-y-1 h-full">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d90928]/10 text-[#d90928] group-hover:bg-white/20 group-hover:text-white transition-all mb-5">
                    {f.icon}
                  </div>
                  <div className="h-0.5 w-8 bg-[#d90928] group-hover:bg-white/40 rounded-full mb-4 transition-colors" />
                  <h3 className="text-base font-black text-black group-hover:text-white transition-colors">{f.title}</h3>
                  <p className="mt-2 text-sm text-gray-500 group-hover:text-white/75 leading-relaxed transition-colors">{f.body}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-14 bg-[#f7f7f7]">
        <div className="max-w-5xl mx-auto px-5 lg:px-8">
          <FadeUp>
            <div className="relative overflow-hidden rounded-[2rem] lg:rounded-[2.5rem] bg-black px-7 py-12 lg:px-16 lg:py-20 text-center text-white">
              <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#d90928]/20 blur-[80px]" />
              <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-white/4 blur-[60px]" />
              <div className="relative">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight tracking-tight mb-5">
                  Need a specific product<br /><span className="text-[#d90928]">or custom order?</span>
                </h2>
                <p className="text-white/50 text-lg max-w-xl mx-auto leading-relaxed mb-10">
                  Tell us your product, grade, quantity and destination. We&rsquo;ll send samples, a transparent quote and an export plan within 48 hours.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <a href="/contact" className="inline-flex items-center gap-2 rounded-full bg-[#d90928] text-white px-8 py-4 text-sm font-bold shadow-[0_8px_30px_rgba(217,9,40,0.35)] hover:-translate-y-0.5 transition-all">
                    Request a Sample →
                  </a>
                  <a href="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-4 text-sm font-semibold hover:bg-white/10 transition-colors">
                    Get Bulk Quote
                  </a>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      <Footer />
    </div>
  );
}

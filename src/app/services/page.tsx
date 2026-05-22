"use client";

import { useEffect, useRef, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const services = [
  {
    id: "01",
    title: "Global Sourcing",
    tagline: "Direct from origin. No middlemen.",
    description:
      "We maintain direct relationships with certified farms, cooperatives and processing units across India — covering tea, coffee, spices, rubber, marine, coir, tobacco and agri products. You get verified origin, better pricing and full traceability.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z" />
      </svg>
    ),
    highlights: ["Farm-direct pricing", "8 commodity verticals", "Verified origin traceability", "Minimum order flexibility"],
    accent: "#d90928",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "02",
    title: "Quality Assurance",
    tagline: "Every batch tested. Every shipment inspected.",
    description:
      "Our multi-stage QC covers sample approval, third-party lab testing, grade verification and pre-shipment inspection. We work with accredited labs and independent inspectors so you receive exactly what was quoted — consistently, every time.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M12 3l8 3v6c0 4.5-3.5 8.5-8 9-4.5-.5-8-4.5-8-9V6l8-3z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    highlights: ["Third-party lab testing", "Pre-shipment inspection", "Grade certification", "Sample dispatch on request"],
    accent: "#d90928",
    image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "03",
    title: "Export Packaging",
    tagline: "Export-grade. Brand-ready. Compliant.",
    description:
      "We provide standard Jute, PP and HDPE bags as well as fully customised private-label packaging. All materials meet importing-country standards for food safety, moisture barrier and labelling. We accommodate retail-ready, foodservice and bulk formats.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
    highlights: ["Private label & white-label", "Jute, PP, HDPE, carton", "Retail & foodservice formats", "Food-safe certifications"],
    accent: "#d90928",
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "04",
    title: "Logistics & Freight",
    tagline: "Sea, air, door-to-port, door-to-door.",
    description:
      "We coordinate full-container (FCL) and less-than-container (LCL) ocean freight, reefer containers for perishables, and express air freight for samples or urgent orders. Our freight partners cover 25+ countries with competitive rates and live tracking.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <rect x="1" y="3" width="15" height="13" rx="1" />
        <path d="M16 8h4l3 5v3h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
    highlights: ["FCL & LCL ocean freight", "Reefer container handling", "Air freight available", "25+ country coverage"],
    accent: "#d90928",
    image: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "05",
    title: "Customs & Compliance",
    tagline: "Every document. Every certificate.",
    description:
      "From Phytosanitary and Health Certificates to APEDA, MPEDA, Spices Board and Tea Board registrations — we handle the complete documentation stack. Our team stays current on destination-country import regulations to prevent delays at customs.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M7 3h7l5 5v13H7V3z" />
        <path d="M14 3v5h5" />
        <path d="M10 14l2 2 4-4" />
      </svg>
    ),
    highlights: ["Phyto & Health Certificates", "APEDA / MPEDA compliance", "COO & FSSAI documents", "Customs advisory"],
    accent: "#d90928",
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "06",
    title: "Trade Finance Support",
    tagline: "Flexible terms for every buyer.",
    description:
      "We accommodate Letter of Credit (LC), Telegraphic Transfer (TT), Documents against Acceptance (DA) and Documents against Payment (DP) terms. Our banking partners support trade finance for established buyers with consistent order volumes.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 1 0 0 7h5a3.5 3.5 0 1 1 0 7H6" />
      </svg>
    ),
    highlights: ["LC / TT / DA / DP terms", "Trusted banking partners", "Competitive trade finance", "Flexible payment timelines"],
    accent: "#d90928",
    image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?auto=format&fit=crop&w=900&q=80",
  },
];

const process = [
  { step: "01", label: "Enquiry" },
  { step: "02", label: "Sampling" },
  { step: "03", label: "Quotation" },
  { step: "04", label: "QC & Pack" },
  { step: "05", label: "Shipment" },
  { step: "06", label: "Delivery" },
];

const boards = [
  { code: "APEDA", full: "Agricultural & Processed Food Products Export Development Authority" },
  { code: "MPEDA", full: "Marine Products Export Development Authority" },
  { code: "Spices Board", full: "Ministry of Commerce & Industry" },
  { code: "Tea Board", full: "Government of India" },
  { code: "Coffee Board", full: "Ministry of Commerce & Industry" },
  { code: "IEC", full: "Import Export Code — DGFT India" },
];

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function ServicesShowcase() {
  const [active, setActive] = useState(0);
  const { ref, inView } = useInView(0.05);

  return (
    <div
      ref={ref}
      className="transition-all duration-700"
      style={{ opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(50px)" }}
    >
      {/* ── MOBILE: stacked cards ── */}
      <div className="flex flex-col gap-5 lg:hidden">
        {services.map((svc) => (
          <div key={svc.id} className="rounded-3xl overflow-hidden border border-gray-100 shadow-md">
            <div className="relative h-52 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={svc.image} alt={svc.title} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-5 left-5">
                <span className="inline-block px-2.5 py-1 rounded-full bg-[#d90928] text-[9px] font-black uppercase tracking-widest text-white mb-2">
                  {svc.id}
                </span>
                <h3 className="text-xl font-black text-white leading-tight">{svc.title}</h3>
                <p className="text-xs text-white/65 mt-0.5">{svc.tagline}</p>
              </div>
            </div>
            <div className="bg-white p-6">
              <p className="text-sm text-gray-600 leading-relaxed">{svc.description}</p>
              <div className="mt-5 grid grid-cols-2 gap-2.5">
                {svc.highlights.map((h) => (
                  <div key={h} className="flex items-start gap-2">
                    <span className="mt-0.5 flex-shrink-0 h-4 w-4 rounded-full bg-[#d90928]/10 text-[#d90928] text-[9px] font-black flex items-center justify-center">✓</span>
                    <span className="text-xs text-gray-700 font-medium leading-snug">{h}</span>
                  </div>
                ))}
              </div>
              <a href="/contact" className="mt-5 inline-flex items-center gap-2 rounded-full bg-black text-white px-5 py-2.5 text-xs font-bold hover:bg-[#d90928] transition-colors">
                Enquire →
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* ── DESKTOP: sticky tab + preview ── */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-8 items-start">

        {/* LEFT — numbered tab list */}
        <div className="lg:col-span-4 sticky top-28 flex flex-col gap-2">
          {services.map((svc, i) => {
            const isActive = active === i;
            return (
              <button
                key={svc.id}
                onClick={() => setActive(i)}
                className={`group w-full text-left rounded-2xl px-6 py-5 border transition-all duration-300 flex items-center gap-5 ${
                  isActive
                    ? "bg-[#d90928] border-[#d90928] shadow-xl shadow-[#d90928]/20"
                    : "bg-white border-gray-100 hover:border-gray-200 hover:shadow-md"
                }`}
              >
                <span className={`flex-shrink-0 text-3xl font-black leading-none tabular-nums ${isActive ? "text-white/30" : "text-gray-100"}`}>
                  {svc.id}
                </span>
                <div className="flex-1 min-w-0">
                  <div className={`text-base font-black leading-tight ${isActive ? "text-white" : "text-black"}`}>
                    {svc.title}
                  </div>
                  <div className={`mt-0.5 text-xs font-medium truncate ${isActive ? "text-white/70" : "text-gray-400"}`}>
                    {svc.tagline}
                  </div>
                </div>
                <div className={`flex-shrink-0 h-8 w-8 rounded-full border flex items-center justify-center text-sm transition-all ${
                  isActive ? "bg-white/20 border-white/30 text-white" : "border-gray-200 text-gray-300 group-hover:border-gray-300"
                }`}>
                  →
                </div>
              </button>
            );
          })}
        </div>

        {/* RIGHT — big live preview panel */}
        <div className="lg:col-span-8">
          {services.map((svc, i) => (
            <div
              key={svc.id}
              className="transition-all duration-500"
              style={{
                display: active === i ? "block" : "none",
              }}
            >
              {/* photo with overlay info */}
              <div className="relative rounded-[2rem] overflow-hidden h-[340px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={svc.image}
                  alt={svc.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-black/75 via-black/30 to-transparent" />

                {/* big watermark number */}
                <div className="absolute -right-4 -bottom-6 text-[160px] font-black leading-none text-white/5 select-none">
                  {svc.id}
                </div>

                {/* top-left badge */}
                <div className="absolute top-6 left-6 flex items-center gap-3">
                  <div className="h-11 w-11 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white">
                    {svc.icon}
                  </div>
                  <span className="px-3 py-1.5 rounded-full bg-[#d90928] text-[10px] font-black uppercase tracking-widest text-white">
                    Service {svc.id}
                  </span>
                </div>

                {/* bottom text */}
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-3xl font-black text-white leading-tight">{svc.title}</h3>
                  <p className="mt-1 text-sm text-white/65">{svc.tagline}</p>
                </div>
              </div>

              {/* detail card below photo */}
              <div className="mt-5 rounded-[2rem] bg-white border border-gray-100 shadow-sm p-8">
                <p className="text-base text-gray-600 leading-relaxed">{svc.description}</p>

                {/* highlights grid */}
                <div className="mt-7 grid grid-cols-2 gap-4">
                  {svc.highlights.map((h, hi) => (
                    <div key={h} className="flex items-center gap-3 rounded-xl bg-gray-50 px-4 py-3 border border-gray-100">
                      <span className="flex-shrink-0 h-6 w-6 rounded-full bg-[#d90928] text-white text-[10px] font-black flex items-center justify-center">
                        {String(hi + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm text-gray-800 font-semibold leading-snug">{h}</span>
                    </div>
                  ))}
                </div>

                {/* CTA row */}
                <div className="mt-7 flex items-center gap-4">
                  <a
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-[#d90928] text-white px-7 py-3.5 text-sm font-bold shadow-lg shadow-[#d90928]/20 hover:bg-[#aa0000] hover:-translate-y-0.5 transition-all"
                  >
                    Enquire about this service →
                  </a>
                  <div className="flex items-center gap-1.5 text-xs text-gray-400 font-medium">
                    <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                    Response within 24 hrs
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ServicesPage() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const renderDroppingText = (text: string, baseDelay: number, color?: string) =>
    text.split(" ").map((word, wi) => (
      <span key={wi} className="inline-block whitespace-nowrap mr-3 sm:mr-4">
        {word.split("").map((char, ci) => (
          <span
            key={ci}
            className="inline-block transition-all duration-500 transform"
            style={{
              transitionDelay: `${baseDelay + (wi * 4 + ci) * 30}ms`,
              transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? "translateY(0)" : "translateY(-40px)",
              color: color ?? undefined,
            }}
          >
            {char}
          </span>
        ))}
      </span>
    ));

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-black pt-28 pb-14 lg:pt-40 lg:pb-28">
        {/* glows */}
        <div className="absolute -top-32 -right-32 w-[700px] h-[700px] bg-[#d90928]/15 rounded-full blur-[130px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-white/3 rounded-full blur-[100px] pointer-events-none -translate-x-1/2 translate-y-1/3" />
        {/* subtle grid */}
        <div className="hero-grid absolute inset-0 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
          <h1 className="text-[2.4rem] sm:text-5xl lg:text-[5.5rem] font-black leading-[0.95] tracking-tighter text-white flex flex-col gap-2 mb-6 lg:mb-8">
            <span className="block">{renderDroppingText("End-to-end", 150)}</span>
            <span className="block">{renderDroppingText("export services,", 400, "#d90928")}</span>
            <span className="block">{renderDroppingText("built for trade.", 750)}</span>
          </h1>

          <p
            className="max-w-2xl text-base lg:text-xl text-white/55 leading-relaxed font-medium transition-all duration-[1000ms]"
            style={{ opacity: isLoaded ? 1 : 0, transform: isLoaded ? "translateY(0)" : "translateY(24px)", transitionDelay: "1100ms" }}
          >
            From first enquiry to final delivery, CKM handles every link in the supply chain — so you source from India with total confidence.
          </p>

          {/* mini process strip */}
          <div
            className="mt-8 lg:mt-12 flex flex-wrap gap-2 transition-all duration-[1000ms]"
            style={{ opacity: isLoaded ? 1 : 0, transform: isLoaded ? "translateY(0)" : "translateY(24px)", transitionDelay: "1300ms" }}
          >
            {process.map((p, i) => (
              <div key={p.step} className="flex items-center gap-1.5">
                <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-full px-3 py-1.5">
                  <span className="text-[10px] font-black text-[#d90928]">{p.step}</span>
                  <span className="text-xs font-semibold text-white/70">{p.label}</span>
                </div>
                {i < process.length - 1 && (
                  <span className="text-white/20 text-sm">›</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <div className="bg-[#d90928]">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-5 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { v: "6", l: "Core Service Areas" },
            { v: "8+", l: "Commodity Verticals" },
            { v: "25+", l: "Export Destinations" },
            { v: "100%", l: "Documentation Compliance" },
          ].map((s) => (
            <div key={s.l} className="flex items-baseline gap-2 lg:gap-3">
              <span className="text-2xl lg:text-4xl font-black text-white">{s.v}</span>
              <span className="text-[10px] lg:text-xs font-bold uppercase tracking-wider text-white/70">{s.l}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── SERVICE CARDS ── */}
      <section className="bg-[#f7f7f7] py-14 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 lg:mb-20">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#d90928]">Our Services</span>
            <h2 className="mt-3 text-3xl lg:text-5xl font-black tracking-tight text-black leading-tight">
              Everything handled,<br />
              <span className="text-[#d90928]">start to finish.</span>
            </h2>
            <p className="mt-5 text-base text-gray-500 leading-relaxed">
              Six specialised service pillars that together cover the entire export journey — from farm gate to your warehouse dock.
            </p>
          </div>

          <ServicesShowcase />
        </div>
      </section>

      {/* ── COMPLIANCE STRIP ── */}
      <section className="bg-black py-16 lg:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-[#d90928]">
              <span className="h-px w-8 bg-[#d90928]" />
              Registered & Certified
              <span className="h-px w-8 bg-[#d90928]" />
            </span>
            <h2 className="mt-4 text-2xl lg:text-3xl font-black text-white">
              India&rsquo;s top commodity boards. All covered.
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {boards.map((b) => (
              <div key={b.code} className="group rounded-2xl bg-white/5 border border-white/10 p-5 text-center hover:bg-[#d90928]/10 hover:border-[#d90928]/30 transition-all duration-300">
                <div className="text-base font-black text-white group-hover:text-[#d90928] transition-colors">{b.code}</div>
                <div className="mt-1.5 text-[9px] text-white/35 leading-tight font-semibold group-hover:text-white/50 transition-colors">{b.full}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CKM BENTO ── */}
      <section className="bg-white py-14 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="mb-12 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#d90928]">The CKM Difference</span>
            <h2 className="mt-3 text-3xl lg:text-5xl font-black tracking-tight text-black leading-tight">
              Why buyers choose us<br />
              <span className="text-[#d90928]">year after year.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
                    <path d="M12 22V12" /><path d="M12 12C12 7 8 4 3 4c0 5 3 8 9 8z" /><path d="M12 12c0-5 4-8 9-8 0 5-3 8-9 8z" />
                  </svg>
                ),
                title: "Direct from Origin",
                body: "No brokers, no markups. We source straight from certified farms and cooperatives.",
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
                    <path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v11m0 0H5a2 2 0 0 1-2-2V9m6 5h10a2 2 0 0 0 2-2V9m0 0H3" /><circle cx="12" cy="18" r="3" /><path d="m9.5 15.5 1 1" />
                  </svg>
                ),
                title: "Strict QC Protocol",
                body: "Lab-tested, grade-verified and inspected before every single shipment leaves India.",
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
                    <circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                ),
                title: "25+ Countries Served",
                body: "Proven logistics to North America, Europe, GCC, South-East Asia and beyond.",
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
                    <path d="M7 3h7l5 5v13H7V3z" /><path d="M14 3v5h5" /><path d="M10 14l2 2 4-4" />
                  </svg>
                ),
                title: "Complete Documentation",
                body: "We handle every certificate — Phyto, FSSAI, COO, APEDA, MPEDA and more.",
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                  </svg>
                ),
                title: "Dedicated Account Manager",
                body: "One point of contact from enquiry to delivery. No lost in translation.",
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
                    <path d="M2 12h4l3-9 4 18 3-9h4" />
                  </svg>
                ),
                title: "Sustainable Sourcing",
                body: "We prioritise suppliers with responsible farming and eco-friendly practices.",
              },
            ].map((f, i) => (
              <div
                key={f.title}
                className="group rounded-3xl bg-[#f7f7f7] border border-gray-100 p-7 hover:bg-[#d90928] hover:border-[#d90928] transition-all duration-300 cursor-default hover:shadow-2xl hover:-translate-y-1"
              >
                <div className="inline-flex h-13 w-13 items-center justify-center rounded-2xl bg-[#d90928]/10 text-[#d90928] group-hover:bg-white/20 group-hover:text-white transition-all mb-5">
                  {f.icon}
                </div>
                <h3 className="text-base lg:text-lg font-black text-black group-hover:text-white transition-colors">{f.title}</h3>
                <div className="mt-2 h-0.5 w-6 bg-[#d90928] rounded-full group-hover:bg-white transition-colors" />
                <p className="mt-3 text-sm text-gray-500 group-hover:text-white/80 leading-relaxed transition-colors">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-14 lg:py-24 bg-[#f7f7f7]">
        <div className="max-w-5xl mx-auto px-5 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] lg:rounded-[2.5rem] bg-black px-7 py-12 lg:px-16 lg:py-20 text-white text-center">
            <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#d90928]/20 blur-[80px]" />
            <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-white/5 blur-[60px]" />
            <div className="relative">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-[10px] font-bold uppercase tracking-widest text-white/60 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#d90928]" /> Ready to start?
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight tracking-tight mb-5">
                Send your sourcing<br />
                <span className="text-[#d90928]">enquiry today.</span>
              </h2>
              <p className="text-white/55 text-lg max-w-xl mx-auto leading-relaxed mb-10">
                Tell us your product, quantity and destination. We&rsquo;ll respond with samples, a transparent quotation and a clear export plan within 48 hours.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#d90928] text-white px-8 py-4 text-sm font-bold shadow-[0_8px_30px_rgba(217,9,40,0.35)] hover:shadow-[0_8px_40px_rgba(217,9,40,0.5)] hover:-translate-y-0.5 transition-all"
                >
                  Send an Enquiry →
                </a>
                <a
                  href="mailto:info@ckmexports.com"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-4 text-sm font-semibold hover:bg-white/10 transition-colors"
                >
                  Email Us Directly
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

function useInView(threshold = 0.1) {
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
  const { ref, inView } = useInView(0.08);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(36px)",
        transition: `opacity 0.7s ease, transform 0.7s cubic-bezier(0.22,1,0.36,1)`,
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

const stats = [
  { value: "2018", label: "Year Founded" },
  { value: "25+", label: "Countries Served" },
  { value: "8", label: "Commodity Verticals" },
  { value: "0", label: "Rejected Containers" },
];

const values = [
  {
    num: "01",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M12 3l1.5 4.5H18l-3.75 2.75 1.5 4.5L12 12l-3.75 2.75 1.5-4.5L6 7.5h4.5z" /><circle cx="12" cy="12" r="10" />
      </svg>
    ),
    title: "Integrity First",
    body: "No hidden margins. Every quote is transparent — what you see is exactly what you pay.",
  },
  {
    num: "02",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M12 3l8 3v6c0 4.5-3.5 8.5-8 9-4.5-.5-8-4.5-8-9V6l8-3z" /><path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: "Zero Compromise on Quality",
    body: "If a batch doesn't pass our QC protocol, it doesn't ship. No exceptions, ever.",
  },
  {
    num: "03",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    title: "Operational Agility",
    body: "Fast quotes, flexible terms and responsive communication — built for modern trade.",
  },
  {
    num: "04",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: "Long-term Partnerships",
    body: "We optimise for the relationship, not the transaction. Repeat buyers are our proudest metric.",
  },
  {
    num: "05",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M12 22V12" /><path d="M12 12C12 7 8 4 3 4c0 5 3 8 9 8z" /><path d="M12 12c0-5 4-8 9-8 0 5-3 8-9 8z" />
      </svg>
    ),
    title: "Sustainable Sourcing",
    body: "We prefer suppliers with responsible farming, eco-certified processing and fair labour standards.",
  },
  {
    num: "06",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M7 3h7l5 5v13H7V3z" /><path d="M14 3v5h5" /><path d="M10 14l2 2 4-4" />
      </svg>
    ),
    title: "Full Compliance",
    body: "Every shipment leaves India with complete, accurate documentation — no customs surprises.",
  },
];

const boards = [
  { code: "APEDA", full: "Agri & Processed Foods" },
  { code: "MPEDA", full: "Marine Products" },
  { code: "Spices Board", full: "Spices & Condiments" },
  { code: "Tea Board", full: "Plantation Tea" },
  { code: "Coffee Board", full: "Plantation Coffee" },
  { code: "IEC / DGFT", full: "Import Export Code" },
];

const timeline = [
  { year: "2018", title: "Founded", body: "CKM registered as an Indian trading house with a mandate to bring direct-origin transparency to commodity exports." },
  { year: "2020", title: "First FCL to Europe", body: "Shipped our first full-container load of Darjeeling first-flush tea to Germany — on time, on grade." },
  { year: "2021", title: "MPEDA Certification", body: "Expanded into marine exports after receiving MPEDA certification, adding shrimp and fish to our portfolio." },
  { year: "2022", title: "25-Country Milestone", body: "Reached active buyers across 25 countries spanning Europe, GCC, North America and South-East Asia." },
  { year: "2024", title: "Private Label Division", body: "Launched a dedicated private-label packaging unit to serve retail brands and white-label distributors." },
  { year: "2026", title: "Today", body: "Six service pillars, eight commodity verticals and a growing network of long-term international partnerships." },
];

export default function AboutPage() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => { setIsLoaded(true); }, []);

  const renderDrop = (text: string, baseDelay: number, color?: string) =>
    text.split(" ").map((word, wi) => (
      <span key={wi} className="inline-block whitespace-nowrap mr-3 sm:mr-4">
        {word.split("").map((char, ci) => (
          <span
            key={ci}
            className="inline-block transition-all duration-500"
            style={{
              transitionDelay: `${baseDelay + (wi * 4 + ci) * 28}ms`,
              transitionTimingFunction: "cubic-bezier(0.34,1.56,0.64,1)",
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? "translateY(0)" : "translateY(-38px)",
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
      <section className="relative overflow-hidden bg-black pt-28 pb-0 lg:pt-40">
        <div className="absolute -top-32 -right-32 w-[700px] h-[700px] bg-[#d90928]/12 rounded-full blur-[130px] pointer-events-none" />
        <div className="absolute top-1/2 -left-40 w-[500px] h-[500px] bg-white/3 rounded-full blur-[100px] pointer-events-none" />
        <div className="hero-grid absolute inset-0 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-end">

            {/* LEFT TEXT */}
            <div className="lg:col-span-7 pb-12 lg:pb-24">
              <h1 className="text-[2.4rem] sm:text-5xl lg:text-[5.5rem] font-black leading-[0.93] tracking-tighter text-white flex flex-col gap-1 mb-6 lg:mb-8">
                <span className="block">{renderDrop("An Indian", 100)}</span>
                <span className="block">{renderDrop("trading house", 350, "#d90928")}</span>
                <span className="block">{renderDrop("built on trust.", 680)}</span>
              </h1>

              <p
                className="max-w-xl text-base lg:text-lg text-white/55 leading-relaxed font-medium transition-all duration-[1000ms]"
                style={{ opacity: isLoaded ? 1 : 0, transform: isLoaded ? "translateY(0)" : "translateY(24px)", transitionDelay: "1000ms" }}
              >
                CKM Exports and Imports is a registered Indian exporter specialising in agricultural, plantation, marine and processed commodities. We connect the richness of Indian produce with the world's buyers through honest trade and dependable service.
              </p>

              <div
                className="mt-10 flex flex-wrap gap-3 transition-all duration-[1000ms]"
                style={{ opacity: isLoaded ? 1 : 0, transform: isLoaded ? "translateY(0)" : "translateY(24px)", transitionDelay: "1200ms" }}
              >
                <a href="/contact" className="inline-flex items-center gap-2 rounded-full bg-[#d90928] text-white px-7 py-3.5 text-sm font-bold shadow-lg shadow-[#d90928]/25 hover:-translate-y-0.5 transition-transform">
                  Send an Enquiry →
                </a>
                <a href="/services" className="inline-flex items-center gap-2 rounded-full border border-white/20 text-white px-7 py-3.5 text-sm font-semibold hover:bg-white/10 transition-colors">
                  Our Services
                </a>
              </div>
            </div>

            {/* RIGHT — stacked image cards */}
            <div
              className="hidden lg:flex lg:col-span-5 flex-col gap-4 pb-10 transition-all duration-[1000ms]"
              style={{ opacity: isLoaded ? 1 : 0, transform: isLoaded ? "translateY(0)" : "translateY(30px)", transitionDelay: "800ms" }}
            >
              <div className="relative rounded-[1.5rem] overflow-hidden h-64 border border-white/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80" alt="Indian spices" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5">
                  <div className="text-xs font-black uppercase tracking-widest text-[#d90928]">Origin Verified</div>
                  <div className="text-lg font-black text-white mt-0.5">Premium Indian Spices</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="relative rounded-[1.5rem] overflow-hidden h-40 border border-white/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=500&q=80" alt="Tea" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 text-xs font-black text-white">Darjeeling Tea</div>
                </div>
                <div className="relative rounded-[1.5rem] overflow-hidden h-40 border border-white/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=500&q=80" alt="Marine" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 text-xs font-black text-white">Marine Products</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <div className="bg-[#d90928]">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-5 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 divide-x divide-white/20">
          {stats.map((s) => (
            <div key={s.label} className="pl-4 lg:pl-6 first:pl-0">
              <div className="text-2xl lg:text-4xl font-black text-white">{s.value}</div>
              <div className="mt-0.5 text-[9px] lg:text-[10px] font-bold uppercase tracking-widest text-white/65">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── WHO WE ARE ── */}
      <section className="py-14 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">

            <FadeUp delay={0}>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#d90928]">Who We Are</span>
              <h2 className="mt-4 text-3xl lg:text-5xl font-black tracking-tight text-black leading-tight">
                Connecting India's<br />
                <span className="text-[#d90928]">finest origins</span> with<br />
                the world's buyers.
              </h2>
              <p className="mt-6 text-base lg:text-lg text-gray-500 leading-relaxed">
                We are a registered Indian exporter and importer with deep roots in agricultural, plantation, marine and processed commodity trade. Our team manages every step from direct farm sourcing through quality control, export packaging, customs documentation and international freight — so our clients can buy from India with total confidence.
              </p>
              <p className="mt-4 text-base text-gray-500 leading-relaxed">
                What sets us apart is our network: direct relationships with certified farms, cooperatives and processing units mean no middlemen, better prices and full origin traceability on every order.
              </p>
              <ul className="mt-8 space-y-3">
                {[
                  "Direct partnerships with 50+ verified origins across India",
                  "Registered with APEDA, MPEDA, Spices Board, Tea Board & Coffee Board",
                  "Dedicated logistics desk for FCL, LCL and air freight",
                  "Private-label and white-label packaging for brands",
                ].map((p) => (
                  <li key={p} className="flex gap-3 text-sm text-gray-700">
                    <span className="mt-0.5 flex-shrink-0 h-5 w-5 rounded-full bg-[#d90928] text-white text-[9px] font-black flex items-center justify-center">✓</span>
                    {p}
                  </li>
                ))}
              </ul>
            </FadeUp>

            <FadeUp delay={150}>
              <div className="relative">

                {/* ── big ambient glow ── */}
                <div className="absolute -inset-8 bg-[#d90928]/8 rounded-[4rem] blur-3xl pointer-events-none" />

                {/* ── MAIN HERO IMAGE ── */}
                <div className="relative rounded-[2rem] overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.25)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=85"
                    alt="Indian spices and commodities"
                    referrerPolicy="no-referrer"
                    className="w-full h-[420px] lg:h-[480px] object-cover"
                  />
                  {/* dark gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                  {/* red side accent */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#d90928]/30 via-transparent to-transparent" />

                  {/* TOP ROW */}
                  <div className="absolute top-5 right-5">
                    <div className="bg-[#d90928] rounded-full px-4 py-2">
                      <span className="text-[11px] font-black text-white uppercase tracking-widest">Since 2018</span>
                    </div>
                  </div>

                  {/* BOTTOM CONTENT */}
                  <div className="absolute bottom-0 left-0 right-0 p-7">
                    <div className="text-[11px] font-black uppercase tracking-[0.25em] text-[#d90928] mb-2">Origin Verified · Board Certified</div>
                    <h3 className="text-2xl lg:text-3xl font-black text-white leading-tight mb-5">
                      Premium Indian<br />Commodities, Worldwide.
                    </h3>
                    {/* STATS ROW */}
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { v: "25+", l: "Countries Served" },
                        { v: "8", l: "Commodity Types" },
                        { v: "100%", l: "QC Pass Rate" },
                      ].map((s) => (
                        <div key={s.l} className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/15 p-3 text-center">
                          <div className="text-xl lg:text-2xl font-black text-white">{s.v}</div>
                          <div className="text-[9px] font-bold uppercase tracking-wider text-white/55 mt-0.5 leading-tight">{s.l}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* ── BOTTOM ROW: two smaller cards ── */}
                <div className="mt-3 grid grid-cols-2 gap-3">

                  {/* Tea card */}
                  <div className="relative rounded-[1.5rem] overflow-hidden shadow-xl h-36">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=500&q=80"
                      alt="Darjeeling Tea"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                    <div className="absolute bottom-3 left-4">
                      <div className="text-[9px] font-black uppercase tracking-widest text-[#d90928]">Tea Board</div>
                      <div className="text-sm font-black text-white">Darjeeling Tea</div>
                    </div>
                  </div>

                  {/* Marine card */}
                  <div className="relative rounded-[1.5rem] overflow-hidden shadow-xl h-36">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=500&q=80"
                      alt="Marine Products"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                    <div className="absolute bottom-3 left-4">
                      <div className="text-[9px] font-black uppercase tracking-widest text-[#d90928]">MPEDA</div>
                      <div className="text-sm font-black text-white">Marine Products</div>
                    </div>
                  </div>

                </div>

                {/* ── floating response pill ── */}
                <div className="absolute -right-4 lg:-right-5 top-16 bg-white rounded-2xl shadow-2xl border border-gray-100 px-5 py-4 z-20 hidden lg:block">
                  <div className="text-[10px] font-black uppercase tracking-widest text-[#d90928]">Avg Response</div>
                  <div className="text-2xl font-black text-black mt-0.5">&lt; 24 hrs</div>
                  <div className="mt-2 flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                    <span className="text-[10px] text-gray-400 font-medium">Always available</span>
                  </div>
                </div>

              </div>
            </FadeUp>

          </div>
        </div>
      </section>

      {/* ── MISSION & VISION ── */}
      <section className="py-14 lg:py-24 bg-[#f7f7f7]">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <FadeUp>
            <div className="text-center max-w-xl mx-auto mb-14">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#d90928]">Purpose</span>
              <h2 className="mt-3 text-3xl lg:text-5xl font-black tracking-tight text-black leading-tight">
                Mission &amp; Vision
              </h2>
            </div>
          </FadeUp>

          <div className="grid md:grid-cols-2 gap-6">
            <FadeUp delay={0}>
              <div className="group relative overflow-hidden rounded-[2rem] bg-black h-full min-h-[280px] lg:min-h-[340px] p-8 lg:p-12 flex flex-col justify-between">
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#d90928]/20 rounded-full blur-3xl" />
                <div className="relative">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#d90928]/15 text-[#d90928] mb-7">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
                      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                    </svg>
                  </div>
                  <div className="text-xs font-bold uppercase tracking-[0.25em] text-[#d90928] mb-3">Our Mission</div>
                  <h3 className="text-2xl lg:text-3xl font-black text-white leading-tight mb-5">
                    To bridge Indian origins<br />with global markets.
                  </h3>
                  <p className="text-white/55 leading-relaxed text-sm lg:text-base">
                    We eliminate the friction from international trade — rigorous quality control, transparent pricing, seamless supply chain management and complete documentation, so every shipment arrives exactly as quoted.
                  </p>
                </div>
                <div className="relative mt-8 flex items-center gap-3 text-[#d90928] text-sm font-bold">
                  <span className="h-px w-8 bg-[#d90928]" /> Honest trade, every time
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={120}>
              <div className="group relative overflow-hidden rounded-[2rem] bg-[#d90928] h-full min-h-[280px] lg:min-h-[340px] p-8 lg:p-12 flex flex-col justify-between">
                <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-black/25 rounded-full blur-3xl" />
                <div className="relative">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white mb-7">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
                      <circle cx="12" cy="12" r="10" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /><path d="M2 12h20" />
                    </svg>
                  </div>
                  <div className="text-xs font-bold uppercase tracking-[0.25em] text-white/60 mb-3">Our Vision</div>
                  <h3 className="text-2xl lg:text-3xl font-black text-white leading-tight mb-5">
                    India's most trusted<br />commodity export partner.
                  </h3>
                  <p className="text-white/75 leading-relaxed text-sm lg:text-base">
                    To become the most reliable procurement partner for Indian commodities — known globally for uncompromising integrity, operational excellence and long-term trade relationships built on mutual growth.
                  </p>
                </div>
                <div className="relative mt-8 flex items-center gap-3 text-white/70 text-sm font-bold">
                  <span className="h-px w-8 bg-white/40" /> Built to last decades
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── JOURNEY / MILESTONES ── */}
      <section className="relative bg-black overflow-hidden py-14 lg:py-28">
        {/* background atmosphere */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#d90928]/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#d90928]/8 rounded-full blur-[100px]" />
          <div className="hero-grid absolute inset-0 opacity-40" />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
          {/* header */}
          <FadeUp>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-10 lg:mb-16 border-b border-white/10 pb-8 lg:pb-12">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] text-[#d90928]">
                  <span className="h-px w-6 bg-[#d90928]" /> Our Journey
                </span>
                <h2 className="mt-3 text-3xl lg:text-6xl font-black text-white leading-[0.95] tracking-tighter">
                  From startup<br />
                  to <span className="text-[#d90928]">25+ countries.</span>
                </h2>
              </div>
              <p className="lg:max-w-sm text-sm lg:text-base text-white/40 leading-relaxed">
                Six milestones that shaped who we are — and where we&rsquo;re headed next.
              </p>
            </div>
          </FadeUp>

          {/* milestone rows */}
          <div className="space-y-0 divide-y divide-white/8">
            {timeline.map((t, i) => (
              <FadeUp key={t.year} delay={i * 80}>
                {/* Mobile: stacked layout */}
                <div className="group py-6 lg:py-10 hover:bg-white/3 px-3 lg:px-6 -mx-3 lg:-mx-6 rounded-2xl transition-all duration-300 cursor-default">
                  {/* mobile top row */}
                  <div className="flex items-center gap-3 mb-2 lg:hidden">
                    <div className="text-2xl font-black tabular-nums text-[#d90928] leading-none">{t.year}</div>
                    <div className="h-px flex-1 bg-white/10" />
                    <h3 className="text-base font-black text-white leading-tight">{t.title}</h3>
                  </div>
                  <p className="text-sm text-white/45 leading-relaxed lg:hidden">{t.body}</p>

                  {/* desktop: horizontal grid */}
                  <div className="hidden lg:grid grid-cols-12 gap-8 items-center">
                    <div className="col-span-2">
                      <div className="text-5xl font-black tabular-nums text-white/15 group-hover:text-[#d90928] transition-colors duration-300 leading-none">{t.year}</div>
                    </div>
                    <div className="col-span-1 flex justify-center">
                      <div className="h-10 w-10 rounded-full border border-white/10 group-hover:border-[#d90928] group-hover:bg-[#d90928] flex items-center justify-center transition-all duration-300">
                        <span className="text-[10px] font-black text-white/30 group-hover:text-white transition-colors">{String(i + 1).padStart(2, "0")}</span>
                      </div>
                    </div>
                    <div className="col-span-3">
                      <h3 className="text-2xl font-black text-white leading-tight group-hover:text-[#d90928] transition-colors duration-300">{t.title}</h3>
                    </div>
                    <div className="col-span-5">
                      <p className="text-base text-white/40 leading-relaxed group-hover:text-white/65 transition-colors duration-300">{t.body}</p>
                    </div>
                    <div className="col-span-1 flex justify-end">
                      <div className="h-9 w-9 rounded-full border border-white/10 flex items-center justify-center text-white/20 group-hover:border-[#d90928]/50 group-hover:text-[#d90928] group-hover:translate-x-1 transition-all duration-300">→</div>
                    </div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>

          {/* bottom stat strip */}
          <FadeUp delay={200}>
            <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/8 rounded-2xl overflow-hidden border border-white/8">
              {[
                { v: "2018", l: "Founded" },
                { v: "6", l: "Key Milestones" },
                { v: "25+", l: "Export Destinations" },
                { v: "2026", l: "Growing Strong" },
              ].map((s) => (
                <div key={s.l} className="bg-black px-6 py-6 text-center hover:bg-white/5 transition-colors">
                  <div className="text-3xl lg:text-4xl font-black text-white">{s.v}</div>
                  <div className="mt-1.5 text-[10px] font-bold uppercase tracking-widest text-white/35">{s.l}</div>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── CORE VALUES ── */}
      <section className="py-14 lg:py-28 bg-[#f7f7f7]">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <FadeUp>
            <div className="text-center max-w-xl mx-auto mb-14">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#d90928]">Core Values</span>
              <h2 className="mt-3 text-3xl lg:text-5xl font-black tracking-tight text-black leading-tight">
                The principles<br />
                <span className="text-[#d90928]">we trade by.</span>
              </h2>
            </div>
          </FadeUp>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map((v, i) => (
              <FadeUp key={v.num} delay={i * 60}>
                <div className="group rounded-3xl bg-white border border-gray-100 p-7 hover:bg-[#d90928] hover:border-[#d90928] hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-default h-full">
                  <div className="flex items-center justify-between mb-5">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d90928]/10 text-[#d90928] group-hover:bg-white/20 group-hover:text-white transition-all">
                      {v.icon}
                    </div>
                    <span className="text-[11px] font-black tabular-nums text-gray-100 group-hover:text-white/20 transition-colors">
                      {v.num}
                    </span>
                  </div>
                  <div className="h-0.5 w-8 bg-[#d90928] group-hover:bg-white/40 rounded-full mb-4 transition-colors" />
                  <h3 className="text-base lg:text-lg font-black text-black group-hover:text-white transition-colors leading-snug">
                    {v.title}
                  </h3>
                  <p className="mt-3 text-sm text-gray-500 group-hover:text-white/75 leading-relaxed transition-colors">
                    {v.body}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── CERTIFICATIONS ── */}
      <section className="py-12 lg:py-20 bg-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <FadeUp>
            <div className="text-center mb-10">
              <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-[#d90928]">
                <span className="h-px w-8 bg-[#d90928]" /> Registrations &amp; Certifications <span className="h-px w-8 bg-[#d90928]" />
              </span>
              <h2 className="mt-4 text-2xl lg:text-3xl font-black text-white">
                All the boards that matter. All covered.
              </h2>
            </div>
          </FadeUp>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {boards.map((b, i) => (
              <FadeUp key={b.code} delay={i * 50}>
                <div className="group rounded-2xl bg-white/5 border border-white/10 p-5 text-center hover:bg-[#d90928]/10 hover:border-[#d90928]/30 transition-all duration-300 h-full">
                  <div className="text-sm font-black text-white group-hover:text-[#d90928] transition-colors">{b.code}</div>
                  <div className="mt-1.5 text-[9px] text-white/35 font-semibold leading-tight group-hover:text-white/50 transition-colors">{b.full}</div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-14 lg:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-5 lg:px-8">
          <FadeUp>
            <div className="relative overflow-hidden rounded-[2rem] lg:rounded-[2.5rem] bg-black px-7 py-12 lg:px-16 lg:py-20 text-white text-center">
              <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#d90928]/20 blur-[80px]" />
              <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-white/4 blur-[60px]" />
              <div className="relative">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight tracking-tight mb-5">
                  Ready to source from India<br />
                  <span className="text-[#d90928]">with confidence?</span>
                </h2>
                <p className="text-white/55 text-lg max-w-xl mx-auto leading-relaxed mb-10">
                  Tell us your product, quantity and destination. We&rsquo;ll send samples, a transparent quotation and an export plan within 48 hours.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <a
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-[#d90928] text-white px-8 py-4 text-sm font-bold shadow-[0_8px_30px_rgba(217,9,40,0.35)] hover:-translate-y-0.5 hover:shadow-[0_8px_40px_rgba(217,9,40,0.5)] transition-all"
                  >
                    Send an Enquiry →
                  </a>
                  <a
                    href="/services"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-4 text-sm font-semibold hover:bg-white/10 transition-colors"
                  >
                    Explore Our Services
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

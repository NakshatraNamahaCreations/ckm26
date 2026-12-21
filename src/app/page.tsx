"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProcessFlow } from "@/components/ProcessFlow";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { CategoriesCarousel } from "@/components/CategoriesCarousel";

const services = [
  {
    title: "Global Sourcing",
    body:
      "Direct relationships with growers, cooperatives and processing units across India.",
  },
  {
    title: "Quality Assurance",
    body:
      "Third-party lab testing, grade verification and pre-shipment inspection on every order.",
  },
  {
    title: "Logistics & Freight",
    body:
      "Door-to-port and door-to-door shipping with trusted freight forwarders worldwide.",
  },
  {
    title: "Customs & Compliance",
    body:
      "Complete documentation — Phyto, FSSAI, COO, Health, MPEDA and APEDA certifications.",
  },
  {
    title: "Private Labelling",
    body:
      "Custom packaging and white-label solutions for retailers, brands and distributors.",
  },
  {
    title: "Trade Finance Support",
    body:
      "Flexible payment terms — LC, TT, DA/DP — backed by trusted banking partners.",
  },
];

const stats = [
  { value: "8+", label: "Product categories" },
  { value: "25+", label: "Countries served" },
  { value: "100%", label: "Compliance assured" },
  { value: "24/7", label: "Client support" },
];

const process = [
  {
    step: "01",
    title: "Enquiry",
    body: "Share your requirement — product, grade, quantity, packaging and destination.",
  },
  {
    step: "02",
    title: "Sourcing & Sampling",
    body: "We source from verified origins and dispatch samples for your approval.",
  },
  {
    step: "03",
    title: "Quotation & Contract",
    body: "Transparent CIF/FOB quotation followed by a clear export contract.",
  },
  {
    step: "04",
    title: "Quality & Packing",
    body: "Pre-shipment inspection, lab testing and export-grade packaging.",
  },
  {
    step: "05",
    title: "Shipment",
    body: "Sea or air freight with full documentation and live tracking.",
  },
  {
    step: "06",
    title: "Delivery & Support",
    body: "On-time arrival, post-shipment support and long-term relationship.",
  },
];

const reasons = [
  {
    title: "Direct from origin",
    body: "We work straight with farms, cooperatives and certified processors — no middlemen.",
  },
  {
    title: "Board-registered exporter",
    body: "Compliant with Spices Board, Tea Board, Coffee Board, MPEDA and APEDA standards.",
  },
  {
    title: "Strict quality control",
    body: "Sample approval, third-party testing and inspection before every shipment.",
  },
  {
    title: "Global logistics network",
    body: "Reliable freight partners delivering to North America, Europe, GCC and APAC.",
  },
  {
    title: "Transparent pricing",
    body: "Honest CIF/FOB quotes, no hidden costs, and competitive market-linked rates.",
  },
  {
    title: "Long-term partnerships",
    body: "We invest in repeat clients with dedicated account managers and tailored terms.",
  },
];

const testimonials = [
  {
    quote:
      "CKM has been our most dependable source of Indian spices for three years running. Quality, paperwork and timelines — all consistent.",
    name: "Procurement Head",
    org: "European Spice Importer",
  },
  {
    quote:
      "Their pre-shipment QC is genuinely thorough. We have never had to reject a container, which is rare in this trade.",
    name: "Founder",
    org: "Specialty Tea Brand, USA",
  },
  {
    quote:
      "Responsive, transparent and easy to work with. CKM feels like an extension of our own sourcing team.",
    name: "Supply Chain Manager",
    org: "GCC Foodservice Distributor",
  },
];

const marqueeRegions = [
  "United States", "United Kingdom", "Germany", "UAE", "Saudi Arabia",
  "Singapore", "Japan", "Australia", "Canada", "Netherlands",
  "France", "South Korea", "Malaysia", "Italy", "Spain",
];

const featuredExports = [
  {
    name: "Premium Spices",
    image:
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=85",
    tag: "Spices Board",
    rating: "4.9",
  },
  {
    name: "Agri",
    image:
      "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=900&q=85",
    tag: "APEDA",
    rating: "4.7",
  },
  // {
  //   name: "Plantation Coffee",
  //   image:
  //     "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=900&q=85",
  //   tag: "Coffee Board",
  //   rating: "4.8",
  // },
  // {
  //   name: "Indian Tea",
  //   image:
  //     "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=900&q=85",
  //   tag: "Tea Board",
  //   rating: "4.8",
  // },
  {
    name: "Garments",
    image: "/wardrobe-im.jpeg",
    tag: "Textile",
    rating: "4.7",
  },
  {
    name: "Leather Products",
    image: "/leathe.jpeg",
    tag: "Leather Exports",
    rating: "4.8",
  },
  
];

const exportQualityCards = [
  {
    title: "Quality Control",
    subtitle: "Inspection before shipment",
    icon: "✓",
    rows: [
      ["Origin Verified", "100%"],
      ["Lab Tested", "95%"],
      ["Grade Checked", "98%"],
    ],
  },
  {
    title: "Export Support",
    subtitle: "Complete trade handling",
    icon: "⇄",
    rows: [
      ["Sourcing", "90%"],
      ["Packing", "95%"],
      ["Shipping", "100%"],
    ],
  },
  {
    title: "Compliance",
    subtitle: "Documents and certificates",
    icon: "★",
    rows: [
      ["APEDA", "100%"],
      ["MPEDA", "95%"],
      ["FSSAI", "100%"],
    ],
  },
];

function FeaturedExportsSection() {
  const active = featuredExports[0];

  return (
    <section className="relative overflow-hidden bg-white py-16 lg:py-20">
      <div className="absolute left-8 top-4 text-[8rem] lg:text-[13rem] font-black leading-none text-black/5 select-none">
        01
      </div>

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* LEFT BIG COMMODITY IMAGE — hidden on mobile, shown on lg+ */}
          <div className="hidden lg:flex lg:col-span-4 relative min-h-[520px] lg:min-h-[620px] items-end justify-center">
            <div className="absolute bottom-0 left-0 right-0 h-[55%] rounded-t-[2.5rem] bg-[#d90928]" />

            <div className="relative z-10 w-full max-w-[330px] mx-auto text-center">
              <div className="relative mx-auto h-[420px] w-[250px] rounded-[2rem] overflow-hidden shadow-2xl shadow-black/25 bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={active.image}
                  alt={active.name}
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-left text-white">
                  <div className="text-xs font-bold uppercase tracking-[0.18em] text-white/80">
                    CKM Export
                  </div>
                  <h3 className="mt-1 text-3xl font-black leading-none">
                    {active.name}
                  </h3>
                </div>
              </div>

              <div className="mt-6 text-white">
                <p className="mt-2 text-xs text-white/90">
                  India origin verified products for global buyers
                </p>
                <a
                  href="#contact"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-white border-b border-white/70 pb-1"
                >
                  Send Bulk Enquiry ↗
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="col-span-full lg:col-span-8 flex flex-col justify-between">
            <div className="pt-2 lg:pt-4">
              <div className="max-w-3xl">
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#d90928]">
                  Featured Export Categories
                </span>
                <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.08] text-black">
                  Indian commodities,
                  <span className="block text-[#d90928]">ready for global trade.</span>
                </h2>
                <p className="mt-5 max-w-2xl text-sm lg:text-base leading-relaxed text-ink-2/80">
                  We are a registered Indian exporter and importer specialising in
                  agricultural, plantation, garments, leather and processed commodities. From
                  single-tonne specialty orders to multi-container bulk shipments,
                  our team handles sourcing, quality control, packing, shipping and documentation.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-5">
                {featuredExports.map((item, index) => (
                  <div
                    key={item.name}
                    className="group relative rounded-3xl bg-white p-3 shadow-md border border-gray-100 hover:shadow-2xl hover:-translate-y-1 transition-all overflow-hidden"
                  >
                    <div className="absolute top-5 right-5 z-10 rounded-full bg-[#d90928] px-3 py-1 text-[10px] font-black text-white shadow-lg">
                      {item.tag}
                    </div>
                    <div className="relative w-full h-36 sm:h-44 lg:h-52 rounded-2xl overflow-hidden bg-gray-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="px-2 pt-3 pb-2">
                      <div className="text-[11px] text-[#d90928] font-bold">
                        ★ {item.rating} Export Ready
                      </div>
                      <h3 className="mt-1 text-sm lg:text-base font-black text-ink leading-tight">
                        {item.name}
                      </h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 relative overflow-hidden rounded-[2rem] bg-black p-6 lg:p-8 text-white shadow-2xl shadow-black/20">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#d90928]/20 blur-2xl" />
              <div className="relative">
                <div className="text-sm font-bold uppercase tracking-[0.18em] text-[#d90928]">
                  Complete Export Handling
                </div>
                <h3 className="mt-2 text-3xl lg:text-4xl font-black leading-tight">
                  Sourcing to shipment, handled end to end.
                </h3>
              </div>

              <div className="relative mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {exportQualityCards.map((card) => (
                  <div key={card.title} className="rounded-2xl bg-white p-5 text-ink shadow-lg">
                    <div className="mx-auto -mt-9 mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-lg text-2xl">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#d90928]/10 text-[#d90928] font-black">
                        {card.icon}
                      </span>
                    </div>
                    <h4 className="text-center text-base font-black">{card.title}</h4>
                    <p className="mt-1 text-center text-[11px] text-muted">{card.subtitle}</p>
                    <div className="mt-4 space-y-3">
                      {card.rows.map(([label, value]) => (
                        <div key={label}>
                          <div className="flex justify-between text-[10px] text-muted">
                            <span>{label}</span>
                            <span>{value}</span>
                          </div>
                          <div className="mt-1 h-1.5 rounded-full bg-gray-100 overflow-hidden">
                            <span
                              className="block h-full rounded-full bg-[#d90928]"
                              style={{ width: value }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const renderDroppingText = (text: string, baseDelay: number, highlightColor: string = "") => {
    return text.split(" ").map((word, wordIdx) => (
      <span key={wordIdx} className="inline-block whitespace-nowrap mr-3 sm:mr-4 lg:mr-5">
        {word.split("").map((char, charIdx) => {
          // Calculate sequential delay for each character
          const delay = baseDelay + (wordIdx * 4 + charIdx) * 35;
          return (
            <span
              key={charIdx}
              className="inline-block transition-all duration-600 transform"
              style={{
                transitionDelay: `${delay}ms`,
                transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)", // easeOutBack (elastic bounce settling)
                opacity: isLoaded ? 1 : 0,
                transform: isLoaded ? "translateY(0)" : "translateY(-40px)",
                color: highlightColor ? highlightColor : undefined,
              }}
            >
              {char}
            </span>
          );
        })}
      </span>
    ));
  };

  return (
    <>
      <Navbar />
      {/* HERO */}
      {/* HERO */}
      <section
        id="home"
        className="relative isolate overflow-hidden bg-[#fff7ef] pt-20 pb-10 lg:pt-28 lg:pb-16 flex items-center min-h-[100svh] lg:min-h-[75vh]"
      >
        {/* FULL BANNER BACKGROUND IMAGE */}
        <div className="absolute inset-0 z-0 select-none pointer-events-none">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero-banner-bg.png"
            alt="CKM Exports and Imports global supply chain banner"
            className="h-full w-full object-cover object-center"
          />
          {/* Stunning gradient overlay to make text highly readable */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#fff7ef] via-[#fff7ef]/90 via-40% to-transparent max-lg:bg-[#fff7ef]/95" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-8 w-full h-full flex flex-col justify-center">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">

            {/* LEFT TEXT CONTENT */}
            <div className="lg:col-span-5 xl:col-span-6 relative z-20 pt-6 pb-6 lg:pt-8 lg:pb-12">

              <h1 className="text-[2rem] sm:text-4xl lg:text-5xl xl:text-[3.5rem] font-black leading-[1.05] tracking-tight text-[#111] flex flex-col gap-2">
                <span className="block">
                  {renderDroppingText("Premium Indian", 100)}
                  {renderDroppingText("exports,", 400, "#d90928")}
                </span>
                <span className="block mt-1 sm:mt-2">
                  {renderDroppingText("delivered with", 700)}
                  {renderDroppingText("trust.", 1050, "#d90928")}
                </span>
              </h1>

              <p
                className="mt-6 max-w-[480px] text-base lg:text-[15px] text-gray-600 leading-relaxed font-medium transition-all duration-[1200ms] ease-[cubic-bezier(0.215,0.61,0.355,1)]"
                style={{
                  transitionDelay: "1350ms",
                  opacity: isLoaded ? 1 : 0,
                  transform: isLoaded ? "translateY(0)" : "translateY(24px)",
                }}
              >
                CKM Exports and Imports specialises in agricultural, plantation, spices, leather products, garments, agri and
                processed commodities. From a single-tonne specialty order to multi-container
                bulk shipments, we handle sourcing, quality control, packing, shipping and
                documentation.
              </p>

              <div
                className="relative z-30 mt-8 flex flex-wrap gap-4 transition-all duration-[1200ms] ease-[cubic-bezier(0.215,0.61,0.355,1)]"
                style={{
                  transitionDelay: "1600ms",
                  opacity: isLoaded ? 1 : 0,
                  transform: isLoaded ? "translateY(0)" : "translateY(24px)",
                }}
              >
                <a
                  href="/products/"
                  className="relative z-30 inline-flex items-center justify-center gap-2 rounded-full bg-white border border-[#d90928] text-[#d90928] px-8 py-3.5 text-sm font-bold shadow-sm hover:bg-[#d90928] hover:text-white transition-all duration-300"
                >
                  View Products
                </a>
              </div>
            </div>

            <div className="hidden lg:block lg:col-span-7 xl:col-span-6" />
          </div>

          {/* MOBILE/TABLET IMAGE */}
          <div className="lg:hidden relative z-10 mt-2 mb-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/hero-banner-bg.png"
              alt="Indian export commodities and logistics conveyor"
              className="w-full h-48 sm:h-64 object-cover rounded-2xl shadow-lg border border-gray-100"
            />
          </div>
        </div>

        {/* TOP RIGHT SUPPORT CARD */}
        <div className="hidden lg:flex absolute right-12 top-28 z-20 items-center gap-4 rounded-xl bg-white border border-gray-100 px-6 py-4 shadow-xl">
          <div className="text-[#d90928]">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 18v-6a9 9 0 0 1 18 0v6"></path>
              <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path>
            </svg>
          </div>
          <div>
            <div className="text-xl font-black text-[#111]">24/7</div>
            <div className="text-[11px] font-semibold text-gray-500">Trade Support</div>
          </div>
        </div>

        {/* BOTTOM FLOATING CARDS - 3 IN A ROW (RIGHT-ALIGNED) */}
        <div className="pointer-events-none absolute bottom-24 left-0 right-0 z-30 hidden lg:flex justify-end max-w-7xl mx-auto px-5 lg:px-8 w-full">
          <div className="pointer-events-auto flex items-center gap-4">

            <div className="flex items-center gap-4 rounded-xl bg-white border border-gray-100 px-6 py-5 shadow-xl min-w-[260px] transform hover:-translate-y-1 transition-transform">
              <div className="text-[#d90928]">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                  <polyline points="9 12 11 14 15 10"></polyline>
                </svg>
              </div>
              <div>
                <div className="text-sm font-black text-[#111]">Quality Assured</div>
                <div className="text-[11px] font-medium text-gray-500 mt-0.5 leading-tight">Strict quality control<br />at every step</div>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-xl bg-white border border-gray-100 px-6 py-5 shadow-xl min-w-[260px] transform hover:-translate-y-1 transition-transform">
              <div className="text-blue-600">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="2" y1="12" x2="22" y2="12"></line>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                </svg>
              </div>
              <div>
                <div className="text-sm font-black text-[#111]">Global Shipping</div>
                <div className="text-[11px] font-medium text-gray-500 mt-0.5 leading-tight">Worldwide delivery<br />with trusted partners</div>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-xl bg-white border border-gray-100 px-6 py-5 shadow-xl min-w-[260px] transform hover:-translate-y-1 transition-transform">
              <div className="text-gray-700">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                  <line x1="12" y1="22.08" x2="12" y2="12"></line>
                </svg>
              </div>
              <div>
                <div className="text-sm font-black text-[#111]">Export Ready</div>
                <div className="text-[11px] font-medium text-gray-500 mt-0.5 leading-tight">Compliant packaging<br />and documentation</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FEATURED EXPORTS */}
      <FeaturedExportsSection />

      {/* PRODUCTS — browse by categories */}
      <section id="products" className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <CategoriesCarousel />
        </div>
      </section>

      {/* FEATURE TILES */}
      <section aria-label="Why CKM" className="bg-white pb-10 lg:pb-14">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              title: "Direct from Origin",
              body:
                "We source straight from Indian farms, cooperatives and certified processors — no middlemen, transparent pricing.",
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
                  <path d="M3 18c3-3 6-3 9-3s6 0 9 3" />
                  <path d="M12 15c0-3 1.5-6 5-7" />
                  <path d="M12 15c-1-2-2-3-4-3.5" />
                </svg>
              ),
            },
            {
              title: "Quality Assurance",
              body:
                "Pre-shipment inspection, third-party lab testing and grade verification on every container before it sails.",
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
                  <path d="M12 3l8 3v6c0 4.5-3.5 8.5-8 9-4.5-.5-8-4.5-8-9V6l8-3z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              ),
            },
            {
              title: "Global Shipping",
              body:
                "Door-to-port and door-to-door logistics to 25+ countries via trusted ocean and air freight partners.",
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
                  <path d="M3 17h18l-1.5 3H4.5L3 17z" />
                  <path d="M5 17V9h14v8" />
                  <path d="M12 5v4" />
                  <path d="M9 9h6" />
                </svg>
              ),
            },
            {
              title: "Full Compliance",
              body:
                "Complete export documentation — Phyto, FSSAI, COO, APEDA, MPEDA and Spices Board certifications.",
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
                  <path d="M7 3h7l5 5v13H7V3z" />
                  <path d="M14 3v5h5" />
                  <path d="M10 14l2 2 4-4" />
                </svg>
              ),
            },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border-2 border-brand/20 bg-white p-6 lg:p-7 text-center hover:border-brand hover:shadow-lg transition-all"
            >
              <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
                {f.icon}
              </div>
              <h3 className="mt-5 text-base lg:text-lg font-bold text-ink">{f.title}</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* OUR SUCCESS */}
      <section aria-label="Our success stories" className="bg-white pb-16 lg:pb-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="rounded-2xl bg-ink-2 text-white p-7 lg:p-8 flex flex-col">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-light">Our Projects</span>
            <h3 className="mt-3 text-2xl lg:text-3xl font-black leading-tight">Recent Shipments</h3>
            <p className="mt-4 text-sm text-white/75 leading-relaxed">
              A snapshot of the export programmes we have delivered for buyers
              across the Gulf, Europe and Asia — on time, on grade, on paper.
            </p>
            <a
              href="#contact"
              className="mt-auto pt-6 inline-flex items-center gap-2 self-start rounded-full bg-white text-ink px-5 py-2.5 text-xs font-bold hover:-translate-y-0.5 transition-transform"
            >
              Start an Order →
            </a>
          </div>

          {[
            {
              img: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=75",
              title: "Cardamom Export to UAE",
              meta: "12 MT · Grade AAA · Spices Board certified",
            },
            {
              img: "/shrimp.jpg",
              title: "Frozen Shrimp to USA",
              meta: "3 × 40' reefers · MPEDA approved",
            },
            {
              img: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=900&q=75",
              title: "Darjeeling Tea to Germany",
              meta: "8 MT · First Flush · Tea Board India",
            },
          ].map((s) => (
            <article
              key={s.title}
              className="group relative overflow-hidden rounded-2xl brand-gradient"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={s.img}
                alt={s.title}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="relative h-full min-h-[260px] flex flex-col justify-end p-5 text-white">
                <h4 className="text-base lg:text-lg font-bold leading-snug">{s.title}</h4>
                <p className="mt-1 text-xs text-white/80">{s.meta}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-center gap-2">
          <span className="h-1.5 w-6 rounded-full bg-brand" />
          <span className="h-1.5 w-1.5 rounded-full bg-line" />
          <span className="h-1.5 w-1.5 rounded-full bg-line" />
        </div>
      </section>

      {/* STATS */}
      <section className="relative overflow-hidden bg-black py-16 lg:py-20">
        {/* Red glow blobs */}
        <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-[#d90928]/30 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-[#d90928]/20 blur-3xl pointer-events-none" />
        {/* Diagonal accent stripe */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -right-20 top-0 h-full w-1 bg-[#d90928]/40 rotate-[20deg] origin-top" />
          <div className="absolute -right-10 top-0 h-full w-px bg-[#d90928]/20 rotate-[20deg] origin-top" />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
          {/* Top label */}
          <div className="mb-10 text-center">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#d90928]">
              <span className="h-px w-8 bg-[#d90928]" />
              By the numbers
              <span className="h-px w-8 bg-[#d90928]" />
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10">
            {stats.map((s, i) => (
              <div key={s.label} className="flex flex-col items-center px-6 py-4 group">
                <div className="text-5xl lg:text-7xl font-black text-white group-hover:text-[#d90928] transition-colors duration-300 tabular-nums">
                  {s.value}
                </div>
                <div className="mt-3 h-0.5 w-8 bg-[#d90928] rounded-full" />
                <div className="mt-3 text-xs lg:text-sm font-semibold uppercase tracking-[0.18em] text-white/50">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">About CKM</span>
            <h2 className="mt-4 text-3xl lg:text-5xl font-black tracking-tight text-ink leading-tight">
              An Indian trading house
              <br />
              <span className="text-brand">built on trust.</span>
            </h2>
            <p className="mt-5 text-lg text-muted leading-relaxed">
              We are a registered Indian exporter and importer specialising in
              agricultural, plantation, garments, leather and processed commodities. From a
              single-tonne specialty order to multi-container bulk shipments,
              our team handles every step — sourcing, quality control, packing,
              shipping and documentation — so our clients can buy with confidence.
            </p>
            <ul className="mt-8 space-y-3">
              {[
                "Direct partnerships with farms, cooperatives and certified processors",
                "Registered with India's key commodity boards and export promotion councils",
                "Dedicated logistics desk for ocean and air freight worldwide",
                "Tailored solutions for importers, distributors, retailers and brands",
              ].map((p) => (
                <li key={p} className="flex gap-3 text-base text-ink-2">
                  <span className="mt-1 h-5 w-5 shrink-0 rounded-full brand-gradient text-white text-xs font-bold inline-flex items-center justify-center">✓</span>
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 brand-gradient rounded-3xl opacity-10 blur-2xl" />
            <div className="relative rounded-3xl bg-ink text-white p-8 lg:p-10 overflow-hidden">
              <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full brand-gradient opacity-30 blur-2xl" />
              <div className="relative">
                <div className="text-sm font-semibold uppercase tracking-wider text-brand-light">Our Mission</div>
                <p className="mt-4 text-2xl font-bold leading-snug">
                  &ldquo;To connect the richness of Indian produce with the
                  world&rsquo;s buyers through honest trade, uncompromising
                  quality and dependable service.&rdquo;
                </p>
                <div className="mt-8 grid grid-cols-2 gap-6">
                  <div>
                    <div className="text-3xl font-black">25+</div>
                    <div className="mt-1 text-sm text-white/70">Export destinations</div>
                  </div>
                  <div>
                    <div className="text-3xl font-black">8</div>
                    <div className="mt-1 text-sm text-white/70">Commodity verticals</div>
                  </div>
                  <div>
                    <div className="text-3xl font-black">100%</div>
                    <div className="mt-1 text-sm text-white/70">Documentation compliance</div>
                  </div>
                  <div>
                    <div className="text-3xl font-black">A+</div>
                    <div className="mt-1 text-sm text-white/70">Buyer satisfaction</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="relative overflow-hidden bg-white py-0">
        <div className="grid lg:grid-cols-5">
          {/* LEFT PANEL — dark sticky heading */}
          <div className="relative lg:col-span-2 bg-black flex flex-col justify-between p-8 lg:p-14 min-h-0">
            {/* decorative blob */}
            <div className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-[#d90928]/25 blur-3xl pointer-events-none" />
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#d90928]">
                <span className="h-px w-6 bg-[#d90928]" />
                Our Services
              </span>
              <h2 className="mt-5 text-3xl lg:text-5xl font-black text-white leading-tight tracking-tight">
                Everything<br />
                <span className="text-[#d90928]">export,</span><br />
                handled.
              </h2>
              <p className="mt-6 text-sm lg:text-base text-white/50 leading-relaxed max-w-xs">
                From procurement to customs clearance — we manage the full export
                journey so you receive your shipment hassle-free.
              </p>
            </div>
            <a
              href="#contact"
              className="mt-10 self-start inline-flex items-center gap-2 rounded-full bg-[#d90928] text-white px-7 py-3.5 text-sm font-bold shadow-lg shadow-[#d90928]/30 hover:bg-[#aa0000] transition-colors"
            >
              Get Started →
            </a>
          </div>

          {/* RIGHT PANEL — service rows */}
          <div className="lg:col-span-3 divide-y divide-gray-100">
            {services.map((s, i) => (
              <div
                key={s.title}
                className="group flex items-start gap-6 px-8 lg:px-12 py-8 hover:bg-[#d90928] transition-colors duration-300 cursor-default"
              >
                {/* Number */}
                <span className="shrink-0 mt-1 text-xs font-black tabular-nums text-[#d90928] group-hover:text-white/60 transition-colors w-6">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-base lg:text-lg font-black text-black group-hover:text-white transition-colors leading-snug">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-500 group-hover:text-white/75 transition-colors leading-relaxed">
                    {s.body}
                  </p>
                </div>
                {/* Arrow */}
                <span className="shrink-0 self-center ml-4 h-9 w-9 rounded-full border border-gray-200 group-hover:border-white/40 flex items-center justify-center text-gray-300 group-hover:text-white transition-all group-hover:translate-x-1 duration-300">
                  →
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="relative bg-[#f7f7f7] py-20 lg:py-28 overflow-hidden">

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8">

          {/* FULL-WIDTH HEADLINE */}
          <div className="mb-12 border-b border-gray-200 pb-10">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#d90928]">Why Choose Us</span>
                <h2 className="mt-3 text-4xl sm:text-5xl lg:text-7xl font-black text-black leading-[0.95] tracking-tighter">
                  Built for<br />
                  <span className="text-[#d90928]">serious</span> trade.
                </h2>
              </div>
              <p className="lg:max-w-sm text-base text-gray-500 leading-relaxed">
                We don&rsquo;t just ship containers — we build long-term trade partnerships rooted in transparency, quality and trust.
              </p>
            </div>
          </div>

          {/* BENTO GRID */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-4">

            {/* BIG HERO STAT CARD */}
            <div className="sm:col-span-2 lg:col-span-4 lg:row-span-2 relative overflow-hidden rounded-3xl bg-[#d90928] p-8 lg:p-10 flex flex-col justify-between min-h-[240px] lg:min-h-[320px]">
              <div className="absolute -right-12 -bottom-12 h-48 w-48 rounded-full bg-black/15 blur-2xl" />
              <div className="absolute -left-8 -top-8 h-32 w-32 rounded-full bg-white/10 blur-xl" />
              <div className="relative">
                <div className="text-[80px] lg:text-[100px] font-black text-white leading-none">98<span className="text-white/50">%</span></div>
                <div className="mt-2 text-lg font-black text-white uppercase tracking-wider">Repeat Buyers</div>
                <p className="mt-4 text-sm text-white/70 leading-relaxed">
                  Nearly every importer who places one order with CKM places a second. That&rsquo;s the metric we&rsquo;re proudest of.
                </p>
              </div>
              <div className="relative mt-8 flex gap-6 border-t border-white/20 pt-6">
                {[{ v: "25+", l: "Countries" }, { v: "8", l: "Verticals" }, { v: "A+", l: "Rating" }].map(s => (
                  <div key={s.l}>
                    <div className="text-2xl font-black text-white">{s.v}</div>
                    <div className="text-[10px] uppercase tracking-wider text-white/60 mt-0.5">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* REASON CARDS — right side */}
            {[
              {
                num: "01", title: "Direct from origin",
                body: "We work straight with farms, cooperatives and certified processors — no middlemen.",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                    <path d="M2 21c0-3 1.85-5.36 5.08-6" />
                  </svg>
                ),
              },
              {
                num: "02", title: "Board-registered exporter",
                body: "Compliant with Spices Board, Tea Board, Coffee Board, MPEDA and APEDA standards.",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                    <line x1="3" y1="22" x2="21" y2="22" /><line x1="6" y1="18" x2="6" y2="11" /><line x1="10" y1="18" x2="10" y2="11" /><line x1="14" y1="18" x2="14" y2="11" /><line x1="18" y1="18" x2="18" y2="11" /><polygon points="12 2 20 7 4 7" />
                  </svg>
                ),
              },
              {
                num: "03", title: "Strict quality control",
                body: "Sample approval, third-party testing and inspection before every shipment.",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                    <path d="M6 18h8" /><path d="M3 22h18" /><path d="M14 22a7 7 0 1 0 0-14h-1" /><path d="M9 14h2" /><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z" /><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" />
                  </svg>
                ),
              },
              {
                num: "04", title: "Global logistics network",
                body: "Reliable freight partners delivering to North America, Europe, GCC and APAC.",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                    <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                ),
              },
              {
                num: "05", title: "Transparent pricing",
                body: "Honest CIF/FOB quotes, no hidden costs, and competitive market-linked rates.",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                    <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                  </svg>
                ),
              },
              {
                num: "06", title: "Long-term partnerships",
                body: "We invest in repeat clients with dedicated account managers and tailored terms.",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                    <path d="M11 17a4 4 0 0 1-8 0v-1a5 5 0 0 1 5-5h2" /><path d="M21 17a4 4 0 0 1-8 0v-1a5 5 0 0 1 5-5h2" /><circle cx="7" cy="6" r="3" /><circle cx="17" cy="6" r="3" />
                  </svg>
                ),
              },
            ].map((r) => (
              <div
                key={r.num}
                className="col-span-1 lg:col-span-4 group relative overflow-hidden rounded-3xl bg-white border border-gray-100 p-7 hover:border-[#d90928] hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                {/* Large number watermark */}
                <div className="absolute right-4 top-2 text-[5rem] font-black text-gray-50 select-none leading-none group-hover:text-[#d90928]/5 transition-colors">
                  {r.num}
                </div>
                <div className="relative">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#d90928]/10 text-[#d90928] mb-4 group-hover:bg-[#d90928] group-hover:text-white transition-colors">
                    {r.icon}
                  </div>
                  <h3 className="text-base lg:text-lg font-black text-black leading-snug">{r.title}</h3>
                  <div className="mt-2 h-0.5 w-6 bg-[#d90928] rounded-full" />
                  <p className="mt-3 text-sm text-gray-500 leading-relaxed">{r.body}</p>
                </div>
              </div>
            ))}
          </div>

          {/* BOTTOM BANNER STRIP */}
          <div className="mt-6 rounded-3xl bg-black p-6 lg:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.22em] text-[#d90928]">Ready to start?</div>
              <div className="mt-1 text-xl lg:text-2xl font-black text-white">Send your sourcing enquiry today.</div>
            </div>
            <a
              href="#contact"
              className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#d90928] text-white px-7 py-3.5 text-sm font-bold hover:bg-[#aa0000] transition-colors shadow-lg shadow-[#d90928]/30"
            >
              Get a Quote →
            </a>
          </div>
        </div>
      </section>



      {/* PROCESS — horizontal flow line */}
      <section id="process" className="relative py-20 lg:py-28 overflow-hidden bg-white">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 h-72 w-72 rounded-full brand-gradient opacity-[0.05] blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand">
              <span className="h-px w-8 bg-brand" />
              How We Work
              <span className="h-px w-8 bg-brand" />
            </span>
            <h2 className="mt-4 text-3xl lg:text-5xl font-black tracking-tight text-ink leading-[1.1]">
              From your enquiry to <span className="text-brand">your dock.</span>
            </h2>
            <p className="mt-4 text-base lg:text-lg text-muted leading-relaxed">
              A clear six-step journey — designed so you always know exactly
              where your shipment is and what comes next.
            </p>
          </div>

          <ProcessFlow steps={process} />

          {/* bottom CTA */}
          <div className="mt-16 lg:mt-20 text-center">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full brand-gradient text-white px-7 py-3.5 text-sm font-bold shadow-lg shadow-brand/25 hover:-translate-y-0.5 transition-transform"
            >
              Start your shipment
              <span aria-hidden>→</span>
            </a>
            <p className="mt-3 text-xs text-muted">
              Average response time: <span className="font-bold text-ink">under 24 hours</span>
            </p>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-surface py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand">
              <span className="h-px w-8 bg-brand" />
              What buyers say
            </span>
            <h2 className="mt-4 text-3xl lg:text-5xl font-black tracking-tight text-ink leading-tight">
              Trusted across <span className="text-brand">continents.</span>
            </h2>
            <p className="mt-4 text-base lg:text-lg text-muted max-w-xl">
              Hear from the importers, brand owners and distributors who rely on
              CKM for their Indian sourcing.
            </p>
          </div>
          <div className="mt-12 lg:mt-14">
            <TestimonialsCarousel items={testimonials} />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-5 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl brand-gradient p-10 lg:p-16 text-white">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
            <div className="absolute -left-16 -bottom-16 h-72 w-72 rounded-full bg-black/20 blur-2xl" />
            <div className="relative grid lg:grid-cols-3 gap-8 items-center">
              <div className="lg:col-span-2">
                <h2 className="text-3xl lg:text-4xl font-black tracking-tight leading-tight">
                  Ready to import premium Indian commodities?
                </h2>
                <p className="mt-3 text-white/90 text-lg">
                  Tell us what you need. We&rsquo;ll send samples, a quotation
                  and a clear export plan within 48 hours.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:justify-end">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-white text-ink px-6 py-3.5 text-sm font-bold shadow-lg hover:-translate-y-0.5 transition-transform"
                >
                  Contact Sales →
                </a>
                <a
                  href="mailto:info@ckmexports.com"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3.5 text-sm font-semibold hover:bg-white/10 transition-colors"
                >
                  Email Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-ink text-white py-14 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-light">Contact</span>
            <h2 className="mt-4 text-3xl lg:text-5xl font-black tracking-tight leading-tight">
              Let&rsquo;s build a shipment together.
            </h2>
            <p className="mt-5 text-white/70 text-lg">
              Whether you&rsquo;re a first-time importer or a long-running
              distributor, our team is ready to help you source from India.
            </p>

            <div className="mt-10 space-y-6">
              <div>
                <div className="text-xs uppercase tracking-wider text-brand-light">Email</div>
                <a href="mailto:info@ckmexports.com" className="mt-1 block text-lg font-semibold hover:text-brand-light">
                  info@ckmexports.com
                </a>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-brand-light">Phone / WhatsApp</div>
                <a href="tel:+919035416997" className="mt-1 block text-lg font-semibold hover:text-brand-light">
                  +91 9035416997
                </a>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-brand-light">Office</div>
                <p className="mt-1 text-base text-white/80">
                 No 295/4, Rose Garden, G Block, Belly Area, Annanagar, Chennai 600040 Tamilnadu, India
                </p>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-brand-light">Working Hours</div>
                <p className="mt-1 text-base text-white/80">
                  Mon &ndash; Sat &middot; 09:00 &ndash; 19:00 IST
                </p>
              </div>
            </div>
          </div>

          <form className="lg:col-span-3 rounded-3xl bg-white text-ink p-8 lg:p-10 shadow-2xl">
            <h3 className="text-2xl font-black">Send an enquiry</h3>
            <p className="mt-1 text-sm text-muted">
              We respond within one business day.
            </p>

            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <Field
                label="Full name"
                id="name"
                placeholder="Jane Smith"
                required
              />

              <Field
                label="Company"
                id="company"
                placeholder="Smith Imports Ltd."
              />

              <Field
                label="Email"
                id="email"
                type="email"
                placeholder="you@company.com"
                required
              />

              <Field
                label="Phone"
                id="phone"
                placeholder="+1 555 000 0000"
              />

              <div className="sm:col-span-2">
                <label
                  htmlFor="product"
                  className="text-xs font-bold uppercase tracking-wider text-ink-2"
                >
                  Product interest
                </label>

                <select
                  id="product"
                  name="product"
                  className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/15"
                >
                  <option>Tea</option>
                  <option>Coffee</option>
                  <option>Spices</option>
                  <option>Rubber and Rubber Products</option>
                  <option>Marine Products</option>
                  <option>Agri and Processed Foods</option>
                  <option>Tobacco</option>
                  <option>Coir and Coir Products</option>
                  <option>Rice</option>
                  <option>Garments</option>
                  <option>Leather Products</option>
                  <option>Vegetables</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="message"
                  className="text-xs font-bold uppercase tracking-wider text-ink-2"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Quantity, destination port, packaging preferences, target timeline"
                  className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/15 resize-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-7 inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full brand-gradient text-white px-7 py-3.5 text-sm font-bold shadow-lg shadow-brand/20 hover:-translate-y-0.5 transition-transform"
            >
              Send Enquiry
            </button>

            <p className="mt-4 text-xs text-muted">
              By submitting, you agree to be contacted by the CKM team regarding your enquiry.
            </p>
          </form>
        </div>
      </section>

      <Footer />
    </>
  );
}

type FieldProps = {
  label: string;
  id: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
};

function Field({ label, id, type = "text", placeholder, required }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="text-xs font-bold uppercase tracking-wider text-ink-2">
        {label}{required && <span className="text-brand"> *</span>}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        required={required}
        className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/15"
      />
    </div>
  );
}

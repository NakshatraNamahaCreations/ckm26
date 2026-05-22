"use client";

import { useEffect, useRef, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const categories = [
  {
    id: "tea",
    title: "Tea",
    badge: "Tea Board of India",
    tagline: "Single-origin Indian teas, globally certified.",
    description:
      "We source premium Assam, Darjeeling and Nilgiri teas directly from estate gardens registered with the Tea Board of India. From first-flush specialties to bulk CTC grades, every lot is tested for quality, moisture and purity before export.",
    count: "8+ varieties",
    image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=900&q=80",
    color: "#16a34a",
    lightBg: "#f0fdf4",
    items: ["Assam CTC & Orthodox", "Darjeeling First Flush", "Darjeeling Second Flush", "Nilgiri Orthodox", "Green Tea", "White Tea", "Specialty Blends", "Dust & Fannings"],
    certifications: ["Tea Board of India", "FSSAI", "Organic Available"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M17 8h1a4 4 0 0 1 0 8h-1" /><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" /><line x1="6" y1="2" x2="6" y2="4" /><line x1="10" y1="2" x2="10" y2="4" /><line x1="14" y1="2" x2="14" y2="4" />
      </svg>
    ),
  },
  {
    id: "coffee",
    title: "Coffee",
    badge: "Coffee Board of India",
    tagline: "Arabica & Robusta from India's finest estates.",
    description:
      "Karnataka, Kerala and Tamil Nadu produce some of the world's most sought-after Arabica and Robusta beans. We source green and processed coffee directly from Coffee Board–registered growers and exporters with full traceability.",
    count: "6+ grades",
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=900&q=80",
    color: "#92400e",
    lightBg: "#fffbeb",
    items: ["Arabica Plantation A/B/C", "Robusta Cherry AB", "Monsooned Malabar", "Specialty Micro-lots", "Green Coffee Beans", "Processed / Roasted"],
    certifications: ["Coffee Board India", "Rainforest Alliance", "UTZ Available"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M18 8h1a4 4 0 0 1 0 8h-1" /><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4Z" /><line x1="6" y1="2" x2="6" y2="4" /><line x1="10" y1="2" x2="10" y2="4" /><line x1="14" y1="2" x2="14" y2="4" />
      </svg>
    ),
  },
  {
    id: "spices",
    title: "Spices",
    badge: "Spices Board of India",
    tagline: "20+ premium spices, origin certified.",
    description:
      "India is the world's largest producer and exporter of spices. We supply Spices Board–certified cardamom, black pepper, chilli, turmeric, ginger, cumin and more — in whole, ground and oleoresin forms with full lab certification.",
    count: "20+ items",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=80",
    color: "#dc2626",
    lightBg: "#fff1f2",
    items: ["Red Chilli", "Cumin Seeds", "Coriander Seeds", "Turmeric", "Fennel Seeds", "Fenugreek", "Cardamom", "Mustard Seeds", "Ginger", "Black Pepper"],
    certifications: ["Spices Board India", "FSSAI", "APEDA", "Phyto Certificate"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M12 2a5 5 0 0 1 5 5c0 6-5 10-5 10S7 13 7 7a5 5 0 0 1 5-5z" /><circle cx="12" cy="7" r="1.5" /><path d="M8 20c1 1 2.5 2 4 2s3-1 4-2" />
      </svg>
    ),
  },
  {
    id: "marine",
    title: "Marine Products",
    badge: "MPEDA Certified",
    tagline: "Fresh, frozen & processed seafood for global markets.",
    description:
      "MPEDA-approved frozen shrimp, fish and other seafood products sourced from India's coastal processing units. Full cold-chain management from harvest to reefer container — meeting EU, USA and GCC import standards.",
    count: "12+ items",
    image: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=900&q=80",
    color: "#0284c7",
    lightBg: "#f0f9ff",
    items: ["Frozen Vannamei Shrimp", "Black Tiger Shrimp", "Frozen Fish Fillets", "Squid & Cuttlefish", "Ribbon Fish", "Mackerel", "Prawns (IQF/Block)", "Value-added Seafood"],
    certifications: ["MPEDA", "EU Approved", "HACCP", "BRC Available"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M2 16s2-4 6-4 6 4 6 4" /><path d="M16 10c1.5-1 4-1.5 6-1 0 0-1 3-4 4" /><circle cx="8" cy="10" r="3" /><path d="M2 20h20" />
      </svg>
    ),
  },
  {
    id: "rubber",
    title: "Rubber & Rubber Products",
    badge: "Rubber Board India",
    tagline: "Natural rubber from Indian plantations.",
    description:
      "India is the fourth-largest natural rubber producer globally. We supply RSS grades, crumb rubber (ISNR), latex concentrate and processed rubber products sourced from Rubber Board–registered plantations in Kerala and the North-East.",
    count: "5+ grades",
    image: "https://images.unsplash.com/photo-1532153975070-2e9ab71f1b14?auto=format&fit=crop&w=900&q=80",
    color: "#52525b",
    lightBg: "#f9fafb",
    items: ["RSS 1 / RSS 3 / RSS 4", "ISNR 10 / ISNR 20", "Latex Concentrate (60%)", "Centrifuged Latex", "Crepe Rubber", "Rubber Sheets"],
    certifications: ["Rubber Board India", "BIS Standards", "ISO Grades"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <circle cx="12" cy="12" r="3" /><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      </svg>
    ),
  },
  {
    id: "agri",
    title: "Agri & Processed Foods",
    badge: "APEDA Listed",
    tagline: "Rice, pulses, grains and processed exports.",
    description:
      "APEDA-registered fresh produce and processed foods including Basmati and non-Basmati rice, pulses, fresh vegetables and a range of processed and value-added food products cleared for export to major global markets.",
    count: "15+ items",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=900&q=80",
    color: "#ca8a04",
    lightBg: "#fefce8",
    items: ["Basmati Rice", "Non-Basmati Rice", "Toor Dal / Chana Dal", "Onion & Garlic", "Fresh Vegetables", "Mango Pulp", "Groundnuts", "Processed Snacks"],
    certifications: ["APEDA", "FSSAI", "Phyto Certificate", "COO Available"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M12 2a10 10 0 0 1 0 20" /><path d="M12 2a10 10 0 0 0 0 20" /><path d="M2 12h20" /><path d="M12 2c-2.5 2.5-4 6-4 10s1.5 7.5 4 10" /><path d="M12 2c2.5 2.5 4 6 4 10s-1.5 7.5-4 10" />
      </svg>
    ),
  },
  {
    id: "tobacco",
    title: "Tobacco",
    badge: "Tobacco Board India",
    tagline: "Premium Indian tobacco, board certified.",
    description:
      "Tobacco Board–registered varieties from Andhra Pradesh and Karnataka. We handle FCV, BIDI, burley and oriental varieties with full documentation including Tobacco Board certificates and importing-country compliance.",
    count: "4+ varieties",
    image: "https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&w=900&q=80",
    color: "#9a3412",
    lightBg: "#fff7ed",
    items: ["FCV Tobacco", "BIDI Tobacco", "Burley Tobacco", "Oriental Varieties"],
    certifications: ["Tobacco Board India", "APEDA", "Phyto Certificate"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M3 18h14" /><path d="M3 14h14" /><path d="M17 18v-4" /><path d="M19 18a2 2 0 0 0 0-4" /><path d="M14 10c0-3 2-5 5-5" /><path d="M19 5c1 0 2 .5 2 2s-1 3-2 3" />
      </svg>
    ),
  },
  {
    id: "coir",
    title: "Coir & Coir Products",
    badge: "Coir Board India",
    tagline: "Eco-friendly coir from India's cooperatives.",
    description:
      "Sustainably produced coir fibre, mats, ropes and growing substrates sourced from Coir Board–registered cooperatives in Kerala and Tamil Nadu. Widely used in horticulture, flooring, erosion control and packaging industries worldwide.",
    count: "6+ products",
    image: "/coi.jpeg",
    color: "#0d9488",
    lightBg: "#f0fdfa",
    items: ["Coir Fibre (Brown & White)", "Coir Mats & Matting", "Coir Ropes", "Coir Pith / Cocopeat", "Coir Geotextiles", "Grow Bags"],
    certifications: ["Coir Board India", "APEDA", "Eco-certified"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M12 2C6 2 2 8 2 12s4 10 10 10 10-4 10-10S18 2 12 2z" /><path d="M8 12c0-2.2 1.8-4 4-4s4 1.8 4 4-1.8 4-4 4-4-1.8-4-4z" /><path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
      </svg>
    ),
  },
  {
    id: "eggs",
    title: "Eggs",
    badge: "NECC Registered",
    tagline: "Farm-fresh table & hatching eggs for export.",
    description:
      "NECC-registered table and hatching eggs sourced from biosecure poultry farms across Andhra Pradesh, Tamil Nadu and Karnataka. Graded, candled and packed in export-ready cartons with full cold-chain handling and veterinary health certification.",
    count: "5+ grades",
    image: "/eggs.jpeg",
    color: "#f59e0b",
    lightBg: "#fffbeb",
    items: ["White Table Eggs", "Brown Table Eggs", "Hatching Eggs", "Liquid Egg Products", "Egg Powder"],
    certifications: ["NECC", "FSSAI", "Veterinary Health Cert", "APEDA"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <ellipse cx="12" cy="13" rx="6" ry="8" /><path d="M9 11c0-2 1-4 3-4" />
      </svg>
    ),
  },
  {
    id: "vegetables",
    title: "Vegetables",
    badge: "APEDA Certified",
    tagline: "Fresh Indian vegetables, globally exported.",
    description:
      "APEDA-certified fresh vegetables sourced directly from farmer cooperatives across Maharashtra, Karnataka and Gujarat. Pre-cooled, sorted and packed for sea and air freight with phytosanitary certification — meeting EU, GCC and Southeast Asia import standards.",
    count: "20+ items",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80",
    color: "#65a30d",
    lightBg: "#f7fee7",
    items: [ "Broccoli", "Eggplant", "Artichoke", "Asparagus", "Carrot", "Cucumber", "Peppers", "Beans", "Cauliflower", "Baked Beans", "Beetroot", "Brussels Sprouts", "Corn", "Pea", "Mustard Greens", "Arugula", "Avocado", "Chickpea", "Greens", "Kale", "Lentils", "Radish", "Coconut"],
    certifications: ["APEDA", "Phyto Certificate", "GlobalGAP", "FSSAI"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M12 2c-1 2-2 4-2 6a4 4 0 0 0 8 0c0-2-1-4-2-6" /><path d="M5 12c-1 1-2 3-2 5a5 5 0 0 0 10 0" /><path d="M14 14a5 5 0 0 0 7 5c0-3-2-5-4-6" />
      </svg>
    ),
  },
  {
    id: "rice",
    title: "Rice",
    badge: "APEDA Certified",
    tagline: "Basmati & non-Basmati rice, milled to spec.",
    description:
      "APEDA-registered Basmati and non-Basmati rice sourced from the paddy belts of Punjab, Haryana, Uttar Pradesh and Andhra Pradesh. Steam-aged, sortex-cleaned and milled to buyer-specified length, moisture and broken percentage — packed in jute, PP and consumer SKUs for global retail.",
    count: "10+ varieties",
    image: "/ric.jpeg",
    color: "#b45309",
    lightBg: "#fffbeb",
    items: ["1121 Basmati", "1509 Basmati", "Pusa Basmati", "Traditional Basmati", "Sona Masoori", "IR-64 Parboiled", "PR-11 / PR-14", "Sharbati Rice", "Brown Rice", "Broken Rice"],
    certifications: ["APEDA", "FSSAI", "Sortex Cleaned", "Phyto Certificate"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <ellipse cx="8" cy="7" rx="1.5" ry="3" transform="rotate(-20 8 7)" /><ellipse cx="14" cy="8" rx="1.5" ry="3" transform="rotate(15 14 8)" /><ellipse cx="10" cy="13" rx="1.5" ry="3" transform="rotate(-10 10 13)" /><ellipse cx="16" cy="14" rx="1.5" ry="3" transform="rotate(25 16 14)" /><ellipse cx="9" cy="18" rx="1.5" ry="3" transform="rotate(10 9 18)" />
      </svg>
    ),
  },
  {
    id: "dals",
    title: "Indian Dals",
    badge: "APEDA Listed",
    tagline: "Premium Indian pulses, milled & sortexed.",
    description:
      "Sortex-cleaned and machine-graded pulses from Madhya Pradesh, Maharashtra and Rajasthan. We supply whole and split dals, raw and polished, in bulk and consumer packs — fully compliant with FSSAI and importing-country food safety standards.",
    count: "10+ varieties",
    image: "/dal.jpeg",
    color: "#a16207",
    lightBg: "#fefce8",
    items: ["Toor Dal (Arhar)", "Chana Dal", "Moong Dal (Whole & Split)", "Urad Dal", "Masoor Dal", "Kabuli Chana", "Black Chana", "Rajma", "Lobia / Cowpea", "Green Peas"],
    certifications: ["APEDA", "FSSAI", "Sortex Cleaned", "Non-GMO"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <circle cx="7" cy="9" r="2" /><circle cx="14" cy="7" r="2" /><circle cx="17" cy="13" r="2" /><circle cx="10" cy="15" r="2" /><circle cx="15" cy="18" r="1.5" /><circle cx="6" cy="16" r="1.5" />
      </svg>
    ),
  },
  {
    id: "garments",
    title: "Garments",
    badge: "AEPC Registered",
    tagline: "Ready-made apparel from India's textile hubs.",
    description:
      "AEPC-registered ready-made garments manufactured in Tirupur, Ludhiana and Bengaluru. We export knits, woven and home textiles in cotton, linen and blended fabrics — with OEKO-TEX and GOTS options for sustainable, compliant supply chains.",
    count: "15+ categories",
    image: "/wardrobe-im.jpeg",
    color: "#7c3aed",
    lightBg: "#faf5ff",
    items: ["Men's T-Shirts & Polos", "Women's Tops & Tees", "Kids Wear", "Knitted Innerwear", "Woven Shirts", "Denim & Trousers", "Home Textiles", "Cotton Bed Linen"],
    certifications: ["AEPC", "OEKO-TEX", "GOTS Available", "SEDEX / BSCI"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M9 3 4 7v4l3-1v11h10V10l3 1V7l-5-4-3 2-3-2z" />
      </svg>
    ),
  },
  {
    id: "leather",
    title: "Leather Products",
    badge: "CLE Certified",
    tagline: "Finished leather & goods from Indian tanneries.",
    description:
      "Council for Leather Exports (CLE)–certified finished leather, footwear, gloves and accessories crafted in Chennai, Kanpur and Kolkata clusters. Sourced from LWG-audited tanneries with full compliance for EU REACH and US import regulations.",
    count: "8+ categories",
    image: "/leathe.jpeg",
    color: "#78350f",
    lightBg: "#fef3c7",
    items: ["Finished Leather", "Leather Footwear", "Leather Gloves", "Leather Bags & Wallets", "Leather Belts", "Industrial Safety Gloves", "Leather Garments", "Leather Accessories"],
    certifications: ["CLE India", "LWG Audited", "REACH Compliant", "SEDEX"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M5 8h14l-1 12H6L5 8z" /><path d="M9 8V5a3 3 0 0 1 6 0v3" /><path d="M9 13h6" />
      </svg>
    ),
  },
];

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
                {categories.map((c, i) => (
                  <button
                    key={c.id}
                    onClick={() => {
                      setActiveCategory(c);
                      document.getElementById("category-explorer")?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    className={`group rounded-2xl border p-4 text-center transition-all duration-300 hover:-translate-y-1 ${
                      activeCategory.id === c.id
                        ? "border-transparent shadow-xl scale-105"
                        : "border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20"
                    }`}
                    style={activeCategory.id === c.id ? { background: c.color, borderColor: c.color } : {}}
                  >
                    <div className="flex justify-center mb-2 text-white">{c.icon}</div>
                    <div className="text-xs font-black text-white leading-tight">{c.title}</div>
                    <div className="text-[9px] text-white/50 mt-0.5">{c.count}</div>
                  </button>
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
                Click any category to explore individual products, certifications and enquiry options.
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
                      document.getElementById("category-explorer")?.scrollIntoView({ behavior: "smooth", block: "start" });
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

                  {/* top badge */}
                  <div className="absolute top-5 left-5 flex items-center gap-2">
                    <span className="text-white">{activeCategory.icon}</span>
                    <span className="px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-white"
                      style={{ background: activeCategory.color }}>
                      {activeCategory.badge}
                    </span>
                  </div>

                  {/* count badge */}
                  <div className="absolute top-5 right-5 px-4 py-2 rounded-full bg-black/50 backdrop-blur-md border border-white/10">
                    <span className="text-xs font-black text-white">{activeCategory.count}</span>
                  </div>

                  {/* bottom title */}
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

                  {/* product items grid */}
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

                  {/* certifications */}
                  <div className="mb-7">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-3">Certifications</div>
                    <div className="flex flex-wrap gap-2">
                      {activeCategory.certifications.map((cert) => (
                        <span key={cert} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11px] font-bold text-white"
                          style={{ borderColor: `${activeCategory.color}50`, background: `${activeCategory.color}15`, color: activeCategory.color }}>
                          <span className="h-1.5 w-1.5 rounded-full flex-shrink-0" style={{ background: activeCategory.color }} />
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA row */}
                  <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-white/8">
                    <a href="/contact"
                      className="inline-flex items-center gap-2 rounded-full text-white px-6 py-3 text-sm font-bold shadow-lg hover:-translate-y-0.5 transition-all"
                      style={{ background: activeCategory.color, boxShadow: `0 8px 24px ${activeCategory.color}40` }}>
                      Request a Sample →
                    </a>
                    <a href="/contact"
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
      <section className="py-14 lg:py-28 bg-[#f7f7f7]">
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
                <button
                  onClick={() => { setActiveCategory(c); document.getElementById("category-explorer")?.scrollIntoView({ behavior: "smooth", block: "start" }); }}
                  className="group w-full text-left rounded-3xl overflow-hidden border border-gray-100 bg-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-400 cursor-pointer"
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
                      View Products <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
                    </div>
                  </div>
                </button>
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

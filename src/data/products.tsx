import type { ReactNode } from "react";

/** Convert any string to a URL-safe slug */
export function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Return every category × product combination (for generateStaticParams) */
export function getAllProductParams() {
  return PRODUCT_CATEGORIES.flatMap((cat) =>
    cat.items.map((item) => ({
      category: cat.id,
      product: slugify(item),
    }))
  );
}

export type ProductCategory = {
  id: string;
  title: string;
  badge: string;
  tagline: string;
  description: string;
  count: string;
  navCount: string;
  image: string;
  color: string;
  lightBg: string;
  items: string[];
  certifications: string[];
  icon: ReactNode;
  features: { label: string; value: string }[];
};

export const PRODUCT_CATEGORIES: ProductCategory[] = [
 
  {
    id: "spices",
    title: "Spices",
    badge: "Spices Board of India",
    tagline: "20+ premium spices, origin certified.",
    description:
      "India is the world's largest producer and exporter of spices. We supply Spices Board–certified cardamom, black pepper, chilli, turmeric, ginger, cumin and more — in whole, ground and oleoresin forms with full lab certification.",
    count: "20+ items",
    navCount: "20+ items",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=80",
    color: "#dc2626",
    lightBg: "#fff1f2",
    items: ["White Pepper","Cinnamon","Clove","Red Chilli", "Cumin Seeds", "Coriander Seeds", "Turmeric", "Fennel Seeds", "Fenugreek", "Cardamom", "Mustard Seeds", "Ginger", "Black Pepper"],
    certifications: ["Spices Board India", "FSSAI", "APEDA", "Phyto Certificate"],
    features: [
      { label: "Origin", value: "Rajasthan, Kerala, AP" },
      { label: "Min. Order", value: "500 kg per spice" },
      { label: "Packaging", value: "PP bags / vacuum packs" },
      { label: "Lead Time", value: "7–12 business days" },
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M12 2a5 5 0 0 1 5 5c0 6-5 10-5 10S7 13 7 7a5 5 0 0 1 5-5z" /><circle cx="12" cy="7" r="1.5" /><path d="M8 20c1 1 2.5 2 4 2s3-1 4-2" />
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
    navCount: "15+ items",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=900&q=80",
    color: "#ca8a04",
    lightBg: "#fefce8",
    items: ["Basmati Rice", "Non-Basmati Rice", "Toor Dal / Chana Dal", "Onion & Garlic", "Fresh Vegetables", "Mango Pulp", "Groundnuts", "Processed Snacks"],
    certifications: ["APEDA", "FSSAI", "Phyto Certificate", "COO Available"],
    features: [
      { label: "Origin", value: "Punjab, UP, Maharashtra" },
      { label: "Min. Order", value: "1 MT per item" },
      { label: "Packaging", value: "PP bags / consumer packs" },
      { label: "Lead Time", value: "7–14 business days" },
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M12 2a10 10 0 0 1 0 20" /><path d="M12 2a10 10 0 0 0 0 20" /><path d="M2 12h20" /><path d="M12 2c-2.5 2.5-4 6-4 10s1.5 7.5 4 10" /><path d="M12 2c2.5 2.5 4 6 4 10s-1.5 7.5-4 10" />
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
    navCount: "15+ categories",
    image: "/wardrobe-im.jpeg",
    color: "#7c3aed",
    lightBg: "#faf5ff",
    items: ["Men's T-Shirts & Polos", "Women's Tops & Tees", "Kids Wear", "Knitted Innerwear", "Woven Shirts", "Denim & Trousers", "Home Textiles", "Cotton Bed Linen"],
    certifications: ["AEPC", "OEKO-TEX", "GOTS Available", "SEDEX / BSCI"],
    features: [
      { label: "Origin", value: "Tirupur, Ludhiana, Bengaluru" },
      { label: "Min. Order", value: "500 pcs per style" },
      { label: "Packaging", value: "Polybag / cartons" },
      { label: "Lead Time", value: "30–45 business days" },
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M9 3 4 7v4l3-1v11h10V10l3 1V7l-5-4-3 2-3-2z" />
      </svg>
    ),
  },
  {
    id: "leather",
    title: "Leather",
    badge: "CLE Certified",
    tagline: "Finished leather & goods from Indian tanneries.",
    description:
      "Council for Leather Exports (CLE)–certified finished leather, footwear, gloves and accessories crafted in Chennai, Kanpur and Kolkata clusters. Sourced from LWG-audited tanneries with full compliance for EU REACH and US import regulations.",
    count: "8+ categories",
    navCount: "8+ categories",
    image: "/leathe.jpeg",
    color: "#78350f",
    lightBg: "#fef3c7",
    items: ["Finished Leather", "Leather Footwear", "Leather Gloves", "Leather Bags & Wallets", "Leather Belts", "Industrial Safety Gloves", "Leather Garments", "Leather Accessories"],
    certifications: ["CLE India", "LWG Audited", "REACH Compliant", "SEDEX"],
    features: [
      { label: "Origin", value: "Chennai, Kanpur, Kolkata" },
      { label: "Min. Order", value: "200 pcs / 500 sq ft leather" },
      { label: "Packaging", value: "Cartons / pallets" },
      { label: "Lead Time", value: "21–30 business days" },
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M5 8h14l-1 12H6L5 8z" /><path d="M9 8V5a3 3 0 0 1 6 0v3" /><path d="M9 13h6" />
      </svg>
    ),
  },
  {
    id: "shoes",
    title: "Branded Shoes",
    badge: "AEPC Registered",
    tagline: "Footwear from India's top manufacturers.",
    description:
    "We source premium sports, running, casual, and lifestyle shoes from leading global brands, ensuring quality, comfort, and style.",
    count: "7+ brands",
    navCount: "7+ brands",
    image: "/shoes1.jfif",
    color: "#1e3a8a",
    lightBg: "#e0e7ff",
    items: ["Nike", "Adidas", "Asics", "PUMA", "Lacoste", "Newbalance", "Sketchers", "Converse"],
    certifications: ["AEPC", "ISO Certified", "Global Brands"],
    features: [
      { label: "Brands", value: "Nike, Adidas, ASICS, PUMA & more" },
      { label: "Categories", value: "Sports, Running & Casual Shoes" },
      { label: "Quality", value: "Premium Branded Footwear" },
      { label: "Style", value: "Latest Designs & Collections" },
],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M2 17h16.5a1.5 1.5 0 0 0 1.5-1.5v-1a1 1 0 0 0-.6-.9L16 12l-2-5H8L6 12l-4 1.5A1 1 0 0 0 2 14.5V17z" />
        <path d="M8 7h6" />
        <path d="M10 12h4" />
      </svg>
    ),
  },
   {
    id: "tea",
    title: "Tea",
    badge: "Tea Board of India",
    tagline: "Single-origin Indian teas, globally certified.",
    description:
      "We source premium Assam, Darjeeling and Nilgiri teas directly from estate gardens registered with the Tea Board of India. From first-flush specialties to bulk CTC grades, every lot is tested for quality, moisture and purity before export.",
    count: "8+ varieties",
    navCount: "8+ varieties",
    image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=900&q=80",
    color: "#16a34a",
    lightBg: "#f0fdf4",
    items: ["Assam CTC & Orthodox", "Darjeeling First Flush", "Darjeeling Second Flush", "Nilgiri Orthodox", "Green Tea", "White Tea", "Specialty Blends", "Dust & Fannings"],
    certifications: ["Tea Board of India", "FSSAI", "Organic Available"],
    features: [
      { label: "Origin", value: "Assam, Darjeeling, Nilgiri" },
      { label: "Min. Order", value: "500 kg per grade" },
      { label: "Packaging", value: "Jute / PP / Foil bags" },
      { label: "Lead Time", value: "10–14 business days" },
    ],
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
    navCount: "6+ grades",
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=900&q=80",
    color: "#92400e",
    lightBg: "#fffbeb",
    items: ["Arabica Plantation A/B/C", "Robusta Cherry AB", "Monsooned Malabar", "Specialty Micro-lots", "Green Coffee Beans", "Processed / Roasted"],
    certifications: ["Coffee Board India", "Rainforest Alliance", "UTZ Available"],
    features: [
      { label: "Origin", value: "Karnataka, Kerala, Tamil Nadu" },
      { label: "Min. Order", value: "1 MT green beans" },
      { label: "Packaging", value: "60 kg GrainPro / jute bags" },
      { label: "Lead Time", value: "12–18 business days" },
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M18 8h1a4 4 0 0 1 0 8h-1" /><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4Z" /><line x1="6" y1="2" x2="6" y2="4" /><line x1="10" y1="2" x2="10" y2="4" /><line x1="14" y1="2" x2="14" y2="4" />
      </svg>
    ),
  },
  {
    id: "coir",
    title: "Coir & Coir",
    badge: "Coir Board India",
    tagline: "Eco-friendly coir from India's cooperatives.",
    description:
      "Sustainably produced coir fibre, mats, ropes and growing substrates sourced from Coir Board–registered cooperatives in Kerala and Tamil Nadu. Widely used in horticulture, flooring, erosion control and packaging industries worldwide.",
    count: "6+ products",
    navCount: "6+ products",
    image: "/coi.jpeg",
    color: "#0d9488",
    lightBg: "#f0fdfa",
    items: ["Coir Fibre (Brown & White)", "Coir Mats & Matting", "Coir Ropes", "Coir Pith / Cocopeat", "Coir Geotextiles", "Grow Bags"],
    certifications: ["Coir Board India", "APEDA", "Eco-certified"],
    features: [
      { label: "Origin", value: "Kerala, Tamil Nadu" },
      { label: "Min. Order", value: "1 MT / 500 pcs mats" },
      { label: "Packaging", value: "Bales / rolls / cartons" },
      { label: "Lead Time", value: "10–15 business days" },
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M12 2C6 2 2 8 2 12s4 10 10 10 10-4 10-10S18 2 12 2z" /><path d="M8 12c0-2.2 1.8-4 4-4s4 1.8 4 4-1.8 4-4 4-4-1.8-4-4z" /><path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
      </svg>
    ),
  },
  {
    id: "coconut",
    title: "Coconut",
    badge: "Coconut Development Board",
    tagline: "Whole & value-added coconut products, board certified.",
    description:
      "Coconut Development Board (CDB)–registered whole nuts, copra, oils and value-added coconut products sourced from Kerala, Tamil Nadu, Karnataka and Andhra Pradesh. From fresh mature nuts and desiccated coconut to virgin coconut oil, milk, cream and water — all supplied with FSSAI, APEDA and phytosanitary certification for global markets.",
    count: "10+ products",
    navCount: "10+ products",
    image: "/coconut.jpg",
    color: "#6d4c41",
    lightBg: "#efebe9",
    items: ["Fresh Mature Coconut", "Tender Coconut", "Desiccated Coconut", "Copra", "Coconut Oil", "Virgin Coconut Oil", "Coconut Milk", "Coconut Cream", "Coconut Water", "Coconut Flour"],
    certifications: ["Coconut Development Board", "APEDA", "FSSAI", "Organic Available"],
    features: [
      { label: "Origin", value: "Kerala, Tamil Nadu, Karnataka" },
      { label: "Min. Order", value: "1 MT / 1000 nuts" },
      { label: "Packaging", value: "Nets / cartons / drums / tetra" },
      { label: "Lead Time", value: "10–15 business days" },
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <circle cx="12" cy="12" r="8" />
        <path d="M8 8c-1 1-1.5 2.2-1.5 3.5" />
        <path d="M16 16c1-1 1.5-2.2 1.5-3.5" />
        <circle cx="10" cy="10" r="0.6" fill="currentColor" />
        <circle cx="14" cy="10" r="0.6" fill="currentColor" />
        <path d="M10 14c.8.6 1.4.8 2 .8s1.2-.2 2-.8" />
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
    navCount: "5+ grades",
    image: "/eggs.jpeg",
    color: "#f59e0b",
    lightBg: "#fffbeb",
    items: ["White Table Eggs", "Brown Table Eggs", "Hatching Eggs", "Liquid Egg Products", "Egg Powder"],
    certifications: ["NECC", "FSSAI", "Veterinary Health Cert", "APEDA"],
    features: [
      { label: "Origin", value: "Andhra Pradesh, Tamil Nadu, Karnataka" },
      { label: "Min. Order", value: "100,000 eggs / shipment" },
      { label: "Packaging", value: "30-egg trays / master cartons" },
      { label: "Lead Time", value: "7–10 business days" },
    ],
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
    navCount: "20+ items",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80",
    color: "#65a30d",
    lightBg: "#f7fee7",
    items: ["Onion","Tomato","Broccoli", "Eggplant", "Artichoke", "Asparagus", "Carrot", "Cucumber", "Peppers", "Beans", "Cauliflower", "Baked Beans", "Beetroot", "Brussels Sprouts", "Corn", "Pea", "Mustard Greens", "Arugula", "Avocado", "Chickpea", "Greens", "Kale", "Lentils", "Radish", "Coconut"],
    certifications: ["APEDA", "Phyto Certificate", "GlobalGAP", "FSSAI"],
    features: [
      { label: "Origin", value: "Maharashtra, Karnataka, Gujarat" },
      { label: "Min. Order", value: "500 kg per vegetable" },
      { label: "Packaging", value: "Crates / cartons / nets" },
      { label: "Lead Time", value: "5–10 business days" },
    ],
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
    navCount: "10+ varieties",
    image: "/ric.jpeg",
    color: "#b45309",
    lightBg: "#fffbeb",
    items: ["1121 Basmati", "1509 Basmati", "Pusa Basmati", "Traditional Basmati", "Sona Masoori", "IR-64 Parboiled", "PR-11 / PR-14", "Sharbati Rice", "Brown Rice", "Broken Rice"],
    certifications: ["APEDA", "FSSAI", "Sortex Cleaned", "Phyto Certificate"],
    features: [
      { label: "Origin", value: "Punjab, Haryana, UP, AP" },
      { label: "Min. Order", value: "1 MT per variety" },
      { label: "Packaging", value: "Jute / PP bags / consumer packs" },
      { label: "Lead Time", value: "7–12 business days" },
    ],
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
    navCount: "10+ varieties",
    image: "/dal.jpeg",
    color: "#a16207",
    lightBg: "#fefce8",
    items: ["Toor Dal (Arhar)", "Chana Dal", "Moong Dal (Whole & Split)", "Urad Dal", "Masoor Dal", "Kabuli Chana", "Black Chana", "Rajma", "Lobia / Cowpea", "Green Peas"],
    certifications: ["APEDA", "FSSAI", "Sortex Cleaned", "Non-GMO"],
    features: [
      { label: "Origin", value: "MP, Maharashtra, Rajasthan" },
      { label: "Min. Order", value: "1 MT per dal" },
      { label: "Packaging", value: "PP bags / consumer packs" },
      { label: "Lead Time", value: "7–12 business days" },
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <circle cx="7" cy="9" r="2" /><circle cx="14" cy="7" r="2" /><circle cx="17" cy="13" r="2" /><circle cx="10" cy="15" r="2" /><circle cx="15" cy="18" r="1.5" /><circle cx="6" cy="16" r="1.5" />
      </svg>
    ),
  },

  {
    id: "marine",
    title: "Marine",
    badge: "MPEDA Certified",
    tagline: "Fresh, frozen & processed seafood for global markets.",
    description:
      "MPEDA-approved frozen shrimp, fish and other seafood products sourced from India's coastal processing units. Full cold-chain management from harvest to reefer container — meeting EU, USA and GCC import standards.",
    count: "12+ items",
    navCount: "12+ items",
    image: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=900&q=80",
    color: "#0284c7",
    lightBg: "#f0f9ff",
    items: ["Frozen Vannamei Shrimp", "Black Tiger Shrimp", "Frozen Fish Fillets", "Squid & Cuttlefish", "Ribbon Fish", "Mackerel", "Prawns (IQF/Block)", "Value-added Seafood"],
    certifications: ["MPEDA", "EU Approved", "HACCP", "BRC Available"],
    features: [
      { label: "Origin", value: "Andhra Pradesh, Kerala, Gujarat" },
      { label: "Min. Order", value: "1 reefer container (FCL)" },
      { label: "Packaging", value: "IQF / block / master cartons" },
      { label: "Lead Time", value: "14–21 business days" },
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M6.5 12c0-3.5 3-6 7-6 4 0 6.5 2 8.5 6-2 4-4.5 6-8.5 6-4 0-7-2.5-7-6z" />
        <path d="M2 12l4.5-2.5v5z" fill="currentColor" stroke="none" />
        <circle cx="16.5" cy="10.5" r="0.9" fill="currentColor" stroke="none" />
        <path d="M9 12h1.5" />
      </svg>
    ),
  },
  {
    id: "rubber",
    title: "Rubber & Rubber",
    badge: "Rubber Board India",
    tagline: "Natural rubber from Indian plantations.",
    description:
      "India is the fourth-largest natural rubber producer globally. We supply RSS grades, crumb rubber (ISNR), latex concentrate and processed rubber products sourced from Rubber Board–registered plantations in Kerala and the North-East.",
    count: "5+ grades",
    navCount: "5+ grades",
    image: "https://images.unsplash.com/photo-1532153975070-2e9ab71f1b14?auto=format&fit=crop&w=900&q=80",
    color: "#52525b",
    lightBg: "#f9fafb",
    items: ["RSS 1 / RSS 3 / RSS 4", "ISNR 10 / ISNR 20", "Latex Concentrate (60%)", "Centrifuged Latex", "Crepe Rubber", "Rubber Sheets"],
    certifications: ["Rubber Board India", "BIS Standards", "ISO Grades"],
    features: [
      { label: "Origin", value: "Kerala, North-East India" },
      { label: "Min. Order", value: "5 MT per grade" },
      { label: "Packaging", value: "Bales / drums" },
      { label: "Lead Time", value: "10–15 business days" },
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8" />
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
    navCount: "4+ varieties",
    image: "https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&w=900&q=80",
    color: "#9a3412",
    lightBg: "#fff7ed",
    items: ["FCV Tobacco", "BIDI Tobacco", "Burley Tobacco", "Oriental Varieties"],
    certifications: ["Tobacco Board India", "APEDA", "Phyto Certificate"],
    features: [
      { label: "Origin", value: "Andhra Pradesh, Karnataka" },
      { label: "Min. Order", value: "1 MT per variety" },
      { label: "Packaging", value: "Hogsheads / cases / cartons" },
      { label: "Lead Time", value: "15–20 business days" },
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M3 18h14" /><path d="M3 14h14" /><path d="M17 18v-4" /><path d="M19 18a2 2 0 0 0 0-4" /><path d="M14 10c0-3 2-5 5-5" /><path d="M19 5c1 0 2 .5 2 2s-1 3-2 3" />
      </svg>
    ),
  },
];

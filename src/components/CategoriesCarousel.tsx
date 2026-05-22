"use client";

import { useEffect, useState } from "react";

type Category = {
  title: string;
  items: string;
  img: string;
  ring: string;
  bg: string;
  subItems: string[];
};

const CATEGORIES: Category[] = [
  {
    title: "Tea", items: "8+ varieties",
    img: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=400&q=75",
    ring: "#16a34a", bg: "#dcfce7",
    subItems: ["Assam CTC", "Darjeeling First Flush", "Nilgiri Orthodox", "Earl Grey", "Green Tea", "Masala Chai", "Spiced Black Tea", "Iced Tea Mix"],
  },
  {
    title: "Coffee", items: "6+ grades",
    img: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=400&q=75",
    ring: "#92400e", bg: "#fef3c7",
    subItems: ["Arabica Plantation A", "Robusta Cherry AB", "Monsooned Malabar", "Estate Green Beans", "Roasted & Ground", "Instant Coffee"],
  },
  {
    title: "Spices", items: "20+ items",
    img: "https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&w=400&q=75",
    ring: "#dc2626", bg: "#fee2e2",
    subItems: ["Cardamom", "Black Pepper", "Red Chilli", "Turmeric", "Ginger", "Cinnamon", "Cloves", "Cumin", "Coriander", "Fennel"],
  },
  {
    title: "Agri", items: "15+ items",
    img: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=400&q=75",
    ring: "#ca8a04", bg: "#fef9c3",
    subItems: ["Basmati Rice", "Non-Basmati Rice", "Pulses & Lentils", "Onions", "Potatoes", "Fresh Mango", "Pomegranate", "Grapes"],
  },
  {
    title: "Garments", items: "10+ styles",
    img: "/wardrobe-im.jpeg",
    ring: "#dc2626", bg: "#fee2e2",
    subItems: ["Men's T-shirts", "Women's Apparel", "Cotton Knitwear", "Denim", "Activewear", "Ethnic Wear", "Kids' Wear"],
  },
  {
    title: "Leather", items: "7+ products",
    img: "/leathe.jpeg",
    ring: "#854d0e", bg: "#fff7ed",
    subItems: ["Finished Leather", "Footwear", "Handbags", "Wallets", "Belts", "Jackets", "Gloves"],
  },
  {
    title: "Marine", items: "12+ items",
    img: "/shrimp.jpg",
    ring: "#0284c7", bg: "#e0f2fe",
    subItems: ["Frozen Shrimp", "Frozen Fish", "Squid", "Cuttlefish", "Dried Fish", "Crab Meat", "Lobster"],
  },
  {
    title: "Rubber", items: "5+ grades",
    img: "https://images.unsplash.com/photo-1532153975070-2e9ab71f1b14?auto=format&fit=crop&w=400&q=75",
    ring: "#52525b", bg: "#f4f4f5",
    subItems: ["Ribbed Smoked Sheets", "Crepe Rubber", "Crumb Rubber", "Centrifuged Latex", "Rubber Compounds"],
  },
  {
    title: "Tobacco", items: "4+ varieties",
    img: "https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&w=400&q=75",
    ring: "#9a3412", bg: "#ffedd5",
    subItems: ["Flue-Cured Virginia", "Burley", "Air-Cured", "Cut Filler", "Tobacco Stems"],
  },
  {
    title: "Coir", items: "6+ products",
    img: "/coi.jpeg",
    ring: "#0d9488", bg: "#ccfbf1",
    subItems: ["Coir Fibre", "Coir Mats", "Coir Geotextiles", "Coir Pith", "Coir Ropes", "Coir Substrates"],
  },
];

export function CategoriesCarousel() {
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(7);

  useEffect(() => {
    const setView = () => {
      const w = window.innerWidth;
      if (w >= 1280) setPerView(7);
      else if (w >= 1024) setPerView(5);
      else if (w >= 640) setPerView(4);
      else if (w >= 480) setPerView(3);
      else setPerView(2);
    };
    setView();
    window.addEventListener("resize", setView);
    return () => window.removeEventListener("resize", setView);
  }, []);

  const maxIndex = Math.max(0, CATEGORIES.length - perView);
  const safeIndex = Math.min(index, maxIndex);
  const slideWidth = 100 / perView;

  const prev = () => setIndex(Math.max(0, safeIndex - 1));
  const next = () => setIndex(Math.min(maxIndex, safeIndex + 1));

  return (
    <div className="relative">
      {/* header row */}
      <div className="flex items-end justify-between gap-6">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand">
            <span className="h-px w-8 bg-brand" />
            Our Products
          </span>
          <h2 className="mt-3 text-3xl lg:text-5xl font-black tracking-tight text-ink leading-[1.1]">
            Browse by <span className="text-brand">categories</span>
          </h2>
        </div>

        <div className="hidden sm:flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous"
            onClick={prev}
            disabled={safeIndex === 0}
            className="h-11 w-11 rounded-xl border border-line bg-white text-ink hover:bg-brand hover:text-white hover:border-brand disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-ink disabled:hover:border-line transition-colors inline-flex items-center justify-center"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={next}
            disabled={safeIndex === maxIndex}
            className="h-11 w-11 rounded-xl border border-line bg-white text-ink hover:bg-brand hover:text-white hover:border-brand disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-ink disabled:hover:border-line transition-colors inline-flex items-center justify-center"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>

      {/* track */}
      <div className="mt-10 overflow-x-clip overflow-y-visible">
        <div
          className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(-${safeIndex * slideWidth}%)` }}
        >
          {CATEGORIES.map((c, idx) => {
            const visiblePos = idx - safeIndex;
            // Anchor popover to the right edge of the circle for the last visible item to avoid right-edge clip.
            const isLastVisible = visiblePos === perView - 1;
            // First visible item: anchor to left edge so it doesn't clip on the left.
            const isFirstVisible = visiblePos === 0;
            const popoverAnchor = isLastVisible
              ? "right-0 origin-top-right"
              : isFirstVisible
              ? "left-0 origin-top-left"
              : "left-1/2 -translate-x-1/2 origin-top";
            return (
              <a
                key={c.title}
                href="#contact"
                className="relative shrink-0 px-2 sm:px-3 group block text-center"
                style={{ width: `${slideWidth}%` }}
              >
                {/* circular ring */}
                <div className="relative mx-auto aspect-square max-w-[140px]">
                  {/* outer painted ring */}
                  <div
                    className="absolute inset-0 rounded-full transition-transform duration-500 group-hover:rotate-[24deg] group-hover:scale-105"
                    style={{
                      background: `conic-gradient(from 220deg, ${c.ring} 0%, ${c.ring} 70%, transparent 70%, transparent 100%)`,
                    }}
                  />
                  {/* inner photo disk */}
                  <div
                    className="absolute inset-[8%] rounded-full overflow-hidden shadow-inner"
                    style={{ background: c.bg }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={c.img}
                      alt={c.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                </div>

                <h3
                  className="mt-5 text-sm lg:text-base font-bold leading-tight transition-colors"
                  style={{ color: c.ring }}
                >
                  {c.title}
                </h3>
                <p className="mt-1 text-xs text-muted">{c.items}</p>

                {/* HOVER POPOVER — items inside this category */}
                <div
                  className={`pointer-events-none absolute top-full ${popoverAnchor} z-50 mt-3 w-60 rounded-2xl bg-white text-left shadow-2xl ring-1 ring-black/5 opacity-0 invisible translate-y-2 scale-95 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:scale-100 transition-all duration-200 ease-out`}
                >
                  <div
                    className="rounded-t-2xl px-4 py-3 text-white"
                    style={{ background: c.ring }}
                  >
                    <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/80">
                      Category
                    </div>
                    <div className="text-base font-black leading-tight">
                      {c.title}
                    </div>
                  </div>
                  <ul className="px-4 py-3 max-h-64 overflow-y-auto">
                    {c.subItems.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 py-1.5 text-[13px] text-ink-2"
                      >
                        <span
                          className="inline-block h-1.5 w-1.5 rounded-full shrink-0"
                          style={{ background: c.ring }}
                        />
                        <span className="truncate">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="px-4 py-2 border-t border-line text-[11px] text-muted">
                    {c.items} available
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>

      {/* mobile arrows */}
      <div className="mt-8 flex sm:hidden items-center justify-center gap-3">
        <button
          type="button"
          aria-label="Previous"
          onClick={prev}
          disabled={safeIndex === 0}
          className="h-11 w-11 rounded-full border border-line bg-white text-ink hover:bg-brand hover:text-white hover:border-brand disabled:opacity-30 transition-colors inline-flex items-center justify-center"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><path d="M15 18l-6-6 6-6" /></svg>
        </button>
        <button
          type="button"
          aria-label="Next"
          onClick={next}
          disabled={safeIndex === maxIndex}
          className="h-11 w-11 rounded-full brand-gradient text-white shadow-md shadow-brand/30 hover:-translate-y-0.5 disabled:opacity-30 disabled:hover:translate-y-0 transition-transform inline-flex items-center justify-center"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><path d="M9 6l6 6-6 6" /></svg>
        </button>
      </div>
    </div>
  );
}

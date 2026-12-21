"use client";

import { useEffect, useRef, useState } from "react";
import { PRODUCT_CATEGORIES, slugify } from "@/data/products";

type Category = {
  title: string;
  slug: string;
  items: string;
  img: string;
  ring: string;
  bg: string;
};

const CATEGORIES: Category[] = [
  
  {
    title: "Spices", slug: "spices", items: "20+ items",
    img: "https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&w=400&q=75",
    ring: "#dc2626", bg: "#fee2e2",
  },
  {
    title: "Agri", slug: "agri", items: "15+ items",
    img: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=400&q=75",
    ring: "#ca8a04", bg: "#fef9c3",
  },
  {
    title: "Garments", slug: "garments", items: "10+ styles",
    img: "/wardrobe-im.jpeg",
    ring: "#dc2626", bg: "#fee2e2",
  },
  {
    title: "Leather", slug: "leather", items: "7+ products",
    img: "/leathe.jpeg",
    ring: "#854d0e", bg: "#fff7ed",
  },
  {
    title: "Branded Shoes", slug: "shoes", items: "5+ brands",
    img: "/shoes1.jfif",
    ring: "#1e3a8a", bg: "#e0e7ff",
  },
  {
    title: "Tea", slug: "tea", items: "8+ varieties",
    img: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=400&q=75",
    ring: "#16a34a", bg: "#dcfce7",
  },
  {
    title: "Coffee", slug: "coffee", items: "6+ grades",
    img: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=400&q=75",
    ring: "#92400e", bg: "#fef3c7",
  },
  {
    title: "Coir", slug: "coir", items: "6+ products",
    img: "/coi.jpeg",
    ring: "#0d9488", bg: "#ccfbf1",
  },
  {
    title: "Coconut", slug: "coconut", items: "10+ products",
    img: "/coconut.jpg",
    ring: "#6d4c41", bg: "#efebe9",
  },
  {
    title: "Marine", slug: "marine", items: "12+ items",
    img: "/shrimp.jpg",
    ring: "#0284c7", bg: "#e0f2fe",
  },
  {
    title: "Rubber", slug: "rubber", items: "5+ grades",
    img: "https://images.unsplash.com/photo-1532153975070-2e9ab71f1b14?auto=format&fit=crop&w=400&q=75",
    ring: "#52525b", bg: "#f4f4f5",
  },
  {
    title: "Tobacco", slug: "tobacco", items: "4+ varieties",
    img: "https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&w=400&q=75",
    ring: "#9a3412", bg: "#ffedd5",
  },
];

// Derive sub-items from the authoritative product data so every link resolves.
const SUB_ITEMS: Record<string, string[]> = Object.fromEntries(
  PRODUCT_CATEGORIES.map((p) => [p.id, p.items])
);

export function CategoriesCarousel() {
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(7);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isCoarsePointer, setIsCoarsePointer] = useState(false);

  const dragStartX = useRef(0);
  const dragDelta = useRef(0);
  const wasDragged = useRef(false);
  const wheelCooldown = useRef(false);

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

    const mq = window.matchMedia("(hover: none), (pointer: coarse)");
    const onChange = () => setIsCoarsePointer(mq.matches);
    onChange();
    mq.addEventListener?.("change", onChange);

    // Reset to first category whenever the page is shown — including
    // bfcache restores after navigating back from a product page, where
    // the previously-active circle would otherwise stay "stuck" visually.
    const onPageShow = () => setActiveIdx(0);
    window.addEventListener("pageshow", onPageShow);

    return () => {
      window.removeEventListener("resize", setView);
      mq.removeEventListener?.("change", onChange);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, []);

  const handleEnter = (idx: number) => {
    if (!isCoarsePointer) setActiveIdx(idx);
  };

  const maxIndex = Math.max(0, CATEGORIES.length - perView);
  const safeIndex = Math.min(index, maxIndex);
  const slideWidth = 100 / perView;

  const prev = () => {
    const n = Math.max(0, safeIndex - 1);
    setIndex(n);
    setActiveIdx(n);
  };
  const next = () => {
    const n = Math.min(maxIndex, safeIndex + 1);
    setIndex(n);
    setActiveIdx(n);
  };

  const commitDrag = () => {
    if (Math.abs(dragDelta.current) > 40) {
      if (dragDelta.current < 0) next();
      else prev();
    }
    setTimeout(() => { wasDragged.current = false; }, 0);
  };

  // Touch (mobile)
  const handleTouchStart = (e: React.TouchEvent) => {
    dragStartX.current = e.touches[0].clientX;
    dragDelta.current = 0;
    wasDragged.current = false;
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    dragDelta.current = e.touches[0].clientX - dragStartX.current;
    if (Math.abs(dragDelta.current) > 8) wasDragged.current = true;
  };
  const handleTouchEnd = commitDrag;

  // Mouse (desktop)
  const handleMouseDown = (e: React.MouseEvent) => {
    dragStartX.current = e.clientX;
    dragDelta.current = 0;
    wasDragged.current = false;
  };
  const handleMouseMove = (e: React.MouseEvent) => {
    if (e.buttons === 0) return;
    dragDelta.current = e.clientX - dragStartX.current;
    if (Math.abs(dragDelta.current) > 8) wasDragged.current = true;
  };
  const handleMouseUp = commitDrag;

  // Wheel / trackpad scroll
  const handleWheel = (e: React.WheelEvent) => {
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(delta) < 10) return;
    if (wheelCooldown.current) return;
    wheelCooldown.current = true;
    if (delta > 0) next(); else prev();
    setTimeout(() => { wheelCooldown.current = false; }, 400);
  };

  const active = CATEGORIES[activeIdx];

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

        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Previous"
            onClick={prev}
            disabled={safeIndex === 0}
            className="h-10 w-10 rounded-full border-2 border-line bg-white text-ink hover:border-brand hover:text-brand disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 inline-flex items-center justify-center shadow-sm hover:shadow-md"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={next}
            disabled={safeIndex === maxIndex}
            className="h-10 w-10 rounded-full bg-brand text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 inline-flex items-center justify-center shadow-md shadow-brand/40 hover:shadow-lg hover:shadow-brand/50 hover:scale-105 active:scale-95"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>

      {/* track */}
      <div className="mt-10 overflow-x-clip overflow-y-visible">
        <div
          className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-grab active:cursor-grabbing select-none"
          style={{ transform: `translateX(-${safeIndex * slideWidth}%)`, touchAction: "pan-y" }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onWheel={handleWheel}
        >
          {CATEGORIES.map((c, idx) => {
            const isActive = activeIdx === idx;

            return (
              <div
                key={c.title}
                className="relative shrink-0 px-2 sm:px-3 block text-center"
                style={{ width: `${slideWidth}%` }}
                onMouseEnter={() => handleEnter(idx)}
                onFocus={() => handleEnter(idx)}
              >
                <a
                  href={`/products/${c.slug}`}
                  aria-current={isActive ? "true" : undefined}
                  aria-label={`View ${c.title} products`}
                  className="block w-full focus:outline-none"
                  onClick={(e) => { if (wasDragged.current) e.preventDefault(); }}
                >
                  {/* circular ring */}
                  <div
                    className="relative mx-auto aspect-square max-w-[140px] cursor-pointer"
                    style={{
                      filter: isActive ? "drop-shadow(0 8px 24px color-mix(in srgb, var(--ring) 40%, transparent))" : undefined,
                      // @ts-expect-error css custom prop
                      "--ring": c.ring,
                    }}
                  >
                    {/* outer painted ring */}
                    <div
                      className="absolute inset-0 rounded-full"
                      style={{
                        background: `conic-gradient(from 220deg, ${c.ring} 0%, ${c.ring} 70%, transparent 70%, transparent 100%)`,
                        transform: isActive ? "rotate(24deg) scale(1.08)" : "rotate(0deg) scale(1)",
                        transition: "transform 0.5s cubic-bezier(0.22,1,0.36,1)",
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
                        className="absolute inset-0 h-full w-full object-cover"
                        style={{
                          transform: isActive ? "scale(1.12)" : "scale(1)",
                          transition: "transform 0.5s cubic-bezier(0.22,1,0.36,1)",
                        }}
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

                  {/* active indicator dot */}
                  <span
                    aria-hidden
                    className="mx-auto mt-2 block h-1 rounded-full transition-all duration-300"
                    style={{
                      width: isActive ? 28 : 0,
                      background: c.ring,
                      opacity: isActive ? 1 : 0,
                    }}
                  />
                </a>
              </div>
            );
          })}
        </div>
      </div>

      {/* inline detail strip — lives in real layout space, no overlap */}
      <div
        key={active.title}
        className="mt-10 rounded-3xl overflow-hidden border bg-white animate-[fadeUp_0.35s_cubic-bezier(0.22,1,0.36,1)]"
        style={{
          borderColor: `${active.ring}22`,
          boxShadow: `0 20px 60px -20px ${active.ring}40, 0 8px 24px -8px rgba(0,0,0,0.06)`,
        }}
      >
        <div className="grid gap-0 md:grid-cols-[280px_1fr]">
          {/* left: gradient header with image */}
          <div
            className="relative px-6 py-7 md:py-8 overflow-hidden text-white"
            style={{
              background: `linear-gradient(135deg, ${active.ring} 0%, ${active.ring}cc 100%)`,
            }}
          >
            <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-white/15" />
            <div className="absolute -right-2 bottom-4 h-14 w-14 rounded-full bg-white/10" />

            <div className="relative flex items-center gap-4">
              <div
                className="h-16 w-16 shrink-0 rounded-full overflow-hidden ring-4 ring-white/30"
                style={{ background: active.bg }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={active.img}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/70">
                  Category
                </div>
                <div className="text-2xl font-black leading-tight">{active.title}</div>
                <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-0.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
                  <span className="text-[10px] font-semibold text-white/90">{active.items} available</span>
                </div>
              </div>
            </div>

            <a
              href={`/products/${active.slug}`}
              className="relative mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white py-2.5 px-4 text-xs font-bold shadow-sm transition-all duration-200 hover:shadow-md hover:-translate-y-px"
              style={{ color: active.ring }}
            >
              View all {active.title}
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          {/* right: items grid */}
          <div className="p-6 md:p-7">
            <div className="mb-4 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-muted">
              <span className="h-px w-6" style={{ background: active.ring }} />
              Available items
            </div>
            <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
              {(SUB_ITEMS[active.slug] ?? []).map((item) => (
                <li key={item}>
                  <a
                    href={`/products/${active.slug}/${slugify(item)}`}
                    className="group/item flex items-center gap-2.5 rounded-lg py-1.5 px-2 -mx-2 text-[13px] font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    <span
                      className="inline-flex h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ background: active.ring }}
                    />
                    <span className="truncate">{item}</span>
                    <svg
                      className="ml-auto h-3 w-3 shrink-0 opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all duration-150"
                      style={{ color: active.ring }}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M9 6l6 6-6 6" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

    </div>
  );
}

"use client";

import { useEffect, useState } from "react";

type Testimonial = { quote: string; name: string; org: string };

export function TestimonialsCarousel({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(3);

  useEffect(() => {
    const setView = () => {
      const w = window.innerWidth;
      if (w >= 1024) setPerView(3);
      else if (w >= 640) setPerView(2);
      else setPerView(1);
    };
    setView();
    window.addEventListener("resize", setView);
    return () => window.removeEventListener("resize", setView);
  }, []);

  const maxIndex = Math.max(0, items.length - perView);
  const safeIndex = Math.min(index, maxIndex);

  const prev = () => setIndex((i) => Math.max(0, i - 1));
  const next = () => setIndex((i) => Math.min(maxIndex, i + 1));

  const initials = (n: string) =>
    n.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();

  const slideWidth = 100 / perView;

  return (
    <div className="relative">
      {/* track */}
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(-${safeIndex * slideWidth}%)` }}
        >
          {items.map((t) => (
            <div
              key={t.name}
              className="shrink-0 px-3"
              style={{ width: `${slideWidth}%` }}
            >
              <figure className="relative h-full rounded-2xl bg-white border border-line p-7 lg:p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-brand/40 transition-all">
                <span className="absolute inset-x-0 top-0 h-1 brand-gradient rounded-t-2xl" />
                <div className="text-brand" aria-hidden>
                  <svg viewBox="0 0 32 24" className="h-7 w-auto" fill="currentColor">
                    <path d="M0 24V14C0 6.5 4 1 12 0v4C7 5 4 8 4 12h6v12H0zm16 0V14c0-7.5 4-13 12-14v4c-5 1-8 4-8 8h6v12H16z" opacity="0.85" />
                  </svg>
                </div>
                <blockquote className="mt-4 text-base lg:text-[15px] text-ink-2 leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 pt-5 border-t border-line flex items-center gap-3">
                  <span className="h-11 w-11 rounded-full brand-gradient text-white inline-flex items-center justify-center text-sm font-black shadow-md shadow-brand/25">
                    {initials(t.name)}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-ink truncate">{t.name}</div>
                    <div className="text-xs text-muted truncate">{t.org}</div>
                  </div>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>

      {/* controls */}
      <div className="mt-8 flex items-center justify-between">
        {/* dots */}
        <div className="flex items-center gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => {
            const active = i === safeIndex;
            return (
              <button
                key={i}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${
                  active ? "w-8 bg-brand" : "w-2 bg-line hover:bg-muted"
                }`}
              />
            );
          })}
        </div>

        {/* arrows */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous"
            onClick={prev}
            disabled={safeIndex === 0}
            className="h-11 w-11 rounded-full border border-line bg-white text-ink hover:bg-brand hover:text-white hover:border-brand disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-ink disabled:hover:border-line transition-colors inline-flex items-center justify-center"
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
            className="h-11 w-11 rounded-full brand-gradient text-white shadow-md shadow-brand/30 hover:-translate-y-0.5 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:translate-y-0 transition-transform inline-flex items-center justify-center"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

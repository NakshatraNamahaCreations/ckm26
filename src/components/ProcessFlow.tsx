"use client";

import { useEffect, useRef, useState } from "react";

type Step = { step: string; title: string; body: string };

export function ProcessFlow({ steps }: { steps: Step[] }) {
  const [progress, setProgress] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // start filling when the top of the flow row enters the viewport,
      // complete when it reaches ~30% from the top
      const start = vh * 0.85;
      const end = vh * 0.3;
      const distance = start - end;
      const traveled = start - rect.top;
      const p = Math.max(0, Math.min(1, traveled / distance));
      setProgress(p);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const completedSteps = progress * steps.length;

  return (
    <>
      {/* DESKTOP */}
      <div ref={sectionRef} className="relative mt-20 hidden lg:block">
        <div className="grid grid-cols-6 gap-0">
          {steps.map((p, i) => {
            const isDone = completedSteps >= i + 0.6;
            const stepProgress = Math.max(0, Math.min(1, completedSteps - i));
            return (
              <div key={p.step} className="relative flex flex-col items-center text-center px-2">
                {/* connector to next step */}
                {i < steps.length - 1 && (
                  <div className="absolute left-[60%] top-6 -translate-y-1/2 w-[80%] h-3">
                    {/* base track */}
                    <div className="absolute inset-y-[40%] inset-x-0 bg-line rounded-full" />
                    {/* filled portion */}
                    <div
                      className="step-arrow-line absolute inset-y-[40%] left-0 bg-brand rounded-full"
                      style={{ width: `${Math.max(0, Math.min(1, completedSteps - i - 0.5)) * 100}%` }}
                    />
                    {/* arrowhead */}
                    <svg
                      viewBox="0 0 12 12"
                      className={`absolute right-0 top-1/2 -translate-y-1/2 h-3 w-3 transition-colors duration-500 ${
                        completedSteps >= i + 1 ? "text-brand" : "text-line"
                      }`}
                      aria-hidden
                    >
                      <path d="M0,2 L8,6 L0,10 Z" fill="currentColor" />
                    </svg>
                  </div>
                )}

                {/* step badge */}
                <div className="relative z-10">
                  <div
                    className={`step-badge step-arrow relative h-12 w-16 inline-flex items-center justify-center font-black text-sm ${
                      isDone
                        ? "brand-gradient text-white shadow-lg shadow-brand/30"
                        : "bg-white text-muted border-2 border-line"
                    }`}
                    style={{ transform: isDone ? "scale(1)" : "scale(0.96)" }}
                  >
                    {p.step}
                  </div>
                </div>

                <h3
                  className={`mt-5 text-base font-bold leading-tight transition-colors duration-500 ${
                    isDone ? "text-ink" : "text-muted"
                  }`}
                >
                  {p.title}
                </h3>
                <p
                  className={`mt-2 text-xs leading-relaxed max-w-[170px] transition-opacity duration-500 ${
                    stepProgress > 0 ? "opacity-100 text-muted" : "opacity-50 text-muted"
                  }`}
                >
                  {p.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* MOBILE — vertical arrow flow with same scroll fill */}
      <div className="relative mt-12 lg:hidden">
        <div className="space-y-2">
          {steps.map((p, i) => {
            const isDone = completedSteps >= i + 0.6;
            return (
              <div key={p.step}>
                <div className="relative pl-20">
                  <div
                    className={`step-badge step-arrow-down absolute left-0 top-0 h-14 w-14 inline-flex items-center justify-center font-black text-sm ${
                      isDone
                        ? "brand-gradient text-white shadow-lg shadow-brand/30"
                        : "bg-white text-muted border-2 border-line"
                    }`}
                  >
                    {p.step}
                  </div>
                  <h3
                    className={`text-base font-bold leading-tight pt-2 transition-colors duration-500 ${
                      isDone ? "text-ink" : "text-muted"
                    }`}
                  >
                    {p.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted leading-relaxed">{p.body}</p>
                </div>
                {i < steps.length - 1 && (
                  <div className="ml-7 my-2 flex justify-center w-0">
                    <svg viewBox="0 0 12 24" className={`h-6 w-3 transition-colors duration-500 ${completedSteps >= i + 1 ? "text-brand" : "text-line"}`} aria-hidden>
                      <line x1="6" y1="0" x2="6" y2="18" stroke="currentColor" strokeWidth="2" />
                      <path d="M2,16 L6,22 L10,16 Z" fill="currentColor" />
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

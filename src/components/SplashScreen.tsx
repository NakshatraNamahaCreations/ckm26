"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export function SplashScreen() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<"visible" | "exit" | "done">("done");

  useEffect(() => {
    if (pathname !== "/") return;
    setPhase("visible");
    const exitTimer = setTimeout(() => setPhase("exit"), 2200);
    const doneTimer = setTimeout(() => setPhase("done"), 2900);
    return () => { clearTimeout(exitTimer); clearTimeout(doneTimer); };
  }, [pathname]);

  if (phase === "done") return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black"
      style={{
        opacity: phase === "exit" ? 0 : 1,
        transition: phase === "exit" ? "opacity 0.7s cubic-bezier(0.4,0,0.2,1)" : "none",
        pointerEvents: phase === "exit" ? "none" : "all",
      }}
    >
      {/* radial red glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(217,9,40,0.18) 0%, transparent 70%)",
          opacity: phase === "visible" ? 1 : 0,
          transition: "opacity 0.6s ease",
        }}
      />

      {/* subtle grid */}
      <div className="hero-grid absolute inset-0 pointer-events-none opacity-30" />

      {/* center content */}
      <div className="relative flex flex-col items-center gap-6">

        {/* logo mark — scale in with bounce */}
        <div
          style={{
            opacity: phase === "visible" ? 1 : 0,
            transform: phase === "visible" ? "scale(1) translateY(0)" : "scale(0.7) translateY(10px)",
            transition: "opacity 0.6s cubic-bezier(0.34,1.56,0.64,1), transform 0.6s cubic-bezier(0.34,1.56,0.64,1)",
            transitionDelay: "0.1s",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.png"
            alt="CKM Exports and Imports"
            className="h-20 w-auto object-contain brightness-0 invert"
          />
        </div>

        {/* tagline — fade up */}
        <div
          className="flex flex-col items-center gap-1"
          style={{
            opacity: phase === "visible" ? 1 : 0,
            transform: phase === "visible" ? "translateY(0)" : "translateY(12px)",
            transition: "opacity 0.6s ease, transform 0.6s cubic-bezier(0.22,1,0.36,1)",
            transitionDelay: "0.45s",
          }}
        >
          <span className="text-[11px] font-bold uppercase tracking-[0.35em] text-white/35">
            Premium Indian Commodities
          </span>
        </div>

        {/* animated red line loader */}
        <div
          className="relative h-px w-48 bg-white/10 rounded-full overflow-hidden"
          style={{
            opacity: phase === "visible" ? 1 : 0,
            transition: "opacity 0.3s ease",
            transitionDelay: "0.6s",
          }}
        >
          <div
            className="absolute left-0 top-0 h-full bg-[#d90928] rounded-full"
            style={{
              animation: "splashLoader 1.6s cubic-bezier(0.4,0,0.2,1) 0.7s both",
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes splashLoader {
          from { width: 0%; }
          to   { width: 100%; }
        }
      `}</style>
    </div>
  );
}

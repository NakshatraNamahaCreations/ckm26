"use client";

import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";

export function Footer() {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntersecting(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const renderDroppingText = (text: string, baseDelay: number) => {
    return text.split(" ").map((word, wordIdx) => (
      <span key={wordIdx} className="inline-block whitespace-nowrap mr-3 sm:mr-4 md:mr-6">
        {word.split("").map((char, charIdx) => {
          // Calculate sequential delay for each character
          const delay = baseDelay + (wordIdx * 4 + charIdx) * 40;
          return (
            <span
              key={charIdx}
              className="inline-block transition-all duration-600 transform"
              style={{
                transitionDelay: `${delay}ms`,
                transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)", // easeOutBack (micro-bounce settling)
                opacity: isIntersecting ? 1 : 0,
                transform: isIntersecting ? "translateY(0)" : "translateY(-40px)",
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
    <footer className="bg-black text-white relative overflow-hidden pt-24 pb-8">
      {/* BACKGROUND EFFECTS */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#d90928]/10 rounded-full blur-[120px] pointer-events-none translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#d90928]/5 rounded-full blur-[100px] pointer-events-none -translate-x-1/2 translate-y-1/3" />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
        
        {/* HUGE HERO FOOTER CTA */}
        <div ref={sectionRef} className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-center pb-12 lg:pb-20 border-b border-white/10 mb-12 lg:mb-16 overflow-hidden">
          <div className="lg:col-span-7">
            <h2 className="text-[2.8rem] sm:text-[4rem] md:text-[5rem] lg:text-[7rem] xl:text-[8rem] font-black leading-[0.85] tracking-tighter text-white flex flex-col gap-2">
              <span className="block">
                {renderDroppingText("READY TO", 100)}
              </span>
              <span className="block text-[#d90928]">
                {renderDroppingText("EXPORT?", 500)}
              </span>
            </h2>
            <div className={`mt-6 lg:mt-8 flex flex-col sm:flex-row gap-4 sm:items-center transition-all duration-1000 delay-800 ease-[cubic-bezier(0.215,0.61,0.355,1)] ${
              isIntersecting ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}>
              <a href="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#d90928] text-white px-8 py-4 text-base font-bold hover:bg-white hover:text-black transition-all duration-300 shadow-[0_0_40px_-10px_rgba(217,9,40,0.5)] hover:-translate-y-1">
                Start your journey &rarr;
              </a>
              <p className="text-white/50 text-sm max-w-xs font-medium">
                Join the network of global buyers who trust CKM for their Indian sourcing.
              </p>
            </div>
          </div>
          <div className={`lg:col-span-5 flex justify-center lg:justify-end relative transition-all duration-[1200ms] delay-600 ease-[cubic-bezier(0.215,0.61,0.355,1)] ${
            isIntersecting ? "opacity-100 translate-x-0 scale-100" : "opacity-0 translate-x-8 lg:translate-x-16 scale-95"
          }`}>
            <div className="absolute right-1/2 translate-x-1/2 lg:right-12 lg:translate-x-0 top-1/2 -translate-y-1/2 w-[220px] h-[220px] lg:w-[280px] lg:h-[280px] bg-[#d90928]/15 rounded-full blur-[80px] pointer-events-none" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/ChatGPT_Image_May_18__2026__04_42_58_PM-removebg-preview.png"
              alt="CKM Indian Spices and Commodities"
              className="w-[340px] sm:w-[460px] lg:w-full lg:max-w-[640px] object-contain relative z-10 pointer-events-none select-none drop-shadow-2xl"
            />
          </div>
        </div>

        {/* MAIN FOOTER GRID */}
        <div className="grid gap-12 lg:gap-16 lg:grid-cols-12 pb-16">
          
          {/* BRAND COL */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="bg-white inline-block p-4 rounded-2xl mb-8 shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                <Logo variant="dark" />
              </div>
              <p className="text-white/60 leading-relaxed text-base max-w-md font-medium">
                We don't just ship containers — we build long-term trade
                partnerships rooted in transparency, quality and trust.
              </p>
            </div>
            
            <div className="mt-12 flex gap-4">
              <a href="https://www.instagram.com/ckm_exim_india?utm_source=qr&igsh=bmF5bGRzaGp2ODJj" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="group flex h-14 w-14 items-center justify-center rounded-full border border-white/20 hover:border-[#d90928] hover:bg-[#d90928] transition-all duration-300">
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a href="https://www.facebook.com/profile.php?id=61591861391849" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="group flex h-14 w-14 items-center justify-center rounded-full border border-white/20 hover:border-[#d90928] hover:bg-[#d90928] transition-all duration-300">
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12S0 5.446 0 12.073c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
            </div>
          </div>

          {/* LINKS COLS */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-12">
            
            {/* COMPANY */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-[0.25em] text-[#d90928] mb-8 flex items-center gap-3">
                <span className="w-4 h-[2px] bg-[#d90928]"></span>
                Company
              </h4>
              <ul className="space-y-4 text-base font-medium text-white/70">
                <li><a href="/about" className="hover:text-white hover:translate-x-2 inline-block transition-all duration-300">About Us</a></li>
                <li><a href="/products/" className="hover:text-white hover:translate-x-2 inline-block transition-all duration-300">Products</a></li>
                <li><a href="/services" className="hover:text-white hover:translate-x-2 inline-block transition-all duration-300">Services</a></li>
                <li><a href="/#process" className="hover:text-white hover:translate-x-2 inline-block transition-all duration-300">How We Work</a></li>
              </ul>
            </div>

            {/* ASSURANCE */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-[0.25em] text-[#d90928] mb-8 flex items-center gap-3">
                <span className="w-4 h-[2px] bg-[#d90928]"></span>
                Assurance
              </h4>
              <ul className="space-y-4 text-base font-medium text-white/70">
                <li className="flex items-center gap-3"><span className="text-[#d90928] opacity-50 text-xl leading-none">&bull;</span> IEC Registered</li>
                <li className="flex items-center gap-3"><span className="text-[#d90928] opacity-50 text-xl leading-none">&bull;</span> APEDA Member</li>
                <li className="flex items-center gap-3"><span className="text-[#d90928] opacity-50 text-xl leading-none">&bull;</span> Spices Board</li>
                <li className="flex items-center gap-3"><span className="text-[#d90928] opacity-50 text-xl leading-none">&bull;</span> FSSAI Compliant</li>
              </ul>
            </div>

            {/* CONTACT */}
            <div className="col-span-2 md:col-span-1">
              <h4 className="text-sm font-bold uppercase tracking-[0.25em] text-[#d90928] mb-8 flex items-center gap-3">
                <span className="w-4 h-[2px] bg-[#d90928]"></span>
                Direct Line
              </h4>
              <ul className="space-y-6 text-base text-white/70">
                <li className="group">
                  <span className="block text-xs font-bold text-white/40 mb-1 uppercase tracking-widest transition-colors group-hover:text-[#d90928]">Email</span>
                  <a href="mailto:info@ckmexports.com" className="text-white font-bold text-lg hover:text-[#d90928] transition-colors">info@ckmexports.com</a>
                </li>
                <li className="group">
                  <span className="block text-xs font-bold text-white/40 mb-1 uppercase tracking-widest transition-colors group-hover:text-[#d90928]">Call Us</span>
                  <a href="tel:+910000000000" className="text-white font-bold text-lg hover:text-[#d90928] transition-colors">+91 9035416997</a>
                </li>
              </ul>
            </div>
            
          </div>
        </div>

        {/* BOTTOM COPYRIGHT BAR */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-white/50 font-medium">
          <p>&copy; {new Date().getFullYear()} CKM Exports and Imports. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <p className="uppercase tracking-[0.2em]">Crafted for global trade</p>
            <span className="w-1.5 h-1.5 rounded-full bg-[#d90928]" />
            <p className="uppercase tracking-[0.2em]">Made in India</p>
          </div>
        </div>
        
      </div>
    </footer>
  );
}

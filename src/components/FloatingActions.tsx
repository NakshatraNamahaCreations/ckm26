"use client";

import { useEffect, useState } from "react";

// Replace this number with the real CKM WhatsApp number (international format, no +, no spaces)
const WHATSAPP_NUMBER = "919035416997";
const WHATSAPP_MESSAGE =
  "Hi CKM Exports, I'd like to enquire about your products.";

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <div className="fixed bottom-5 right-5 lg:bottom-7 lg:right-7 z-50 flex flex-col items-end gap-3">
      {/* Back to top */}
      <button
        type="button"
        aria-label="Back to top"
        onClick={scrollToTop}
        className={`h-12 w-12 rounded-full brand-gradient text-white shadow-lg shadow-brand/30 inline-flex items-center justify-center hover:-translate-y-0.5 transition-all ${
          showTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
        }`}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
          <path d="M12 19V5" />
          <path d="M5 12l7-7 7 7" />
        </svg>
      </button>

      {/* WhatsApp */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="relative h-14 w-14 rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 inline-flex items-center justify-center hover:-translate-y-0.5 transition-transform"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-60 wa-ping" aria-hidden />
        <svg viewBox="0 0 32 32" fill="currentColor" className="relative h-7 w-7">
          <path d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.032 1.318-1.06 2.264v.114c-.015.99.34 1.94.738 2.81 1.117 2.434 2.913 4.55 5.39 5.69.738.337 2.005.99 2.83.99.474 0 .862-.18 1.275-.448.273-.18.547-.405.745-.665.07-.115.143-.315.143-.46 0-.143-.043-.187-.143-.272-.213-.115-1.474-.7-1.674-.78a.5.5 0 0 0-.218-.044m-2.973 7.59c-1.69 0-3.351-.49-4.78-1.391l-.343-.215-3.55.916.95-3.467-.222-.355a9.36 9.36 0 0 1-1.435-5.014c.002-5.184 4.222-9.402 9.407-9.402a9.34 9.34 0 0 1 6.644 2.754 9.282 9.282 0 0 1 2.752 6.652c-.001 5.186-4.22 9.402-9.422 9.402m8.006-17.422A11.218 11.218 0 0 0 16.142 4C9.91 4 4.83 9.067 4.825 15.296a11.236 11.236 0 0 0 1.504 5.62L4.725 26.78l5.998-1.574a11.265 11.265 0 0 0 5.385 1.37h.004c6.227 0 11.296-5.067 11.305-11.298a11.249 11.249 0 0 0-3.282-7.985"/>
        </svg>
      </a>
    </div>
  );
}

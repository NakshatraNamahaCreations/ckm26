"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";

export default function ContactPage() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    commodity: "Spices",
    quantity: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleSubmit = async (e: { preventDefault(): void }) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const endpoint = process.env.NEXT_PUBLIC_MAIL_ENDPOINT ?? "/api/send-mail";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, source: "contact" }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? `Request failed (${res.status})`);
      }
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderDroppingText = (text: string, baseDelay: number, highlightColor: string = "") => {
    return text.split(" ").map((word, wordIdx) => (
      <span key={wordIdx} className="inline-block whitespace-nowrap mr-3 sm:mr-4 lg:mr-5">
        {word.split("").map((char, charIdx) => {
          const delay = baseDelay + (wordIdx * 4 + charIdx) * 35;
          return (
            <span
              key={charIdx}
              className="inline-block transition-all duration-600 transform"
              style={{
                transitionDelay: `${delay}ms`,
                transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)", // easeOutBack micro-bounce
                opacity: isLoaded ? 1 : 0,
                transform: isLoaded ? "translateY(0)" : "translateY(-45px)",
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
    <div className="min-h-screen bg-black text-white selection:bg-[#d90928] selection:text-white">
      <Navbar />

      <main className="pt-20 lg:pt-24 pb-0">
        {/* HERO HEADER */}
        <section className="relative overflow-hidden pt-16 lg:pt-32 pb-10 lg:pb-16 flex items-center">
          {/* Stunning cinematic backdrops */}
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#d90928]/10 rounded-full blur-[120px] pointer-events-none translate-x-1/3 -translate-y-1/3" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-[100px] pointer-events-none -translate-x-1/2 translate-y-1/3" />

          <div className="relative max-w-7xl mx-auto px-5 lg:px-8 w-full">
            <div className="max-w-3xl">
              <h1 className="text-[2.2rem] sm:text-5xl lg:text-[5rem] font-black leading-[0.95] tracking-tighter text-white flex flex-col gap-2">
                <span className="block">
                  {renderDroppingText("Let's build global", 100)}
                </span>
                <span className="block">
                  {renderDroppingText("trade partnerships", 450, "#d90928")}
                </span>
                <span className="block">
                  {renderDroppingText("together.", 900)}
                </span>
              </h1>

              <p 
                className="mt-8 text-lg text-white/60 leading-relaxed font-medium transition-all duration-[1200ms] ease-[cubic-bezier(0.215,0.61,0.355,1)]"
                style={{
                  transitionDelay: "1200ms",
                  opacity: isLoaded ? 1 : 0,
                  transform: isLoaded ? "translateY(0)" : "translateY(24px)",
                }}
              >
                Have a query about our sourcing origins, custom shipping configurations, or require a direct quote? Our specialized trade support desk is ready to assist you.
              </p>
            </div>
          </div>
        </section>

        {/* INTERACTIVE FORM & DETAILS SECTION */}
        <section className="pb-16 lg:pb-32 relative z-20">
          <div className="max-w-7xl mx-auto px-5 lg:px-8 w-full">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-start">

              {/* LEFT COLUMN: INTERACTIVE FORM CARD */}
              <div className="lg:col-span-7 bg-white/5 border border-white/10 rounded-[1.5rem] lg:rounded-[2rem] p-6 lg:p-12 backdrop-blur-xl relative overflow-hidden group hover:border-white/20 transition-colors duration-500 shadow-2xl">
                <div className="absolute top-0 right-0 w-40 h-40 bg-[#d90928]/5 rounded-full blur-3xl pointer-events-none group-hover:bg-[#d90928]/10 transition-colors duration-500" />
                
                {submitted ? (
                  <div className="text-center py-16 flex flex-col items-center justify-center">
                    <div className="w-20 h-20 bg-[#d90928]/10 border border-[#d90928]/30 rounded-full flex items-center justify-center text-[#d90928] mb-8 animate-bounce">
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </div>
                    <h3 className="text-3xl font-black text-white mb-4">Request Submitted Successfully!</h3>
                    <p className="text-white/60 max-w-md mx-auto leading-relaxed">
                      Thank you, <span className="text-[#d90928] font-bold">{formData.name}</span>. Our expert trade representatives will review your request and send a tailored quotation to <span className="text-white font-bold">{formData.email}</span> within the next 24 hours.
                    </p>
                    <button 
                      onClick={() => setSubmitted(false)}
                      className="mt-10 px-8 py-3.5 bg-white/10 hover:bg-white/20 border border-white/10 rounded-full font-bold text-sm tracking-wider uppercase transition-all duration-300"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="border-b border-white/10 pb-5 mb-1">
                      <h2 className="text-xl lg:text-2xl font-black text-white">Direct Inquiry Form</h2>
                      <p className="text-xs font-semibold text-white/40 uppercase tracking-widest mt-1">Please fill in your cargo requirements below</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-5 lg:gap-8">
                      {/* Name */}
                      <div className="relative">
                        <label className="block text-xs font-bold text-white/40 uppercase tracking-widest mb-2">Full Name</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. John Doe"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/20 focus:border-[#d90928] focus:bg-white/10 outline-none transition-all duration-300 font-medium"
                        />
                      </div>
                      
                      {/* Email */}
                      <div className="relative">
                        <label className="block text-xs font-bold text-white/40 uppercase tracking-widest mb-2">Business Email</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="e.g. john@example.com"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/20 focus:border-[#d90928] focus:bg-white/10 outline-none transition-all duration-300 font-medium"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-5 lg:gap-8">
                      {/* Phone */}
                      <div className="relative">
                        <label className="block text-xs font-bold text-white/40 uppercase tracking-widest mb-2">Phone Number</label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="e.g. +1 (555) 000-0000"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/20 focus:border-[#d90928] focus:bg-white/10 outline-none transition-all duration-300 font-medium"
                        />
                      </div>
                      
                      {/* Commodity select */}
                      <div className="relative">
                        <label className="block text-xs font-bold text-white/40 uppercase tracking-widest mb-2">Commodity Category</label>
                        <select
                          value={formData.commodity}
                          onChange={(e) => setFormData({ ...formData, commodity: e.target.value })}
                          className="w-full bg-black/90 border border-white/10 rounded-xl px-5 py-4 text-white focus:border-[#d90928] outline-none transition-all duration-300 font-medium appearance-none cursor-pointer"
                        >
                          <option value="Spices">Spices (Chilli, Turmeric, Cumin, Pepper)</option>
                          <option value="Coffee">Coffee Beans (Arabica & Robusta)</option>
                          <option value="Tea">Tea (Assam, Darjeeling, Specialty)</option>
                          <option value="Marine">Marine Products (Fish & Prawns)</option>
                          <option value="Other">Other Agricultural Commodities</option>
                        </select>
                      </div>
                    </div>

                    {/* Quantity */}
                    <div className="relative">
                      <label className="block text-xs font-bold text-white/40 uppercase tracking-widest mb-2">Target Volume / Quantity (Metric Tonnes)</label>
                      <input
                        type="text"
                        value={formData.quantity}
                        onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                        placeholder="e.g. 25 MT (Full Container Load)"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/20 focus:border-[#d90928] focus:bg-white/10 outline-none transition-all duration-300 font-medium"
                      />
                    </div>

                    {/* Message */}
                    <div className="relative">
                      <label className="block text-xs font-bold text-white/40 uppercase tracking-widest mb-2">Inquiry & Specifications</label>
                      <textarea
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Describe your packaging requirements, custom ports, certificates needed, or other logistics instructions..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/20 focus:border-[#d90928] focus:bg-white/10 outline-none transition-all duration-300 font-medium resize-none"
                      />
                    </div>

                    {submitError && (
                      <div
                        role="alert"
                        className="rounded-xl border border-[#d90928]/40 bg-[#d90928]/10 px-5 py-4 text-sm font-medium text-[#ffb1bc]"
                      >
                        {submitError}
                      </div>
                    )}

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full rounded-full bg-[#d90928] text-white py-5 text-sm font-bold shadow-[0_8px_30px_rgba(217,9,40,0.3)] hover:shadow-[0_8px_35px_rgba(217,9,40,0.5)] transition-all duration-300 flex items-center justify-center gap-3 hover:-translate-y-0.5"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                          Processing Quotation...
                        </>
                      ) : (
                        <>
                          Submit Quote Request
                          <span>&rarr;</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>

              {/* RIGHT COLUMN: CONTACT DETAILS SIDEBAR */}
              <div className="lg:col-span-5 space-y-5 lg:space-y-8">
                
                {/* 24/7 Desk */}
                <div className="bg-white/5 border border-white/10 rounded-3xl p-8 relative overflow-hidden group hover:border-[#d90928]/30 transition-colors duration-500 shadow-xl">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#d90928]/5 rounded-full blur-2xl group-hover:bg-[#d90928]/10 transition-colors duration-500" />
                  <div className="relative z-10">
                    <div className="text-[#d90928] mb-6">
                      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-black text-white mb-2">Trade Support Desk</h3>
                    <p className="text-sm text-white/50 leading-relaxed mb-6 font-medium">
                      Call our direct export line for instantaneous booking, custom freight arrangements, or urgent specifications verification.
                    </p>
                    <div className="space-y-4">
                      <div className="flex flex-col">
                        <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Telephone</span>
                        <a href="tel:+910000000000" className="text-lg font-black text-white hover:text-[#d90928] transition-colors mt-0.5">+91 9035416997</a>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Global Support Email</span>
                        <a href="mailto:info@ckmexports.com" className="text-lg font-black text-white hover:text-[#d90928] transition-colors mt-0.5">info@ckmexports.com</a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* HQ Address */}
                <div className="bg-white/5 border border-white/10 rounded-3xl p-8 relative overflow-hidden group hover:border-[#d90928]/30 transition-colors duration-500 shadow-xl">
                  <div className="absolute bottom-0 right-0 w-32 h-32 bg-[#d90928]/5 rounded-full blur-2xl group-hover:bg-[#d90928]/10 transition-colors duration-500" />
                  <div className="relative z-10">
                    <div className="text-blue-500 mb-6">
                      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-black text-white mb-2">Corporate Headquarters</h3>
                    <p className="text-sm text-white/50 leading-relaxed mb-6 font-medium">
                      Conveniently located near major shipping hubs to expedite customs, inspections, and direct port shipments.
                    </p>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Office Address</span>
                      <p className="text-base font-bold text-white mt-1.5 leading-relaxed">
                        CKM Exports and Imports<br />
                        No. 12, Export Zone, Port Road<br />
                        Chennai, Tamil Nadu - 600001, India
                      </p>
                    </div>
                  </div>
                </div>

                {/* Regulatory Compliances Grid */}
                <div className="bg-white/5 border border-white/10 rounded-3xl p-8 shadow-xl">
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#d90928] mb-6 flex items-center gap-3">
                    <span className="w-4 h-[2px] bg-[#d90928]"></span>
                    Certified Importer & Exporter
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { code: "IEC Reg.", desc: "Govt. of India Registered" },
                      { code: "APEDA", desc: "Agricultural Export Member" },
                      { code: "Spices Board", desc: "Registered Exporter" },
                      { code: "FSSAI", desc: "Food Safety Certified" }
                    ].map((auth) => (
                      <div key={auth.code} className="bg-white/5 rounded-xl p-4 border border-white/5">
                        <div className="text-xs font-black text-white">{auth.code}</div>
                        <div className="text-[9px] text-white/40 mt-0.5 leading-tight font-semibold">{auth.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          </div>
        </section>

        {/* GOOGLE MAP SECTION */}
        <section className="relative -mb-px">
          {/* top fade to blend with section above */}
          <div className="absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-black to-transparent z-10 pointer-events-none" />

          {/* floating label */}
          <div className="absolute top-6 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap">
            <div className="flex items-center gap-2 bg-black/80 backdrop-blur-md border border-white/10 rounded-full px-5 py-2.5 shadow-xl">
              <span className="h-2 w-2 rounded-full bg-[#d90928] animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-widest text-white/80">
                Our Location · Chennai, India
              </span>
            </div>
          </div>

          <div className="w-full h-[380px] sm:h-[460px] lg:h-[520px] overflow-hidden">
            <iframe
              title="CKM Exports and Imports — Chennai Office"
              src="https://maps.google.com/maps?q=port+road+chennai+tamil+nadu+india&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* bottom fade into footer */}
          <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-black to-transparent pointer-events-none" />
        </section>
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
}

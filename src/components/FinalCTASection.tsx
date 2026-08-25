"use client";

import React from "react";
import { Calendar, PhoneCall, Sparkles } from "lucide-react";
import { useBooking } from "@/context/BookingContext";

export function FinalCTASection() {
  const { openBooking, openContact } = useBooking();

  return (
    <section id="contact" className="py-16 sm:py-20 md:py-28 bg-gradient-to-br from-navy-950 via-navy-900 to-brand-950 text-white relative overflow-hidden scroll-mt-16">
      {/* Subtle Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] sm:w-[700px] h-[380px] sm:h-[700px] bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-72 sm:w-96 h-72 sm:h-96 bg-sky-400/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6 sm:space-y-8">
        
        <div className="inline-flex items-center gap-2 bg-brand-500/20 text-brand-300 border border-brand-400/30 px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider shadow-subtle">
          <Sparkles className="w-3.5 h-3.5 text-brand-400 shrink-0" />
          <span>New Patient Appointments Available</span>
        </div>

        <h2 className="font-display font-bold text-3xl xs:text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.12] sm:leading-[1.1]">
          Ready to feel better about your dental care?
        </h2>

        <p className="text-slate-300 text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-normal">
          Schedule your visit and take the next step toward a healthier, more confident smile with personalized care.
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-2 sm:pt-4 max-w-md sm:max-w-none mx-auto">
          <button
            onClick={() => openBooking()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-sky-500 text-white font-semibold text-sm sm:text-base px-7 sm:px-8 py-3.5 sm:py-4 rounded-xl shadow-lg shadow-brand-600/30 hover:shadow-xl transition-all duration-200 group"
          >
            <Calendar className="w-5 h-5 text-brand-100 group-hover:text-white shrink-0" />
            <span>Book an Appointment</span>
          </button>

          <button
            onClick={() => openContact()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-sm sm:text-base px-7 sm:px-8 py-3.5 sm:py-4 rounded-xl backdrop-blur-sm transition-all duration-200"
          >
            <PhoneCall className="w-5 h-5 text-slate-300 shrink-0" />
            <span>Contact the Office</span>
          </button>
        </div>

        <div className="pt-6 sm:pt-8 text-xs text-slate-300 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-6 border-t border-slate-800/80">
          <span>📍 4200 Northstar Parkway, Suite 100, Austin, TX 78759</span>
          <span className="hidden sm:inline">•</span>
          <span>📞 (512) 555-0198</span>
          <span className="hidden sm:inline">•</span>
          <span>✉️ hello@northstardentalconcept.com</span>
        </div>

      </div>
    </section>
  );
}

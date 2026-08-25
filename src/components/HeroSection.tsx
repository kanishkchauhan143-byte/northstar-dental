"use client";

import React from "react";
import Image from "next/image";
import { Calendar, ArrowRight, ShieldCheck, Cpu, HeartHandshake, Sparkles } from "lucide-react";
import { useBooking } from "@/context/BookingContext";

export function HeroSection() {
  const { openBooking } = useBooking();

  const scrollToServices = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.querySelector("#services");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative pt-6 pb-16 sm:pt-12 sm:pb-24 lg:pt-20 lg:pb-32 bg-gradient-to-b from-sky-50/70 via-surface-warm to-white overflow-hidden scroll-mt-16">
      
      {/* Background Decorative Ambient Soft Glows */}
      <div className="absolute top-10 left-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-brand-200/30 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-64 sm:w-80 h-64 sm:h-80 bg-sky-200/40 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-12 items-center">
          
          {/* Left Content Column */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
            
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm border border-sky-200/80 text-brand-700 px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider shadow-subtle max-w-full">
              <Sparkles className="w-3.5 h-3.5 text-brand-600 shrink-0" />
              <span className="truncate">Modern Dentistry • Personalized Care</span>
            </div>

            {/* Headline */}
            <h1 className="font-display font-bold text-3xl xs:text-4xl sm:text-5xl lg:text-6xl text-navy-900 leading-[1.12] sm:leading-[1.1] tracking-tight">
              A healthier smile starts with the{" "}
              <span className="relative inline-block text-brand-600">
                right care.
                <svg
                  className="absolute -bottom-1.5 sm:-bottom-2 left-0 w-full h-2.5 sm:h-3 text-sky-300/80 -z-10"
                  viewBox="0 0 100 20"
                  preserveAspectRatio="none"
                >
                  <path d="M0 15 Q 50 0, 100 15" stroke="currentColor" strokeWidth="8" fill="none" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-slate-600 text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed font-normal">
              Modern, personalized dental care designed around you and your family&apos;s needs. Experience dental visits focused on your comfort, clarity, and long-term oral health.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-1 sm:pt-2">
              <button
                onClick={() => openBooking()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-navy-900 hover:bg-brand-600 text-white font-semibold text-sm sm:text-base px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 group"
              >
                <Calendar className="w-5 h-5 text-brand-300 group-hover:text-white shrink-0" />
                <span>Book an Appointment</span>
              </button>

              <a
                href="#services"
                onClick={scrollToServices}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-sky-50 text-navy-900 border border-sky-200/80 font-semibold text-sm sm:text-base px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl shadow-subtle hover:border-brand-300 transition-all duration-200 group"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 group-hover:text-brand-600 transition-transform shrink-0" />
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="pt-6 sm:pt-8 border-t border-slate-200/80">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                <div className="flex items-center gap-3 p-3 sm:p-3.5 rounded-xl bg-white/85 border border-sky-100 shadow-subtle">
                  <div className="w-9 h-9 rounded-lg bg-sky-100/80 text-brand-600 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-slate-700">
                    Comprehensive Care
                  </span>
                </div>

                <div className="flex items-center gap-3 p-3 sm:p-3.5 rounded-xl bg-white/85 border border-sky-100 shadow-subtle">
                  <div className="w-9 h-9 rounded-lg bg-sky-100/80 text-brand-600 flex items-center justify-center shrink-0">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-slate-700">
                    Modern Technology
                  </span>
                </div>

                <div className="flex items-center gap-3 p-3 sm:p-3.5 rounded-xl bg-white/85 border border-sky-100 shadow-subtle">
                  <div className="w-9 h-9 rounded-lg bg-sky-100/80 text-brand-600 flex items-center justify-center shrink-0">
                    <HeartHandshake className="w-5 h-5" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-slate-700">
                    Personalized Treatment
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Image Visual Column */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Subtle background glow */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-brand-200 via-sky-100 to-sky-200/50 rounded-3xl blur-2xl opacity-70 -z-10" />

              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-white bg-white group flex flex-col">
                <div className="relative w-full aspect-[16/11] sm:aspect-[16/10] overflow-hidden bg-slate-100">
                  <Image
                    src="/images/hero_office.jpg"
                    alt="Northstar Dental Modern Operatory Suite"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    priority
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                {/* Sleek Practice Status Footer Bar */}
                <div className="bg-navy-950 px-3.5 py-3 sm:px-4 sm:py-3.5 flex items-center justify-between gap-3 text-white border-t border-slate-800">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 ring-4 ring-emerald-400/20 animate-pulse shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white leading-tight truncate">Austin, TX Suburban Practice</p>
                      <p className="text-[10px] sm:text-[11px] text-slate-300 truncate">Accepting New Patient Appointments</p>
                    </div>
                  </div>
                  <button
                    onClick={() => openBooking()}
                    className="text-xs font-semibold bg-brand-600 hover:bg-brand-500 text-white px-3 sm:px-3.5 py-1.5 rounded-lg transition-colors shrink-0 shadow-sm"
                  >
                    Reserve &rarr;
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

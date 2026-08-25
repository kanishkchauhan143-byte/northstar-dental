"use client";

import React from "react";
import Image from "next/image";
import { CheckCircle2, Sparkles, Shield, HeartHandshake, Smile } from "lucide-react";

export function TrustIntroSection() {
  return (
    <section className="py-16 sm:py-20 md:py-28 bg-gradient-to-br from-navy-950 via-navy-900 to-slate-900 text-white relative overflow-hidden">
      
      {/* Background Soft Glows */}
      <div className="absolute top-0 right-1/4 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-72 sm:w-96 h-72 sm:h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* Left Visual Column */}
          <div className="lg:col-span-6 order-2 lg:order-1 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-700/80 bg-slate-900">
              <Image
                src="/images/patient_consult.jpg"
                alt="Patient consultation at Northstar Dental"
                width={700}
                height={525}
                className="w-full h-auto object-cover opacity-95 hover:opacity-100 transition-opacity"
              />
            </div>
            
            {/* Feature badge overlay */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:right-6 bg-white text-navy-900 p-4 sm:p-5 rounded-2xl shadow-2xl max-w-sm sm:max-w-xs border border-sky-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center text-white shrink-0">
                  <Smile className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-brand-600 font-semibold uppercase tracking-wider">Patient Care</p>
                  <p className="text-xs font-medium text-slate-700 leading-snug">
                    Gentle, transparent treatment tailored to your comfort.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content Column */}
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <div className="inline-flex items-center gap-2 bg-brand-500/20 text-brand-300 border border-brand-400/30 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-brand-400 shrink-0" />
              <span>Our Practice Philosophy</span>
            </div>

            <h2 className="font-display font-bold text-2xl xs:text-3xl sm:text-4xl md:text-5xl text-white leading-tight tracking-tight">
              Dentistry that feels <span className="text-brand-400">different.</span>
            </h2>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-normal">
              We combine modern technology with a personalized approach to make every visit more comfortable, clear, and focused on your long-term oral health.
            </p>

            <div className="space-y-3.5 sm:space-y-4 pt-2">
              <div className="flex items-start gap-3.5 p-3.5 sm:p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-brand-500/20 text-brand-300 flex items-center justify-center shrink-0 mt-0.5">
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-semibold text-white text-base">No Rush, Ever</h3>
                  <p className="text-slate-300 text-xs sm:text-sm mt-0.5 leading-relaxed">
                    We take time to listen to your concerns, review your options, and answer every question before treatment begins.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-3.5 sm:p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-brand-500/20 text-brand-300 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-semibold text-white text-base">Transparent Treatment Plans</h3>
                  <p className="text-slate-300 text-xs sm:text-sm mt-0.5 leading-relaxed">
                    Clear pricing, simple scheduling, and straightforward advice with zero pressure or unexpected fees.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-3.5 sm:p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-brand-500/20 text-brand-300 flex items-center justify-center shrink-0 mt-0.5">
                  <HeartHandshake className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-semibold text-white text-base">Calm & Welcoming Environment</h3>
                  <p className="text-slate-300 text-xs sm:text-sm mt-0.5 leading-relaxed">
                    From our warm reception space to ergonomic treatment suites, everything is built to make you feel at ease.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

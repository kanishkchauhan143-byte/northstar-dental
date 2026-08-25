"use client";

import React from "react";
import { CalendarDays, UserCheck2, Sparkles, ArrowRight } from "lucide-react";
import { useBooking } from "@/context/BookingContext";

const STEPS = [
  {
    step: "01",
    title: "Schedule",
    description: "Choose a convenient time for your visit online or with our patient care coordinator.",
    icon: CalendarDays,
  },
  {
    step: "02",
    title: "Visit",
    description: "Meet our friendly clinical team in a comfortable, relaxed environment built around your needs.",
    icon: UserCheck2,
  },
  {
    step: "03",
    title: "Smile",
    description: "Leave with a gentle cleaning, clear personalized options, and a plan for long-term health.",
    icon: Sparkles,
  },
];

export function PatientExperienceSection() {
  const { openBooking } = useBooking();

  return (
    <section className="py-16 sm:py-20 md:py-28 bg-white border-b border-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 sm:space-y-4 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 text-brand-700 text-xs font-semibold uppercase tracking-wider bg-sky-50 border border-sky-200 px-3.5 py-1 rounded-full shadow-subtle">
            <Sparkles className="w-3.5 h-3.5 text-brand-600 shrink-0" />
            <span>Seamless Patient Journey</span>
          </div>
          <h2 className="font-display font-bold text-3xl xs:text-4xl sm:text-5xl text-navy-900 tracking-tight">
            Your visit, made simple.
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            We eliminated administrative stress and long waiting rooms so you can focus on a comfortable dental visit.
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 relative">
          {STEPS.map((s, idx) => {
            const IconComp = s.icon;
            return (
              <div
                key={s.step}
                className="bg-gradient-to-br from-sky-50/80 via-white to-surface-warm rounded-2xl p-6 sm:p-8 border border-sky-200/80 shadow-subtle relative space-y-5 sm:space-y-6 flex flex-col justify-between group hover:border-brand-300 hover:shadow-card transition-all duration-300"
              >
                <div className="space-y-5 sm:space-y-6">
                  {/* Top Step badge & icon */}
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-display font-bold text-brand-600 font-mono">
                      {s.step}
                    </span>
                    <div className="w-11 h-11 rounded-xl bg-navy-900 text-white shadow-md flex items-center justify-center group-hover:bg-brand-600 transition-colors duration-300 shrink-0">
                      <IconComp className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="font-display font-bold text-xl sm:text-2xl text-navy-900">{s.title}</h3>

                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
                    {s.description}
                  </p>
                </div>

                {idx < STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 -translate-y-1/2 z-10 text-brand-400">
                    <ArrowRight className="w-6 h-6" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom CTA bar */}
        <div className="mt-12 sm:mt-16 text-center">
          <button
            onClick={() => openBooking()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-navy-900 hover:bg-brand-600 text-white font-semibold text-sm sm:text-base px-7 py-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
          >
            <span>Book Your First Visit Online</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}

"use client";

import React from "react";
import { UserCheck, Cpu, MessageSquareText, Heart, ShieldCheck } from "lucide-react";

const PILLARS = [
  {
    icon: UserCheck,
    title: "Personalized Care",
    description: "Every treatment plan starts with understanding your individual needs, preferences, and long-term oral health goals.",
  },
  {
    icon: Cpu,
    title: "Modern Technology",
    description: "Advanced diagnostic tools and digital techniques designed for a faster, safer, and more comfortable patient experience.",
  },
  {
    icon: MessageSquareText,
    title: "Clear Communication",
    description: "We explain your diagnosis and treatment options clearly upfront so you can make confident, informed decisions.",
  },
  {
    icon: Heart,
    title: "A Comfortable Experience",
    description: "From your first visit onward, we focus on making dental care feel warm, respectful, transparent, and stress-free.",
  },
];

export function WhyChooseUsSection() {
  return (
    <section id="about" className="py-16 sm:py-20 md:py-28 bg-white border-b border-slate-100 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-3 sm:space-y-4 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 text-brand-700 text-xs font-semibold uppercase tracking-wider bg-sky-50 border border-sky-200 px-3.5 py-1 rounded-full shadow-subtle">
            <ShieldCheck className="w-3.5 h-3.5 text-brand-600 shrink-0" />
            <span>Why Choose Northstar Dental</span>
          </div>
          <h2 className="font-display font-bold text-3xl xs:text-4xl sm:text-5xl text-navy-900 tracking-tight">
            Care built around people—not appointments.
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            We believe visiting the dentist should feel collaborative, honest, and easy. Here is how we prioritize your care every step of the way.
          </p>
        </div>

        {/* 4 Key Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
          {PILLARS.map((pillar, idx) => {
            const IconComp = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-sky-50/80 via-white to-surface-warm border border-sky-200/80 hover:border-brand-300 shadow-subtle hover:shadow-card transition-all duration-300 space-y-4 sm:space-y-5 group relative overflow-hidden"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-navy-900 text-white shadow-md flex items-center justify-center group-hover:bg-brand-600 transition-colors duration-300 shrink-0">
                    <IconComp className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <span className="text-xs font-bold text-brand-600 bg-sky-100/90 px-3 py-1 rounded-full font-mono">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl text-navy-900 group-hover:text-brand-600 transition-colors">
                  {pillar.title}
                </h3>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

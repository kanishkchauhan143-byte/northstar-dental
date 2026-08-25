"use client";

import React from "react";
import Image from "next/image";
import { Monitor, Scan, Sparkles, Sliders, Cpu } from "lucide-react";

const TECH_FEATURES = [
  {
    icon: Monitor,
    title: "Digital X-Rays",
    description: "Instant high-definition diagnostic imaging with up to 80% less radiation exposure than traditional film X-rays.",
  },
  {
    icon: Scan,
    title: "3D Digital Imaging",
    description: "Advanced Cone Beam CT scanning providing precise 3D anatomical visualization for flawless implant placement.",
  },
  {
    icon: Sparkles,
    title: "Digital Impression Scanning",
    description: "Say goodbye to uncomfortable putty impressions. Our intraoral scanner captures accurate 3D models in seconds.",
  },
  {
    icon: Sliders,
    title: "Comfortable Treatment Suites",
    description: "Quiet electric handpieces, ergonomic memory foam seating, and ambient noise-reducing technology.",
  },
];

export function TechnologySection() {
  return (
    <section className="py-16 sm:py-20 md:py-28 bg-gradient-to-b from-sky-50/70 via-slate-50 to-sky-50/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl space-y-3 sm:space-y-4 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 text-brand-700 text-xs font-semibold uppercase tracking-wider bg-white border border-sky-200 px-3.5 py-1 rounded-full shadow-subtle">
            <Cpu className="w-3.5 h-3.5 text-brand-600 shrink-0" />
            <span>Advanced Dental Technology</span>
          </div>
          <h2 className="font-display font-bold text-3xl xs:text-4xl sm:text-5xl text-navy-900 tracking-tight">
            Modern care starts with modern tools.
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            We invest in state-of-the-art dental technology to ensure your treatments are more accurate, efficient, and exceptionally comfortable.
          </p>
        </div>

        {/* Feature Grid & Image split */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Tech Grid Column */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {TECH_FEATURES.map((tech) => {
              const IconComp = tech.icon;
              return (
                <div
                  key={tech.title}
                  className="bg-white p-5 sm:p-6 rounded-2xl border border-sky-200/80 shadow-subtle hover:border-brand-300 hover:shadow-card transition-all duration-300 space-y-3 group"
                >
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-sky-100/80 text-brand-600 p-2 sm:p-2.5 flex items-center justify-center group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300 shrink-0">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-navy-900 group-hover:text-brand-600 transition-colors">
                    {tech.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{tech.description}</p>
                </div>
              );
            })}
          </div>

          {/* Tech Image Column */}
          <div className="lg:col-span-5 relative mt-4 lg:mt-0">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border-2 border-white bg-white">
              <Image
                src="/images/tech_suite.jpg"
                alt="3D Digital Scanner and Diagnostic Imaging at Northstar Dental"
                width={650}
                height={488}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

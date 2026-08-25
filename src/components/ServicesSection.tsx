"use client";

import React, { useState } from "react";
import {
  Stethoscope,
  Sparkles,
  ShieldAlert,
  Baby,
  Smile,
  Zap,
  ArrowRight,
  Check,
  X,
} from "lucide-react";
import { useBooking } from "@/context/BookingContext";

interface ServiceItem {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
  details: string[];
  duration: string;
}

const SERVICES: ServiceItem[] = [
  {
    id: "general",
    name: "General Dentistry",
    description: "Comprehensive checkups, preventative care, and gentle cleanings to keep your smile healthy year-round.",
    icon: Stethoscope,
    details: ["Comprehensive oral exams", "Digital X-rays & cleanings", "Cavity repair & fillings", "Gum health assessment"],
    duration: "45–60 min",
  },
  {
    id: "cosmetic",
    name: "Cosmetic Dentistry",
    description: "Custom veneers, professional whitening, and smile enhancements tailored to your natural aesthetic.",
    icon: Sparkles,
    details: ["Professional teeth whitening", "Porcelain veneers", "Cosmetic bonding", "Smile design consultations"],
    duration: "30–90 min",
  },
  {
    id: "implants",
    name: "Dental Implants",
    description: "Permanent, durable tooth replacements that look, feel, and function just like your natural teeth.",
    icon: Smile,
    details: ["Single tooth implants", "Multi-tooth restorations", "Full-arch solutions", "Precision 3D planning"],
    duration: "Consultation 45 min",
  },
  {
    id: "invisalign",
    name: "Invisalign® Aligners",
    description: "Discreet clear aligners designed to gently straighten your teeth without wires or metal braces.",
    icon: Zap,
    details: ["3D digital impression scanning", "Custom aligner sequence", "Virtual progress tracking", "Retainer fitting"],
    duration: "Consultation 30 min",
  },
  {
    id: "emergency",
    name: "Emergency Dentistry",
    description: "Same-day priority care for sudden toothaches, broken teeth, lost restorations, or urgent dental pain.",
    icon: ShieldAlert,
    details: ["Same-day emergency visits", "Pain management", "Tooth repair & re-bonding", "Urgent infection treatment"],
    duration: "Same-day priority",
  },
  {
    id: "family",
    name: "Family Dentistry",
    description: "Welcoming, gentle care for children, teens, adults, and seniors under one comfortable roof.",
    icon: Baby,
    details: ["Pediatric dental visits", "Preventative sealants", "Family appointment blocks", "Sensory-friendly care"],
    duration: "Custom duration",
  },
];

export function ServicesSection() {
  const { openBooking } = useBooking();
  const [activeModal, setActiveModal] = useState<ServiceItem | null>(null);

  return (
    <section id="services" className="py-16 sm:py-20 md:py-28 bg-gradient-to-b from-sky-50/70 via-slate-50 to-sky-50/40 relative scroll-mt-16">
      
      {/* Decorative background shape */}
      <div className="absolute top-1/3 left-0 w-72 h-72 bg-brand-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 text-brand-700 text-xs font-semibold uppercase tracking-wider bg-white border border-sky-200 px-3.5 py-1 rounded-full shadow-subtle">
            <Sparkles className="w-3.5 h-3.5 text-brand-600 shrink-0" />
            <span>Comprehensive Treatment</span>
          </div>
          <h2 className="font-display font-bold text-3xl xs:text-4xl sm:text-5xl text-navy-900 tracking-tight">
            Care for every kind of smile.
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            From routine checkups to specialized cosmetic transformations, our suburban Austin practice delivers personalized dental care using advanced technology.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {SERVICES.map((service) => {
            const IconComp = service.icon;
            return (
              <div
                key={service.id}
                className="bg-white rounded-2xl p-6 sm:p-8 border border-sky-100/80 shadow-subtle hover:shadow-xl hover:shadow-sky-100/60 hover:border-brand-300 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Top Hover Gradient Bar */}
                <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-brand-600 via-sky-400 to-brand-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="space-y-4 sm:space-y-5">
                  {/* Icon Container */}
                  <div className="w-12 h-12 sm:w-13 sm:h-13 rounded-2xl bg-sky-100/70 text-brand-600 p-3 sm:p-3.5 flex items-center justify-center group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300 shadow-sm">
                    <IconComp className="w-6 h-6" />
                  </div>

                  {/* Service Title */}
                  <h3 className="font-display font-bold text-xl text-navy-900 group-hover:text-brand-600 transition-colors">
                    {service.name}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-600 text-sm leading-relaxed font-normal">
                    {service.description}
                  </p>
                </div>

                {/* Card Footer Actions */}
                <div className="pt-6 sm:pt-8 border-t border-slate-100 flex items-center justify-between gap-3 mt-6">
                  <button
                    onClick={() => setActiveModal(service)}
                    className="text-xs font-semibold text-slate-500 hover:text-navy-900 transition-colors flex items-center gap-1 shrink-0"
                  >
                    <span>View details</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                  </button>

                  <button
                    onClick={() => openBooking(service.name)}
                    className="text-xs font-semibold text-brand-700 hover:text-white bg-sky-100/80 hover:bg-brand-600 px-3.5 py-2 rounded-xl transition-all duration-200 shadow-subtle shrink-0"
                  >
                    Book Service
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Service Detail Modal */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-navy-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-lg w-full p-5 sm:p-8 shadow-2xl border border-sky-100 relative animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-5 sm:space-y-6">
              <div className="flex items-center gap-3.5 sm:gap-4 pr-8">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-brand-600 text-white flex items-center justify-center shrink-0">
                  {React.createElement(activeModal.icon, { className: "w-5 h-5 sm:w-6 sm:h-6" })}
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-navy-900 leading-tight">{activeModal.name}</h3>
                  <span className="text-xs text-brand-600 font-medium">Average Visit: {activeModal.duration}</span>
                </div>
              </div>

              <p className="text-slate-600 text-sm leading-relaxed">
                {activeModal.description}
              </p>

              <div className="space-y-3 pt-1 sm:pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">What&apos;s Included</h4>
                <div className="grid grid-cols-1 gap-2">
                  {activeModal.details.map((item, i) => (
                    <div key={i} className="flex items-center gap-2.5 text-sm text-slate-700">
                      <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 sm:pt-6 border-t border-slate-100 flex flex-col-reverse xs:flex-row items-stretch xs:items-center justify-end gap-2.5 sm:gap-3">
                <button
                  onClick={() => setActiveModal(null)}
                  className="px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors text-center"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    const name = activeModal.name;
                    setActiveModal(null);
                    openBooking(name);
                  }}
                  className="px-6 py-2.5 text-sm font-semibold bg-navy-900 hover:bg-brand-600 text-white rounded-xl shadow-md transition-colors text-center"
                >
                  Book Appointment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

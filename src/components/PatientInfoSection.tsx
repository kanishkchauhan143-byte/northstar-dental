"use client";

import React, { useState } from "react";
import { CreditCard, FileText, Clock, ChevronDown, ArrowRight, HelpCircle } from "lucide-react";
import { useBooking } from "@/context/BookingContext";

const FAQS = [
  {
    question: "Do you accept dental insurance?",
    answer: "Yes, we work with most major PPO dental insurance providers and submit claims directly on your behalf to help maximize your benefits. We also accept FSA and HSA funds.",
  },
  {
    question: "What should I bring to my first visit?",
    answer: "Please bring a photo ID, your current dental insurance card (if applicable), and completed digital intake forms. If you have recent dental X-rays from a previous office, let us know and we can request them for you.",
  },
  {
    question: "Do you offer flexible payment plans?",
    answer: "We offer clear, transparent fee estimates before any treatment. For larger procedures, we partner with flexible healthcare financing providers like CareCredit for convenient monthly payment options.",
  },
  {
    question: "What if I experience dental anxiety?",
    answer: "Your comfort is our top priority. We provide a calm environment, noise-canceling headphones, gentle local numbing techniques, and step-by-step explanations so you always feel in complete control.",
  },
];

export function PatientInfoSection() {
  const { openBooking } = useBooking();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <section id="patient-info" className="py-16 sm:py-20 md:py-28 bg-white border-b border-slate-100 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 text-brand-700 text-xs font-semibold uppercase tracking-wider bg-sky-50 border border-sky-200 px-3.5 py-1 rounded-full shadow-subtle">
            <HelpCircle className="w-3.5 h-3.5 text-brand-600 shrink-0" />
            <span>Insurance & Planning</span>
          </div>
          <h2 className="font-display font-bold text-3xl xs:text-4xl sm:text-5xl text-navy-900 tracking-tight">
            Making dental care easier to plan for.
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            We believe transparent information makes dental visits effortless. Explore insurance details, patient preparation steps, and flexible options below.
          </p>
        </div>

        {/* 3 Info Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
          
          <div className="bg-gradient-to-br from-sky-50/80 via-white to-surface-warm p-6 sm:p-8 rounded-2xl border border-sky-200/80 shadow-subtle hover:border-brand-300 transition-all duration-300 space-y-3 sm:space-y-4">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-navy-900 text-white shadow-md flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h3 className="font-display font-bold text-lg sm:text-xl text-navy-900">New Patient Info</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Complete your intake forms online prior to your visit. No clipboards or waiting room delays on your first morning.
            </p>
            <div className="pt-2 text-xs font-semibold text-brand-600 flex items-center gap-1">
              <span>Digital check-in supported &rarr;</span>
            </div>
          </div>

          <div className="bg-gradient-to-br from-sky-50/80 via-white to-surface-warm p-6 sm:p-8 rounded-2xl border border-sky-200/80 shadow-subtle hover:border-brand-300 transition-all duration-300 space-y-3 sm:space-y-4">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-navy-900 text-white shadow-md flex items-center justify-center shrink-0">
              <CreditCard className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h3 className="font-display font-bold text-lg sm:text-xl text-navy-900">Insurance Support</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              We accept PPO plans, handle electronic insurance filing, and help you understand your out-of-pocket coverage clearly.
            </p>
            <div className="pt-2 text-xs font-semibold text-brand-600 flex items-center gap-1">
              <span>FSA & HSA eligible &rarr;</span>
            </div>
          </div>

          <div className="bg-gradient-to-br from-sky-50/80 via-white to-surface-warm p-6 sm:p-8 rounded-2xl border border-sky-200/80 shadow-subtle hover:border-brand-300 transition-all duration-300 space-y-3 sm:space-y-4 sm:col-span-2 lg:col-span-1">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-navy-900 text-white shadow-md flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h3 className="font-display font-bold text-lg sm:text-xl text-navy-900">Flexible Hours</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Early morning 7:30 AM appointment slots and convenient late afternoon availability to fit work and family schedules.
            </p>
            <div className="pt-2 text-xs font-semibold text-brand-600 flex items-center gap-1">
              <span>Family block scheduling &rarr;</span>
            </div>
          </div>

        </div>

        {/* FAQ Accordion & Action */}
        <div className="max-w-3xl mx-auto bg-slate-50/90 rounded-2xl border border-sky-100 p-4 sm:p-6 md:p-8 space-y-4 shadow-subtle">
          <h3 className="font-display font-bold text-lg sm:text-xl text-navy-900 mb-4 sm:mb-6">Frequently Asked Questions</h3>
          
          <div className="space-y-3">
            {FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={index} className="bg-white rounded-xl border border-sky-100 overflow-hidden shadow-subtle">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-3 sm:gap-4 focus:outline-none"
                  >
                    <span className="font-semibold text-navy-900 text-sm sm:text-base">{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-brand-600" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-0 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-100 mt-1">
                      <p className="pt-3">{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pt-4 sm:pt-6 text-center">
            <button
              onClick={() => openBooking()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-navy-900 hover:bg-brand-600 text-white font-semibold text-sm sm:text-base px-7 py-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
            >
              <span>Plan Your First Visit</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import { X, Calendar as CalendarIcon, ArrowRight, ShieldCheck, ChevronLeft, CheckCircle2 } from "lucide-react";
import { useBooking } from "@/context/BookingContext";

const SERVICES_LIST = [
  "General Dentistry",
  "Cosmetic Dentistry",
  "Dental Implants",
  "Invisalign® Aligners",
  "Emergency Dentistry",
  "Family Dentistry",
];

const DOCTORS_LIST = [
  "Any Available Specialist",
  "Dr. Sarah Jenkins, DDS (Lead Dentist)",
  "Dr. Marcus Vance, DMD (Cosmetic Specialist)",
];

const TIME_SLOTS = [
  "8:00 AM",
  "9:30 AM",
  "11:00 AM",
  "1:30 PM",
  "3:00 PM",
  "4:30 PM",
];

export function BookingModal() {
  const { isBookingOpen, closeBooking, initialService, initialDoctor } = useBooking();
  const [step, setStep] = useState(1);

  // Form State
  const [selectedService, setSelectedService] = useState(initialService);
  const [selectedDoctor, setSelectedDoctor] = useState(initialDoctor);
  const [selectedDate, setSelectedDate] = useState("2026-08-25");
  const [selectedSlot, setSelectedSlot] = useState("9:30 AM");
  const [patientName, setPatientName] = useState("");
  const [patientEmail, setPatientEmail] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [insurance, setInsurance] = useState("Delta Dental / PPO");
  const [notes, setNotes] = useState("");
  const [bookingRef, setBookingRef] = useState("");

  useEffect(() => {
    if (initialService) setSelectedService(initialService);
    if (initialDoctor) setSelectedDoctor(initialDoctor);
  }, [initialService, initialDoctor]);

  if (!isBookingOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refCode = "NSD-" + Math.floor(100000 + Math.random() * 900000);
    setBookingRef(refCode);
    setStep(4); // Confirmation step
  };

  const resetAndClose = () => {
    setStep(1);
    closeBooking();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-navy-900/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-xl w-full p-4 xs:p-6 sm:p-8 shadow-2xl border border-slate-100 relative animate-in zoom-in-95 duration-200 max-h-[92vh] overflow-y-auto">
        
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5 sm:mb-6">
          <div className="flex items-center gap-3 pr-2">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-brand-600 text-white flex items-center justify-center shrink-0">
              <CalendarIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg sm:text-xl text-navy-900 leading-tight">
                {step === 4 ? "Visit Confirmed!" : "Book an Appointment"}
              </h3>
              <p className="text-[11px] sm:text-xs text-slate-500">Northstar Dental • Austin, TX</p>
            </div>
          </div>
          <button
            onClick={resetAndClose}
            className="p-2 text-slate-400 hover:text-navy-900 rounded-lg hover:bg-slate-100 transition-colors shrink-0"
            aria-label="Close booking modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator */}
        {step < 4 && (
          <div className="flex items-center justify-between text-[11px] sm:text-xs font-semibold text-slate-400 mb-5 sm:mb-6 bg-slate-50 p-2 sm:p-2.5 rounded-xl">
            <span className={step >= 1 ? "text-brand-600" : ""}>1. Service</span>
            <span>&rarr;</span>
            <span className={step >= 2 ? "text-brand-600" : ""}>2. Date & Time</span>
            <span>&rarr;</span>
            <span className={step >= 3 ? "text-brand-600" : ""}>3. Patient Info</span>
          </div>
        )}

        {/* Step 1: Select Service & Doctor */}
        {step === 1 && (
          <div className="space-y-5 sm:space-y-6">
            <div className="space-y-2.5 sm:space-y-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                Select Dental Service
              </label>
              <div className="grid grid-cols-1 xs:grid-cols-2 gap-2 sm:gap-2.5">
                {SERVICES_LIST.map((srv) => (
                  <button
                    key={srv}
                    type="button"
                    onClick={() => setSelectedService(srv)}
                    className={`p-3 sm:p-3.5 rounded-xl border text-left text-xs sm:text-sm font-medium transition-all ${
                      selectedService === srv
                        ? "border-brand-600 bg-sky-50 text-navy-900 font-semibold ring-1 ring-brand-600"
                        : "border-slate-200 hover:border-slate-300 bg-white text-slate-700"
                    }`}
                  >
                    {srv}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                Doctor Preference (Optional)
              </label>
              <select
                value={selectedDoctor}
                onChange={(e) => setSelectedDoctor(e.target.value)}
                className="w-full p-2.5 sm:p-3 rounded-xl border border-slate-200 text-xs sm:text-sm text-navy-900 bg-white focus:ring-2 focus:ring-brand-600 focus:outline-none"
              >
                {DOCTORS_LIST.map((doc) => (
                  <option key={doc} value={doc}>{doc}</option>
                ))}
              </select>
            </div>

            <div className="pt-3 sm:pt-4 flex justify-end">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-navy-900 hover:bg-brand-600 text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-md transition-colors"
              >
                <span>Continue to Date & Time</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Date & Time Slots */}
        {step === 2 && (
          <div className="space-y-5 sm:space-y-6">
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                Preferred Visit Date
              </label>
              <input
                type="date"
                value={selectedDate}
                min="2026-08-24"
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full p-2.5 sm:p-3 rounded-xl border border-slate-200 text-xs sm:text-sm text-navy-900 bg-white focus:ring-2 focus:ring-brand-600 focus:outline-none"
              />
            </div>

            <div className="space-y-2.5 sm:space-y-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                Available Time Slots
              </label>
              <div className="grid grid-cols-2 xs:grid-cols-3 gap-2 sm:gap-2.5">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`py-2.5 sm:py-3 px-2 rounded-xl border text-center text-xs font-semibold transition-all ${
                      selectedSlot === slot
                        ? "border-brand-600 bg-navy-900 text-white shadow-sm"
                        : "border-slate-200 hover:border-slate-300 bg-white text-slate-700"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-3 sm:pt-4 flex items-center justify-between border-t border-slate-100 gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1 text-slate-500 hover:text-navy-900 text-xs sm:text-sm font-semibold"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center justify-center gap-2 bg-navy-900 hover:bg-brand-600 text-white font-semibold text-xs sm:text-sm px-5 sm:px-6 py-3 rounded-xl shadow-md transition-colors"
              >
                <span>Enter Details</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Patient Information Form */}
        {step === 3 && (
          <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-700">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Jane Doe"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:ring-2 focus:ring-brand-600 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-700">Phone Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="(512) 555-0199"
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:ring-2 focus:ring-brand-600 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-700">Email Address *</label>
              <input
                type="email"
                required
                placeholder="jane.doe@example.com"
                value={patientEmail}
                onChange={(e) => setPatientEmail(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:ring-2 focus:ring-brand-600 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-700">Insurance / Payment Type</label>
              <input
                type="text"
                placeholder="e.g. Delta Dental PPO, MetLife, Self-Pay"
                value={insurance}
                onChange={(e) => setInsurance(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:ring-2 focus:ring-brand-600 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-700">Notes or Specific Concerns</label>
              <textarea
                rows={2}
                placeholder="Any special requests or sensitivity details..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:ring-2 focus:ring-brand-600 focus:outline-none"
              />
            </div>

            <div className="pt-3 sm:pt-4 flex items-center justify-between border-t border-slate-100 gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-1 text-slate-500 hover:text-navy-900 text-xs sm:text-sm font-semibold"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-semibold text-xs sm:text-sm px-5 sm:px-6 py-3 rounded-xl shadow-md transition-colors"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Confirm Visit</span>
              </button>
            </div>
          </form>
        )}

        {/* Step 4: Instant Confirmation */}
        {step === 4 && (
          <div className="text-center space-y-5 sm:space-y-6 py-2 sm:py-4">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10" />
            </div>

            <div className="space-y-2">
              <h4 className="font-display font-bold text-xl sm:text-2xl text-navy-900">Appointment Request Received!</h4>
              <p className="text-slate-600 text-xs sm:text-sm max-w-md mx-auto">
                Thank you, <span className="font-semibold text-navy-900">{patientName || "Patient"}</span>. Our patient coordinator will contact you shortly to finalize your intake paperwork.
              </p>
            </div>

            {/* Summary Box */}
            <div className="bg-surface-warm p-4 sm:p-5 rounded-2xl border border-slate-200 text-left text-xs space-y-2 sm:space-y-2.5">
              <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                <span className="text-slate-500 font-medium">Confirmation Code</span>
                <span className="font-mono font-bold text-brand-600 text-xs sm:text-sm">{bookingRef}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Service:</span>
                <span className="font-semibold text-navy-900 text-right">{selectedService}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Doctor:</span>
                <span className="font-semibold text-navy-900 text-right">{selectedDoctor}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Date & Time:</span>
                <span className="font-semibold text-navy-900 text-right">{selectedDate} at {selectedSlot}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Location:</span>
                <span className="font-semibold text-navy-900 text-right">4200 Northstar Pkwy, Austin TX</span>
              </div>
            </div>

            <button
              onClick={resetAndClose}
              className="w-full bg-navy-900 hover:bg-brand-600 text-white font-semibold text-xs sm:text-sm py-3.5 rounded-xl shadow-md transition-colors"
            >
              Done & Return to Website
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { X, Send, CheckCircle2 } from "lucide-react";
import { useBooking } from "@/context/BookingContext";

export function ContactModal() {
  const { isContactOpen, closeContact } = useBooking();
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  if (!isContactOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    closeContact();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-navy-900/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-lg w-full p-5 sm:p-8 shadow-2xl border border-slate-100 relative animate-in zoom-in-95 duration-200 max-h-[92vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5 sm:mb-6">
          <div>
            <h3 className="font-display font-bold text-lg sm:text-xl text-navy-900 leading-tight">Contact the Office</h3>
            <p className="text-[11px] sm:text-xs text-slate-500">Northstar Dental • Austin Practice</p>
          </div>
          <button
            onClick={handleClose}
            className="p-2 text-slate-400 hover:text-navy-900 rounded-lg hover:bg-slate-100 transition-colors"
            aria-label="Close contact modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-700">Full Name *</label>
              <input
                type="text"
                required
                placeholder="John Smith"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:ring-2 focus:ring-brand-600 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-700">Email *</label>
                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:ring-2 focus:ring-brand-600 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-700">Phone</label>
                <input
                  type="tel"
                  placeholder="(512) 555-0199"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:ring-2 focus:ring-brand-600 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-700">How can we help? *</label>
              <textarea
                rows={3}
                required
                placeholder="Ask about appointments, insurance coverage, or general questions..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:ring-2 focus:ring-brand-600 focus:outline-none"
              />
            </div>

            <div className="pt-2 sm:pt-3">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-navy-900 hover:bg-brand-600 text-white font-semibold text-xs sm:text-sm py-3.5 rounded-xl shadow-md transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>Send Message to Office</span>
              </button>
            </div>

            <div className="pt-3 sm:pt-4 border-t border-slate-100 text-[11px] sm:text-xs text-slate-500 space-y-1">
              <p>Direct Phone: (512) 555-0198</p>
              <p>Office Hours: Mon–Thu 7:30 AM–5:00 PM | Fri 7:30 AM–2:00 PM</p>
            </div>
          </form>
        ) : (
          <div className="text-center space-y-5 sm:space-y-6 py-4 sm:py-6">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h4 className="font-display font-bold text-lg sm:text-xl text-navy-900">Message Sent Successfully</h4>
              <p className="text-slate-600 text-xs sm:text-sm">
                Thank you for reaching out, <span className="font-semibold text-navy-900">{name}</span>. Our team will review your inquiry and respond within 1 business day.
              </p>
            </div>

            <button
              onClick={handleClose}
              className="w-full bg-navy-900 hover:bg-brand-600 text-white font-semibold text-xs sm:text-sm py-3.5 rounded-xl shadow-md transition-colors"
            >
              Close
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

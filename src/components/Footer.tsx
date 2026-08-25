"use client";

import React from "react";
import { Compass, Phone, Mail, MapPin, Clock } from "lucide-react";
import { useBooking } from "@/context/BookingContext";

export function Footer() {
  const { openBooking, openContact } = useBooking();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 pt-12 sm:pt-16 pb-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10">
          
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center text-white shrink-0">
                <Compass className="w-5 h-5" />
              </div>
              <span className="font-display font-bold text-2xl text-white tracking-tight">
                Northstar <span className="text-brand-500 font-normal">Dental</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Modern dentistry. Personalized care. Built around your long-term health, clarity, and comfort in suburban Austin, TX.
            </p>

            {/* SiteSprint Concept Disclaimer */}
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-xs space-y-1.5">
              <span className="font-semibold text-sky-400 block">SiteSprint Concept Showcase</span>
              <p className="text-slate-400 leading-snug">
                This project is a concept showcase created by SiteSprint to demonstrate high-performance healthcare web design. Fictional business entity.
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="sm:col-span-1 lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#hero" onClick={(e) => handleNavClick(e, "#hero")} className="hover:text-white transition-colors block py-0.5">Home</a>
              </li>
              <li>
                <a href="#about" onClick={(e) => handleNavClick(e, "#about")} className="hover:text-white transition-colors block py-0.5">About Us</a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleNavClick(e, "#services")} className="hover:text-white transition-colors block py-0.5">Services</a>
              </li>
              <li>
                <a href="#team" onClick={(e) => handleNavClick(e, "#team")} className="hover:text-white transition-colors block py-0.5">Our Team</a>
              </li>
              <li>
                <a href="#patient-info" onClick={(e) => handleNavClick(e, "#patient-info")} className="hover:text-white transition-colors block py-0.5">Patient Info</a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => handleNavClick(e, "#contact")} className="hover:text-white transition-colors block py-0.5">Contact</a>
              </li>
            </ul>
          </div>

          {/* Services Quick Links */}
          <div className="sm:col-span-1 lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Our Services</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => openBooking("General Dentistry")} className="hover:text-white transition-colors text-left py-0.5">General Dentistry</button></li>
              <li><button onClick={() => openBooking("Cosmetic Dentistry")} className="hover:text-white transition-colors text-left py-0.5">Cosmetic Dentistry</button></li>
              <li><button onClick={() => openBooking("Dental Implants")} className="hover:text-white transition-colors text-left py-0.5">Dental Implants</button></li>
              <li><button onClick={() => openBooking("Invisalign")} className="hover:text-white transition-colors text-left py-0.5">Invisalign® Aligners</button></li>
              <li><button onClick={() => openBooking("Emergency Dentistry")} className="hover:text-white transition-colors text-left py-0.5">Emergency Care</button></li>
              <li><button onClick={() => openBooking("Family Dentistry")} className="hover:text-white transition-colors text-left py-0.5">Family Dentistry</button></li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="sm:col-span-2 lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Office Info</h4>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-500 shrink-0 mt-1" />
                <span>4200 Northstar Parkway, Suite 100<br />Austin, TX 78759</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-500 shrink-0" />
                <a href="tel:5125550198" className="hover:text-white transition-colors">(512) 555-0198</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-500 shrink-0" />
                <button onClick={() => openContact()} className="hover:text-white transition-colors text-left truncate">
                  hello@northstardentalconcept.com
                </button>
              </div>
              <div className="flex items-start gap-2.5 pt-2 text-xs text-slate-400">
                <Clock className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                <div>
                  <p>Mon–Thu: 7:30 AM – 5:00 PM</p>
                  <p>Fri: 7:30 AM – 2:00 PM</p>
                  <p>Sat–Sun: Closed</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-center sm:text-left">
          <p>© {new Date().getFullYear()} Northstar Dental Concept. Designed by SiteSprint.</p>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-4 sm:gap-6 text-slate-400">
            <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white transition-colors cursor-pointer">Accessibility Statement</span>
            <span className="hover:text-white transition-colors cursor-pointer">HIPAA Compliance</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

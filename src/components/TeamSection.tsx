"use client";

import React from "react";
import Image from "next/image";
import { GraduationCap, Calendar, Users } from "lucide-react";
import { useBooking } from "@/context/BookingContext";

const TEAM = [
  {
    name: "Dr. Sarah Jenkins, DDS",
    role: "Lead Dentist & Founder",
    image: "/images/dr_jenkins.jpg",
    bio: "Dr. Jenkins focuses on comprehensive preventative care and restorative dentistry with a gentle, patient-first philosophy.",
    education: "UT Health San Antonio School of Dentistry",
    specialties: ["General Dentistry", "Restorative Care", "Preventative Health"],
  },
  {
    name: "Dr. Marcus Vance, DMD",
    role: "Cosmetic & Invisalign® Specialist",
    image: "/images/dr_vance.jpg",
    bio: "Dr. Vance combines artistic precision with modern 3D digital dentistry to craft natural, confident smiles.",
    education: "Dental Medicine — Tufts University",
    specialties: ["Cosmetic Veneers", "Invisalign® Aligners", "Smile Design"],
  },
  {
    name: "Elena Rostova",
    role: "Patient Care Coordinator",
    image: "/images/elena_coordinator.jpg",
    bio: "Elena guides patients through scheduling, treatment planning, and insurance benefits so every visit is smooth and clear.",
    education: "Healthcare Administration Specialist",
    specialties: ["Patient Concierge", "Insurance Planning", "Appointment Care"],
  },
];

export function TeamSection() {
  const { openBooking } = useBooking();

  return (
    <section id="team" className="py-16 sm:py-20 md:py-28 bg-gradient-to-b from-sky-50/70 via-slate-50 to-sky-50/40 relative scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 text-brand-700 text-xs font-semibold uppercase tracking-wider bg-white border border-sky-200 px-3.5 py-1 rounded-full shadow-subtle">
            <Users className="w-3.5 h-3.5 text-brand-600 shrink-0" />
            <span>Our Clinical Team</span>
          </div>
          <h2 className="font-display font-bold text-3xl xs:text-4xl sm:text-5xl text-navy-900 tracking-tight">
            Meet the people behind your smile.
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Our dedicated team of clinical professionals brings years of experience, gentle technique, and genuine care to every patient visit.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {TEAM.map((member) => (
            <div
              key={member.name}
              className="bg-white rounded-2xl border border-sky-100 shadow-subtle hover:shadow-xl hover:shadow-sky-100/60 hover:border-brand-300 overflow-hidden group transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Image */}
                <div className="relative h-72 sm:h-80 w-full overflow-hidden bg-slate-100">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Content */}
                <div className="p-5 sm:p-6 space-y-4">
                  <div>
                    <h3 className="font-display font-bold text-lg sm:text-xl text-navy-900">{member.name}</h3>
                    <p className="text-xs font-semibold text-brand-600 mt-0.5">{member.role}</p>
                  </div>

                  <p className="text-slate-600 text-sm leading-relaxed">{member.bio}</p>

                  <div className="space-y-2 pt-2 border-t border-slate-100 text-xs text-slate-500">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-3.5 h-3.5 text-brand-600 shrink-0" />
                      <span className="truncate">{member.education}</span>
                    </div>
                  </div>

                  {/* Specialties Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {member.specialties.map((spec) => (
                      <span
                        key={spec}
                        className="text-[11px] font-semibold bg-sky-50 text-brand-700 border border-sky-100 px-2.5 py-1 rounded-md"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="p-5 sm:p-6 pt-0">
                <button
                  onClick={() => openBooking(undefined, member.name)}
                  className="w-full inline-flex items-center justify-center gap-2 bg-sky-100/70 hover:bg-navy-900 text-brand-700 hover:text-white border border-sky-200/80 hover:border-navy-900 font-semibold text-xs py-3 rounded-xl transition-all duration-200 shadow-subtle"
                >
                  <Calendar className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">Request Visit with {member.name.split(" ")[1]}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

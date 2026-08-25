"use client";

import React, { createContext, useContext, useState } from "react";

interface BookingContextType {
  isBookingOpen: boolean;
  openBooking: (service?: string, doctor?: string) => void;
  closeBooking: () => void;
  isContactOpen: boolean;
  openContact: () => void;
  closeContact: () => void;
  initialService: string;
  initialDoctor: string;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [initialService, setInitialService] = useState("General Dentistry");
  const [initialDoctor, setInitialDoctor] = useState("Any Available Specialist");

  const openBooking = (service?: string, doctor?: string) => {
    if (service) setInitialService(service);
    if (doctor) setInitialDoctor(doctor);
    setIsBookingOpen(true);
  };

  const closeBooking = () => setIsBookingOpen(false);

  const openContact = () => setIsContactOpen(true);
  const closeContact = () => setIsContactOpen(false);

  return (
    <BookingContext.Provider
      value={{
        isBookingOpen,
        openBooking,
        closeBooking,
        isContactOpen,
        openContact,
        closeContact,
        initialService,
        initialDoctor,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return context;
}

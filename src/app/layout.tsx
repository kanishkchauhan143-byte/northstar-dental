import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { BookingProvider } from "@/context/BookingContext";
import { SiteSprintBanner } from "@/components/SiteSprintBanner";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BookingModal } from "@/components/BookingModal";
import { ContactModal } from "@/components/ContactModal";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Northstar Dental | Modern Dentistry. Personalized Care.",
  description: "Modern, personalized dental care designed around you and your family's needs in Austin, TX. General dentistry, cosmetic veneers, Invisalign, and implants.",
  keywords: [
    "Northstar Dental",
    "Austin dentist",
    "cosmetic dentistry Austin",
    "family dentist",
    "Invisalign Austin",
    "dental implants TX",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable}`}>
      <body className="font-sans antialiased text-navy-900 bg-surface-warm min-h-screen flex flex-col">
        <BookingProvider>
          <SiteSprintBanner />
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
          <BookingModal />
          <ContactModal />
        </BookingProvider>
      </body>
    </html>
  );
}

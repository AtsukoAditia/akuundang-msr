import type { Metadata } from "next";
import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import PricingSection from "@/components/landing/PricingSection";
import CaraPesanSection from "@/components/landing/CaraPesanSection";
import TestimoniSection from "@/components/landing/TestimoniSection";
import FAQSection from "@/components/landing/FAQSection";
import Footer from "@/components/landing/Footer";
import { SITE_NAME, SITE_URL } from "@/config/site";

export const metadata: Metadata = {
  title: SITE_NAME + " — Undangan Pernikahan Digital Elegan",
  description: "Buat website undangan pernikahan digital yang elegan, personal, dan mudah dibagikan. Satu tautan untuk hari bahagia Anda.",
  openGraph: { title: SITE_NAME, description: "Undangan pernikahan digital elegan", url: SITE_URL, type: "website" },
};

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      {/* Hero → Features: dark burgundy fades to warm ivory */}
      <div className="h-20 bg-gradient-to-b from-[#6B0F1A] to-ivory" style={{ background: 'linear-gradient(to bottom, #6B0F1A, rgb(253, 247, 224))' }} />
      <FeaturesSection />
      {/* Features → Pricing: warm ivory fades to slightly deeper warm tone */}
      <div className="h-12 bg-gradient-to-b from-ivory to-[rgb(253,247,224)]" />
      <PricingSection />
      {/* Pricing → CaraPesan: warm tone fades back to ivory */}
      <div className="h-12 bg-gradient-to-b from-[rgb(253,247,224)] to-ivory" />
      <CaraPesanSection />
      {/* CaraPesan → Testimoni: ivory to ivory (subtle shift) */}
      <div className="h-12 bg-gradient-to-b from-ivory to-ivory" style={{ background: 'linear-gradient(to bottom, rgb(255,253,247), rgb(253,247,224))' }} />
      <TestimoniSection />
      {/* Testimoni → FAQ: warm tone to lighter ivory */}
      <div className="h-12 bg-gradient-to-b from-[rgb(253,247,224)] to-[rgb(255,253,247)]" />
      <FAQSection />
      <Footer />
    </main>
  );
}

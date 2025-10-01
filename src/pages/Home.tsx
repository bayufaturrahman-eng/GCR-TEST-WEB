import { useEffect } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PriceSection from "@/components/PriceSection";
import SpecificationSection from "@/components/SpecificationSection";
import SitePlanSection from "@/components/SitePlanSection";
import CreditSimulation from "@/components/CreditSimulation";
import LocationSection from "@/components/LocationSection";
import PromoSection from "@/components/PromoSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  useEffect(() => {
    // Scroll reveal animation
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          entry.target.classList.add('fade-in-50');
          entry.target.classList.add('slide-in-from-bottom-8');
          entry.target.classList.add('duration-700');
        }
      });
    }, observerOptions);

    // Observe all sections for reveal animation
    const sections = document.querySelectorAll('section');
    sections.forEach((section) => {
      if (!section.classList.contains('animate-in')) {
        observer.observe(section);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="overflow-hidden">
        <Hero />
        <PriceSection />
        <SpecificationSection />
        <SitePlanSection />
        <CreditSimulation />
        <LocationSection />
        <PromoSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Hero from "@/features/landing/components/Hero";
import AIShowcase from "@/features/landing/components/AIShowcase";
import Features from "@/features/landing/components/Features";
import HowItWorks from "@/features/landing/components/HowItWorks";
import SmartSOS from "@/features/landing/components/SmartSOS";
import TrustedCircle from "@/features/landing/components/TrustedCircle";
import SafeJourney from "@/features/landing/components/SafeJourney";
import SelfDefense from "@/features/landing/components/SelfDefense";
import WomenWellness from "@/features/landing/components/WomenWellness";
import WhyChooseUs from "@/features/landing/components/WhyChooseUs";
import Testimonials from "@/features/landing/components/Testimonials";
import FAQ from "@/features/landing/components/FAQ";
import CTA from "@/features/landing/components/CTA";
export default function HomePage() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <AIShowcase />
         <section id="features">
          <Features />
        </section>
        <HowItWorks />
        <SmartSOS />
        <TrustedCircle />
        <SafeJourney />
        <SelfDefense />
        <WomenWellness />
        <WhyChooseUs />
        <Testimonials />
        <FAQ />
        <section id="contact">
            <CTA />
        </section>
      </main>
       <Footer />
    </>
  );
}
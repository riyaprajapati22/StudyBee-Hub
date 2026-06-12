"use client";

import { useState } from "react";

import SubjectsPreview from "@/components/SubjectsPreview";
import WhyChooseUs from "@/components/WhyChooseUs";
import StatsSection from "@/components/StatsSection";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import AcademicExcellence from "@/components/AcademicExcellence";
import FAQ from "@/components/FAQ";
import ContactCTA from "@/components/ContactCTA";

import LoadingScreen from "@/components/LoadingScreen";

// make sure these exist if you use them
import Hero from "@/components/Hero";
import ServicesPreview from "@/components/ServicesPreview";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {/* 🐝 Loading screen ALWAYS on top */}
      {loading && (
        <LoadingScreen onFinish={() => setLoading(false)} />
      )}

      {/* 🌐 Main website content */}
      {!loading && (
        <>
          <Navbar />
          <Hero />
          <ServicesPreview />
          <SubjectsPreview />
          <WhyChooseUs />
          <AcademicExcellence />
          <FAQ />
          <ContactCTA />
          <StatsSection />
          <Footer />
        </>
      )}
    </>
  );
}
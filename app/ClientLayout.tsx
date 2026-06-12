"use client";
import { useEffect, useState } from "react";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import BackToTop from "@/components/BackToTop";
import LoadingScreen from "@/components/LoadingScreen";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // check if user already saw loader
    const alreadyLoaded = sessionStorage.getItem("studybee_loaded");

    if (alreadyLoaded) {
      setLoading(false);
    }
  }, []);

  const handleFinish = () => {
    setLoading(false);
    sessionStorage.setItem("studybee_loaded", "true");
  };

  return (
    <>
      {/* 🐝 SHOW ONLY FIRST TIME */}
      {loading && <LoadingScreen onFinish={handleFinish} />}

      {/* 🌐 MAIN WEBSITE */}
      {!loading && children}

      <FloatingWhatsApp />
      <BackToTop />
    </>
  );
}
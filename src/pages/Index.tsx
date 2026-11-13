import { useState, useCallback } from "react";
import { SiteHeader } from "@/components/portfolio/SiteHeader";
import { HeroSection } from "@/components/portfolio/HeroSection";
import { PresentationSection } from "@/components/portfolio/PresentationSection";
import { CompetencesSection } from "@/components/portfolio/CompetencesSection";
import { GallerySection } from "@/components/portfolio/GallerySection";
import { CtaSection } from "@/components/portfolio/CtaSection";
import { SiteFooter } from "@/components/portfolio/SiteFooter";
import type { GalleryTab } from "@/components/portfolio/GallerySection";

const Index = () => {
  const [galleryTab, setGalleryTab] = useState<GalleryTab>("tous");

  const handleGallerySelect = useCallback((tab: GalleryTab) => {
    setGalleryTab(tab);
    const el = document.getElementById("galerie");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <>
      <SiteHeader onGallerySelect={handleGallerySelect} />
      <main className="pt-16">
        <HeroSection />
        <PresentationSection />
        <CompetencesSection />
        <GallerySection activeTab={galleryTab} onTabChange={setGalleryTab} />
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
};

export default Index;
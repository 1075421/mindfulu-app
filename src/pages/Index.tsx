import { useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { CrisisBanner } from "@/components/layout/CrisisBanner";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/BackToTop";
import { HeroSection } from "@/components/sections/HeroSection";
import { MoodCheckIn } from "@/components/sections/MoodCheckIn";
import { ResourcesSection } from "@/components/sections/ResourcesSection";
import { CampusSection } from "@/components/sections/CampusSection";
import { VideosSection } from "@/components/sections/VideosSection";
import { TipsSection } from "@/components/sections/TipsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { BreathingSection } from "@/components/sections/BreathingSection";
import { GroundingSection } from "@/components/sections/GroundingSection";
import { JournalSection } from "@/components/sections/JournalSection";
import { trackPageView, trackSectionView } from "@/hooks/use-analytics";

const Index = () => {
  useEffect(() => {
    trackPageView();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id) {
            trackSectionView(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <CrisisBanner />
      <Header />
      <main>
        <HeroSection />
        <MoodCheckIn />
        <BreathingSection />
        <GroundingSection />
        <JournalSection />
        <ResourcesSection />
        <CampusSection />
        <VideosSection />
        <TipsSection />
        <ContactSection />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
};

export default Index;

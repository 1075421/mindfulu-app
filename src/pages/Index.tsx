import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Header } from "@/components/layout/Header";
import { CrisisBanner } from "@/components/layout/CrisisBanner";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/BackToTop";
import { SearchBar } from "@/components/SearchBar";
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
import { ToolsSection } from "@/components/sections/ToolsSection";
import { QuickSupportSection } from "@/components/sections/QuickSupportSection";
import { MissionSection } from "@/components/sections/MissionSection";
import { trackPageView, trackSectionView } from "@/hooks/use-analytics";


const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const location = useLocation();

  // Scroll to the requested section when arriving from another page (e.g. /#campus)
  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const scroll = () => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    const t = window.setTimeout(scroll, 120);
    return () => window.clearTimeout(t);
  }, [location.hash, location.key]);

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
      <Helmet>
        <title>MindfulU — Student Wellness, Mental Health & Community Resources</title>
        <meta name="description" content="Guided practices, mental health resources, neurodiversity support, and a peer community — built for students." />
        <link rel="canonical" href="https://calm-inner-light.lovable.app/" />
        <meta property="og:title" content="MindfulU — Student Wellness & Mental Health Resources" />
        <meta property="og:description" content="Guided practices, mental health resources, neurodiversity support, and a peer community — built for students." />
        <meta property="og:url" content="https://calm-inner-light.lovable.app/" />
      </Helmet>
      <CrisisBanner />
      <Header />
      <main>
        <HeroSection />
        <ToolsSection />
        <div className="py-6 bg-background sticky top-[64px] z-30">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>
        <MoodCheckIn />
        <div id="wellness">
          <BreathingSection />
          <GroundingSection />
          <JournalSection />
        </div>
        <ResourcesSection searchQuery={searchQuery} />
        <VideosSection searchQuery={searchQuery} />
        <TipsSection searchQuery={searchQuery} />
        <QuickSupportSection />
        <CampusSection />
        <MissionSection />
        <ContactSection />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
};

export default Index;

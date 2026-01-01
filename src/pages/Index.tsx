import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ResourcesSection } from "@/components/sections/ResourcesSection";
import { CampusSection } from "@/components/sections/CampusSection";
import { VideosSection } from "@/components/sections/VideosSection";
import { TipsSection } from "@/components/sections/TipsSection";
import { ContactSection } from "@/components/sections/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <ResourcesSection />
        <CampusSection />
        <VideosSection />
        <TipsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;

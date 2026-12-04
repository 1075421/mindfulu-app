import { useEffect } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { HeroSection } from "@/components/sections/HeroSection";
import { ToolsSection } from "@/components/sections/ToolsSection";
import { QuickSupportSection } from "@/components/sections/QuickSupportSection";
import { MissionSection } from "@/components/sections/MissionSection";
import { CounselorsSection } from "@/components/sections/CounselorsSection";
import { BlogTeaserSection } from "@/components/sections/BlogTeaserSection";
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
    <PageLayout
      title="MindfulU — Mental Health & Wellness for Ages 13+"
      description="Guided practices, mental health resources, neurodiversity support, and a peer community — built for high school students and older (13+)."
      path="/"
      withSpacer={false}
      rootClassName="home-cream"
    >

      <HeroSection />
      <ToolsSection />
      <BlogTeaserSection />
      <QuickSupportSection />
      <MissionSection />
      <CounselorsSection />
    </PageLayout>
  );
};

export default Index;

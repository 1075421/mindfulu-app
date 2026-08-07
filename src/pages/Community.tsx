import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { CrisisBanner } from "@/components/layout/CrisisBanner";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/BackToTop";
import { ResourceHubSection } from "@/components/sections/community/ResourceHubSection";
import { AccessibilitySection } from "@/components/sections/community/AccessibilitySection";
import { AwarenessSection } from "@/components/sections/community/AwarenessSection";
import { GetInvolvedSection } from "@/components/sections/community/GetInvolvedSection";

const Community = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Community & Resources — MindfulU</title>
        <meta name="description" content="A resource hub for student mental health, neurodiversity, accessibility tools, peer awareness, and ways to get involved." />
        <link rel="canonical" href="https://calm-inner-light.lovable.app/community" />
        <meta property="og:title" content="Community & Resources — MindfulU" />
        <meta property="og:description" content="Mental health resources, neurodiversity support, accessibility tools, and peer awareness for students." />
        <meta property="og:url" content="https://calm-inner-light.lovable.app/community" />
      </Helmet>
      <CrisisBanner />
      <Header />
      <main>
        <div className="h-28 sm:h-32" />
        <ResourceHubSection />
        <AccessibilitySection />
        <AwarenessSection />
        <GetInvolvedSection />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
};

export default Community;

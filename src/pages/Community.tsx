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
        <section className="pt-32 pb-12 wave-bg">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl mx-auto"
            >
              <span className="section-badge">Community & Resources</span>
              <h1 className="mt-6 text-4xl md:text-5xl font-serif font-semibold">
                You're not in this alone
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">
                Resources, accessibility tools, and ways to support each other — built for
                students, by people who get it.
              </p>
            </motion.div>
          </div>
        </section>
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

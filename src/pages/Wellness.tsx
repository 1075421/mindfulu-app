import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { BreathingSection } from "@/components/sections/BreathingSection";
import { GroundingSection } from "@/components/sections/GroundingSection";
import { JournalSection } from "@/components/sections/JournalSection";

const Wellness = () => {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const t = window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ block: "start" }), 150);
    return () => window.clearTimeout(t);
  }, [hash]);
  return (
  <PageLayout
    title="Wellness — Mindfulness Activities | MindfulU"
    description="Guided box breathing, 5-4-3-2-1 grounding, and an on-device journal to help you slow down between classes."
    path="/wellness"
    eyebrow="Wellness"
    heading="Take a few minutes for yourself"
    intro="Guided practices you can do anywhere. Saved journal entries stay in this browser or app, but are not encrypted by MindfulU."
  >
    <div id="wellness">
      <BreathingSection />
      <GroundingSection />
      <JournalSection />
    </div>
  </PageLayout>
  );
};

export default Wellness;

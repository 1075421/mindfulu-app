import { PageLayout } from "@/components/layout/PageLayout";
import { QuickSupportSection } from "@/components/sections/QuickSupportSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { AccessibilitySection } from "@/components/sections/community/AccessibilitySection";

const Support = () => (
  <PageLayout
    title="Support — Crisis Help & Contact | MindfulU"
    description="Immediate crisis support, campus help, accessibility settings, and a safe way to reach the MindfulU team."
    path="/support"
    eyebrow="Support"
    heading="Help when you need it"
    intro="If you're struggling right now, reach out — you can call or text 988 any time, day or night."
  >
    <QuickSupportSection />
    <AccessibilitySection />
    <ContactSection />
  </PageLayout>
);

export default Support;

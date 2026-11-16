import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PageLayout } from "@/components/layout/PageLayout";
import { QuickSupportSection } from "@/components/sections/QuickSupportSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { AccessibilitySection } from "@/components/sections/community/AccessibilitySection";

const Support = () => (
  <PageLayout
    title="Support — Crisis Help & Contact | MindfulU"
    description="Links to independent crisis services, school and campus help, accessibility settings, and contact information for MindfulU."
    path="/support"
    eyebrow="Support"
    heading="Help when you need it"
    intro="In the US, call or text 988 for the Suicide & Crisis Lifeline, 24/7. MindfulU itself does not provide crisis response."
  >
    <section className="container mx-auto px-4 py-6">
      <div className="max-w-3xl mx-auto rounded-2xl border border-border bg-card p-6 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex-1">
          <h2 className="text-xl font-heading font-semibold">Peer Support</h2>
          <p className="text-sm text-muted-foreground">Read anonymous stories from other people. New submissions are temporarily paused.</p>
        </div>
        <Button asChild><Link to="/peer-support">Visit Peer Support</Link></Button>
      </div>
    </section>
    <QuickSupportSection />
    <AccessibilitySection />
    <ContactSection />
  </PageLayout>
);

export default Support;

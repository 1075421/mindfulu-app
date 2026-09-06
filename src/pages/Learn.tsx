import { useState } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { SearchBar } from "@/components/SearchBar";
import { TipsSection } from "@/components/sections/TipsSection";
import { AwarenessSection } from "@/components/sections/community/AwarenessSection";
import { GetInvolvedSection } from "@/components/sections/community/GetInvolvedSection";
import { BlogTeaserSection } from "@/components/sections/BlogTeaserSection";

const Learn = () => {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <PageLayout
      title="Learn — Mental Health Education | MindfulU"
      description="Student-friendly mental health education: everyday tips, how to support a friend, and ways to get involved on campus."
      path="/learn"
      eyebrow="Learn"
      heading="Understand your mental health"
      intro="Practical, student-friendly explanations and habits you can actually use — plus how to show up for friends."
    >
      <div className="py-6">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
      </div>
      <TipsSection searchQuery={searchQuery} />
      <BlogTeaserSection heading="Latest articles" subheading="New reads on stress, sleep, focus and asking for help." />
      <AwarenessSection />
      <GetInvolvedSection />
    </PageLayout>
  );
};

export default Learn;

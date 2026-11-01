import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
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
      description="Student-friendly mental health education: everyday tips, how to support a friend, and ways to get involved where you study."
      path="/learn"
      eyebrow="Learn"
      heading="Understand your mental health"
      intro="Practical, student-friendly explanations and habits you can actually use — plus how to show up for friends."
    >
      <div className="py-6">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
      </div>
      <TipsSection searchQuery={searchQuery} />
      <section className="py-10">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="text-2xl md:text-3xl font-serif font-semibold">Keep exploring</h2>
          <p className="mt-3 text-muted-foreground">
            Read full articles on the blog, or browse our library of books, podcasts and apps hand-picked for students.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button variant="outline" asChild>
              <Link to="/blog" className="inline-flex items-center gap-1">
                Browse all articles <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/resources" className="inline-flex items-center gap-1">
                Books, podcasts &amp; apps <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <BlogTeaserSection heading="Latest articles" subheading="New reads on stress, sleep, focus and asking for help." />
      <AwarenessSection />
      <GetInvolvedSection />
    </PageLayout>
  );
};

export default Learn;

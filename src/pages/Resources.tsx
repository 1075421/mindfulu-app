import { useState } from "react";
import { Link } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { SearchBar } from "@/components/SearchBar";
import { Button } from "@/components/ui/button";
import { ResourcesSection } from "@/components/sections/ResourcesSection";
import { CampusSection } from "@/components/sections/CampusSection";
import { ResourceHubSection } from "@/components/sections/community/ResourceHubSection";
import { ResourceRecommender } from "@/components/resources/ResourceRecommender";

const Resources = () => {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <PageLayout
      title="Resources — Mental Health Library for Ages 13+ | MindfulU"
      description="An organized library of trusted mental health organizations, hotlines, campus services, and neurodiversity resources for ages 13+."
      path="/resources"
      eyebrow="Resources"
      heading="A library you can trust"
      intro="Curated organizations, hotlines and campus services — search, filter, and save the ones that help."
    >
      <div className="py-6">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
      </div>
      <div className="container mx-auto px-4 flex justify-center">
        <Button variant="outline" asChild>
          <Link to="/saved">View your saved resources</Link>
        </Button>
      </div>
      <ResourceRecommender />
      <ResourcesSection searchQuery={searchQuery} />
      <ResourceHubSection />
      <CampusSection />
    </PageLayout>
  );
};

export default Resources;

import { useState } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { SearchBar } from "@/components/SearchBar";
import { VideosSection } from "@/components/sections/VideosSection";
import { MoodCheckIn } from "@/components/sections/MoodCheckIn";

const Explore = () => {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <PageLayout
      title="Explore — Videos & Interactive Content | MindfulU"
      description="Watch short mental health videos made for ages 13+ and check in with your mood in seconds."
      path="/explore"
      eyebrow="Explore"
      heading="Watch, listen, check in"
      intro="Short videos on stress, anxiety and support — plus a quick mood check-in stored on this device, not online. Anyone using this browser may be able to see it."
    >
      <div className="py-6">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
      </div>
      <VideosSection searchQuery={searchQuery} />
      <MoodCheckIn />
    </PageLayout>
  );
};

export default Explore;

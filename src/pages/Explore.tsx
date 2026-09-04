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
      description="Watch short mental health videos made for students and check in with your mood in seconds."
      path="/explore"
      eyebrow="Explore"
      heading="Watch, listen, check in"
      intro="Short videos on stress, anxiety and support — plus a quick mood check-in that stays private on your device."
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

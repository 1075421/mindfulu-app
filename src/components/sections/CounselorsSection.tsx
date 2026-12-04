import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";

export const CounselorsSection = () => (
  <section id="for-counselors" className="py-16 sm:py-20 bg-secondary/30">
    <div className="container mx-auto px-4">
      <div className="max-w-3xl mx-auto text-center">
        <span className="section-badge">
          <GraduationCap className="w-4 h-4" />
          For counselors
        </span>
        <h2 className="mt-5 text-2xl sm:text-3xl font-serif font-semibold">
          Sharing MindfulU with your students
        </h2>
        <p className="mt-4 text-sm sm:text-base text-muted-foreground">
          MindfulU is a free, student-built educational site for ages 13+. It offers breathing and
          grounding exercises, plain-language articles and links to trusted organizations. It is not
          a clinical service and does not replace counseling or crisis care. Peer stories are
          reviewed by the MindfulU team before they appear; new submissions are currently paused.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild>
            <Link to="/peer-support">Read peer stories</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/support">Send us feedback</Link>
          </Button>
        </div>
      </div>
    </div>
  </section>
);

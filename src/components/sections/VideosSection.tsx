import { useState } from "react";
import { motion } from "framer-motion";
import { Play, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const videos = [
  {
    id: "v-t1Z5-oPtU",
    title: "How Stress Affects Your Body",
    description: "Explore the science behind stress and how chronic stress can impact your physical and mental health over time.",
    category: "Stress",
    duration: "4:43",
    channel: "TED-Ed",
  },
  {
    id: "iCvmsMzlF7o",
    title: "The Power of Vulnerability",
    description: "Brené Brown shares research on human connection and why vulnerability is key to meaningful communication.",
    category: "Communication",
    duration: "20:49",
    channel: "TED",
  },
  {
    id: "inpok4MKVLM",
    title: "5-Minute Meditation You Can Do Anywhere",
    description: "A five-minute guided meditation that can help reduce stress, improve focus, and support well-being.",
    category: "Mindfulness",
    duration: "5:16",
    channel: "Goodful",
  },
  {
    id: "rrkrvAUbU9Y",
    title: "The Puzzle of Motivation",
    description: "Understanding intrinsic vs extrinsic motivation and how to harness it for long-term success.",
    category: "Motivation",
    duration: "18:36",
    channel: "TED",
  },
  {
    id: "F2hc2FLOdhI",
    title: "How to Practice Emotional First Aid",
    description: "Psychologist Guy Winch makes the case for practicing emotional hygiene and taking care of our minds.",
    category: "Mental Health",
    duration: "17:26",
    channel: "TED",
  },
  {
    id: "RcGyVTAoXEU",
    title: "How to Make Stress Your Friend",
    description: "A new perspective on stress that could transform the way you think about and respond to pressure.",
    category: "Stress",
    duration: "14:28",
    channel: "TED",
  },
];

interface VideosSectionProps {
  searchQuery?: string;
}

export const VideosSection = ({ searchQuery = "" }: VideosSectionProps) => {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  const query = searchQuery.toLowerCase().trim();
  const filteredVideos = query
    ? videos.filter(
        (v) =>
          v.title.toLowerCase().includes(query) ||
          v.description.toLowerCase().includes(query) ||
          v.category.toLowerCase().includes(query) ||
          v.channel.toLowerCase().includes(query)
      )
    : videos;

  return (
    <section id="videos" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-16"
        >
          <span className="section-badge">Learn</span>
          <h2 className="mt-6 text-2xl sm:text-3xl md:text-4xl font-serif font-semibold">
            Important Videos to Watch
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Educational videos from experts on mental health, communication, and personal growth.
          </p>
        </motion.div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredVideos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group card-elevated overflow-hidden cursor-pointer"
              onClick={() => setActiveVideo(video.id)}
              role={activeVideo === video.id ? undefined : "button"}
              tabIndex={activeVideo === video.id ? undefined : 0}
              aria-label={activeVideo === video.id ? undefined : `Play ${video.title}`}
              onKeyDown={(event) => {
                if (activeVideo !== video.id && (event.key === "Enter" || event.key === " ")) {
                  event.preventDefault();
                  setActiveVideo(video.id);
                }
              }}
            >
              {/* Thumbnail or Embedded Player */}
              <div className="relative aspect-video overflow-hidden">
                {activeVideo === video.id ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&playsinline=1`}
                    title={video.title}
                    allow="autoplay; encrypted-media; picture-in-picture"
                    referrerPolicy="no-referrer"
                    allowFullScreen
                    className="w-full h-full"
                  />
                ) : (
                  <>
                    <img
                      src={`https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`}
                      referrerPolicy="no-referrer"
                      alt={video.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-foreground/20 group-hover:bg-foreground/30 transition-colors flex items-center justify-center">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-primary/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Play className="w-5 h-5 sm:w-6 sm:h-6 text-primary-foreground ml-0.5" />
                      </div>
                    </div>
                    <div className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 px-2 py-1 bg-foreground/80 rounded text-xs text-background font-medium">
                      {video.duration}
                    </div>
                    <div className="absolute top-2 left-2 sm:top-3 sm:left-3 px-2 py-1 bg-sage/90 rounded text-xs text-primary-foreground font-medium">
                      {video.category}
                    </div>
                  </>
                )}
              </div>

              {/* Content */}
              <div className="p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif font-semibold text-base sm:text-lg group-hover:text-sage-dark transition-colors line-clamp-2">
                    {video.title}
                  </h3>
                  {activeVideo === video.id && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveVideo(null);
                      }}
                      aria-label="Close video"
                      className="ml-2 h-8 w-8 rounded-full"
                    >
                      <X className="w-4 h-4 text-muted-foreground" />
                    </Button>
                  )}
                </div>
                <p className="mt-2 text-xs sm:text-sm text-muted-foreground line-clamp-2">
                  {video.description}
                </p>
                <p className="mt-2 sm:mt-3 text-xs text-sage-dark font-medium">
                  {video.channel}
                </p>
                {activeVideo === video.id && <a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer" className="inline-block mt-3 text-sm text-primary underline" onClick={(e) => e.stopPropagation()}>Open on YouTube</a>}
              </div>
            </motion.div>
          ))}
          {filteredVideos.length === 0 && (
            <p className="col-span-full text-center text-muted-foreground py-8">
              No videos match your search.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

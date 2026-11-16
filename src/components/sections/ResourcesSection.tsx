import { useState } from "react";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { ResourceCategoryCard } from "@/components/resources/ResourceCategoryCard";
import { ResourceTagFilter } from "@/components/resources/ResourceTagFilter";
import { resourceCategories, ALL_TAGS } from "@/components/resources/resourceData";
import { useSavedResources } from "@/hooks/use-saved-resources";

interface ResourcesSectionProps {
  searchQuery?: string;
}

export const ResourcesSection = ({ searchQuery = "" }: ResourcesSectionProps) => {
  const [activeTags, setActiveTags] = useState<string[]>([]);
  const { isSaved, toggle } = useSavedResources();

  const toggleTag = (tag: string) => {
    setActiveTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const query = searchQuery.toLowerCase().trim();

  const filteredCategories = resourceCategories
    .map((cat) => ({
      ...cat,
      resources: cat.resources.filter((r) => {
        const matchesTag = activeTags.length === 0 || r.tags?.some((t) => activeTags.includes(t));
        const matchesSearch = !query ||
          r.name.toLowerCase().includes(query) ||
          r.description.toLowerCase().includes(query) ||
          r.tags?.some((t) => t.toLowerCase().includes(query));
        return matchesTag && matchesSearch;
      }),
    }))
    .filter((cat) => cat.resources.length > 0);

  return (
    <section id="resources" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <span className="section-badge">Resources</span>
          <h2 className="mt-6 text-3xl md:text-4xl font-serif font-semibold">
            Helpful Resources & Links
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Curated collection of trusted websites and tools to support your mental health journey.
          </p>
        </motion.div>

        {/* Tag Filters */}
        <ResourceTagFilter
          tags={ALL_TAGS}
          activeTags={activeTags}
          onToggle={toggleTag}
          onClear={() => setActiveTags([])}
        />

        {/* Resource Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {filteredCategories.map((category, categoryIndex) => (
            <ResourceCategoryCard
              key={category.title}
              category={category}
              delay={categoryIndex * 0.1}
              isSaved={isSaved}
              onToggleSave={toggle}
            />
          ))}
        </div>

        {filteredCategories.length === 0 && (
          <p className="text-center text-muted-foreground mt-12">
            No resources match the selected tags. Try removing some filters.
          </p>
        )}

        {/* Crisis Hotline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 text-center p-6 bg-destructive/10 rounded-xl border border-destructive/20"
        >
          <div className="flex items-center justify-center gap-2 text-destructive">
            <Phone className="w-5 h-5" />
            <span className="font-semibold">In crisis?</span>
          </div>
          <p className="mt-2 text-foreground">
            Call or text <strong>988</strong> (Suicide & Crisis Lifeline) for immediate support.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

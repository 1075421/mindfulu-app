import { motion } from "framer-motion";
import { ExternalLink, Bookmark, Share2 } from "lucide-react";
import { toast } from "sonner";
import type { ResourceCategory } from "./resourceData";
import { Button } from "@/components/ui/button";
import { sharePublicResource } from "@/lib/native";

interface ResourceCategoryCardProps {
  category: ResourceCategory;
  delay: number;
  isSaved: (name: string) => boolean;
  onToggleSave: (name: string, url: string, category: string) => boolean;
}

export const ResourceCategoryCard = ({ category, delay, isSaved, onToggleSave }: ResourceCategoryCardProps) => {
  const BookmarkButton = ({ name, url }: { name: string; url: string }) => {
    const saved = isSaved(name);
    return (
      <Button variant="ghost" size="icon"
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          if (onToggleSave(name, url, category.title)) toast.success(saved ? "Removed from saved" : "Saved to dashboard!");
        }}
        className="p-1.5 rounded-md hover:bg-sage/10 transition-colors flex-shrink-0"
        title={saved ? "Remove from saved" : "Save to dashboard"}
        aria-label={`${saved ? "Remove bookmark for" : "Bookmark"} ${name}`}
        aria-pressed={saved}
      >
        <Bookmark
          className={`w-4 h-4 transition-colors ${
            saved ? "fill-primary text-primary" : "text-muted-foreground hover:text-primary"
          }`}
        />
      </Button>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="card-elevated p-6"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-sage/15 flex items-center justify-center">
          <category.icon className="w-5 h-5 text-sage-dark" />
        </div>
        <h3 className="text-xl font-serif font-semibold">{category.title}</h3>
      </div>

      <div className="space-y-4">
        {category.resources.map((resource) => (
          <div
            key={resource.name}
            className="flex items-start gap-2 p-4 rounded-lg bg-background hover:bg-sage/5 border border-border/50 hover:border-sage/30 transition-all group"
          >
            <a
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-0"
            >
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="font-semibold text-foreground group-hover:text-sage-dark transition-colors">
                  {resource.name}
                </h4>
                {resource.tags && (
                  <div className="flex gap-1">
                    {resource.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="text-[10px] px-1.5 py-0.5 rounded-full bg-sage/10 text-sage-dark">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {resource.description}
              </p>
              {resource.eligibilityNote && (
                <p className="mt-1.5 text-xs text-muted-foreground">{resource.eligibilityNote}</p>
              )}
            </a>
            <div className="flex flex-col items-center gap-1 mt-1">
              <BookmarkButton name={resource.name} url={resource.url} />
              <Button variant="ghost" size="icon" aria-label={`Share ${resource.name}`} title={`Share ${resource.name}`} onClick={async () => {
                try { const result = await sharePublicResource(resource.name, resource.url); if (result === "copied") toast.success("Resource link copied"); }
                catch (e) { if (!(e instanceof DOMException && e.name === "AbortError")) toast.error("Couldn't share this resource. Please try again."); }
              }}><Share2 /></Button>
              <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-sage-dark transition-colors flex-shrink-0" />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

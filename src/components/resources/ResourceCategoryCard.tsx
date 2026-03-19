import { motion } from "framer-motion";
import { ExternalLink, Copy } from "lucide-react";
import { toast } from "sonner";
import type { ResourceCategory } from "./resourceData";

interface ResourceCategoryCardProps {
  category: ResourceCategory;
  delay: number;
}

export const ResourceCategoryCard = ({ category, delay }: ResourceCategoryCardProps) => {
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
        {category.resources.map((resource) =>
          resource.copyOnly ? (
            <div
              key={resource.name}
              className="block p-4 rounded-lg bg-background border border-border/50"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-foreground">{resource.name}</h4>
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
                  <p className="mt-1 text-sm text-muted-foreground">{resource.description}</p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    If this opens a blocked page in preview, copy the URL and open it directly in your browser.
                  </p>
                </div>
                <Copy className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-1" />
              </div>
              <div className="mt-3 flex items-center gap-4">
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(resource.url);
                      toast.success("URL copied!");
                    } catch {
                      toast.error("Copy failed. Please copy the URL shown below.");
                    }
                  }}
                  className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                >
                  Copy URL
                </button>
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-sage-dark hover:text-sage-dark/80 transition-colors"
                >
                  Try opening →
                </a>
              </div>
              <p className="mt-2 text-xs text-muted-foreground break-all">{resource.url}</p>
            </div>
          ) : (
            <a
              key={resource.name}
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-4 rounded-lg bg-background hover:bg-sage/5 border border-border/50 hover:border-sage/30 transition-all group"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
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
                </div>
                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-sage-dark transition-colors flex-shrink-0 mt-1" />
              </div>
            </a>
          )
        )}
      </div>
    </motion.div>
  );
};

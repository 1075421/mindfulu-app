import { motion } from "framer-motion";
import { X } from "lucide-react";

interface ResourceTagFilterProps {
  tags: readonly string[];
  activeTags: string[];
  onToggle: (tag: string) => void;
  onClear: () => void;
}

export const ResourceTagFilter = ({ tags, activeTags, onToggle, onClear }: ResourceTagFilterProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="flex flex-wrap items-center justify-center gap-2 mb-10"
    >
      {tags.map((tag) => {
        const isActive = activeTags.includes(tag);
        return (
          <button
            key={tag}
            onClick={() => onToggle(tag)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border ${
              isActive
                ? "bg-sage text-primary-foreground border-sage shadow-sm"
                : "bg-background text-muted-foreground border-border/50 hover:border-sage/40 hover:text-foreground"
            }`}
          >
            {tag}
          </button>
        );
      })}
      {activeTags.length > 0 && (
        <button
          onClick={onClear}
          className="px-3 py-1.5 rounded-full text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors flex items-center gap-1"
        >
          <X className="w-3 h-3" />
          Clear
        </button>
      )}
    </motion.div>
  );
};

import { useState, useRef, useEffect } from "react";
import { Search, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export const SearchBar = ({ value, onChange }: SearchBarProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "/" && !["INPUT", "TEXTAREA"].includes((e.target as HTMLElement).tagName)) {
        e.preventDefault();
        inputRef.current?.focus();
      }
      if (e.key === "Escape") {
        inputRef.current?.blur();
        onChange("");
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onChange]);

  return (
    <div className="relative max-w-xl mx-auto">
      <div
        className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-200 bg-card ${
          isFocused
            ? "border-primary shadow-[0_0_0_3px_hsl(var(--primary)/0.1)]"
            : "border-border hover:border-primary/40"
        }`}
      >
        <Search className="w-4 h-4 text-muted-foreground flex-shrink-0" />
        <input
          ref={inputRef}
          type="text"
          aria-label="Search resources, videos, and tips"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Search resources, videos, and tips..."
          className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
        />
        <AnimatePresence>
          {value && (
            <Button
              asChild
              variant="ghost"
              size="icon"
              aria-label="Clear search"
              className="h-7 w-7 flex-shrink-0"
            >
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => {
                onChange("");
                inputRef.current?.focus();
              }}
            >
              <X className="w-3.5 h-3.5 text-muted-foreground" />
            </motion.button>
            </Button>
          )}
        </AnimatePresence>
        {!value && !isFocused && (
          <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground bg-muted rounded border border-border">
            /
          </kbd>
        )}
      </div>
      <AnimatePresence>
        {value && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="text-xs text-muted-foreground mt-2 text-center"
          >
            Filtering resources, videos & tips for "<span className="font-medium text-foreground">{value}</span>"
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};

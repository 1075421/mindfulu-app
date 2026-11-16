import { AGE_ELIGIBILITY_NOTICE } from "@/components/StudentSafetyNotice";
import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft, Bookmark, ExternalLink, Search, X, SlidersHorizontal,
  Clock, ArrowUpDown, Trash2,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useSavedResources, type SavedResource } from "@/hooks/use-saved-resources";
import { Card } from "@/components/ui/card";
import { resourceCategories } from "@/components/resources/resourceData";

type SortOption = "newest" | "oldest" | "name";

const SavedResources = () => {
  const { saved, toggle, isSaved } = useSavedResources();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [sort, setSort] = useState<SortOption>("newest");

  const categories = [...new Set(saved.map((r) => r.category))];

  const query = search.toLowerCase().trim();
  const filtered = saved
    .filter((r) => {
      const matchesSearch =
        !query ||
        r.name.toLowerCase().includes(query) ||
        r.category.toLowerCase().includes(query);
      const matchesCategory = !activeCategory || r.category === activeCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sort === "newest") return b.savedAt - a.savedAt;
      if (sort === "oldest") return a.savedAt - b.savedAt;
      return a.name.localeCompare(b.name);
    });

  // Get extra details (description, tags) from resourceData
  const getResourceDetails = (name: string) => {
    for (const cat of resourceCategories) {
      const found = cat.resources.find((r) => r.name === name);
      if (found) return found;
    }
    return null;
  };

  const formatDate = (ts: number) =>
    new Date(ts).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Saved Resources — MindfulU</title>
        <meta name="description" content="Your bookmarked mental health and wellness resources, searchable and filterable in one place." />
        <link rel="canonical" href="https://mindfulu-app.lovable.app/saved" />
        <meta property="og:title" content="Saved Resources — MindfulU" />
        <meta property="og:description" content="Your bookmarked wellness resources, all in one place." />
        <meta property="og:url" content="https://mindfulu-app.lovable.app/saved" />
      </Helmet>
      <header className="standalone-header border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex flex-wrap items-center gap-4">
          <Link
            to="/"
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to site
          </Link>
          <div className="flex items-center gap-2 ml-auto">
            <Bookmark className="w-5 h-5 text-primary" />
            <h1 className="text-lg font-serif font-semibold text-foreground">
              Saved Resources
            </h1>
            {saved.length > 0 && (
              <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-medium">
                {saved.length}
              </span>
            )}
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 sm:py-12 max-w-4xl">
        <p className="text-xs text-muted-foreground mb-4">{AGE_ELIGIBILITY_NOTICE}</p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-foreground mb-2">
            Your Bookmarked Resources
          </h2>
          <p className="text-muted-foreground">
            All your saved resources in one place — search, filter, and access them anytime.
          </p>
        </motion.div>

        {saved.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mb-6 space-y-4"
          >
            {/* Search */}
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-border bg-card hover:border-primary/40 transition-colors">
              <Search className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search saved resources..."
                className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="p-1 rounded-md hover:bg-muted transition-colors"
                >
                  <X className="w-3.5 h-3.5 text-muted-foreground" />
                </button>
              )}
            </div>

            {/* Filters & Sort Row */}
            <div className="flex flex-wrap items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
              <button
                onClick={() => setActiveCategory(null)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  !activeCategory
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() =>
                    setActiveCategory(activeCategory === cat ? null : cat)
                  }
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    activeCategory === cat
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              ))}

              <div className="ml-auto flex items-center gap-1.5">
                <ArrowUpDown className="w-3.5 h-3.5 text-muted-foreground" />
                <label htmlFor="saved-sort" className="sr-only">Sort saved resources</label>
                <select
                  id="saved-sort"
                  aria-label="Sort saved resources"
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortOption)}
                  className="text-xs bg-transparent text-muted-foreground border-none outline-none cursor-pointer"
                >
                  <option value="newest">Newest first</option>
                  <option value="oldest">Oldest first</option>
                  <option value="name">A → Z</option>
                </select>
              </div>
            </div>
          </motion.div>
        )}

        {/* Resource Cards */}
        <AnimatePresence mode="popLayout">
          {filtered.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {filtered.map((resource, i) => {
                const details = getResourceDetails(resource.name);
                return (
                  <motion.div
                    key={resource.name}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                  >
                    <Card className="p-5 bg-card border-border hover:shadow-md hover:border-primary/20 transition-all group h-full flex flex-col">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <Bookmark className="w-4 h-4 fill-primary text-primary flex-shrink-0" />
                          <h3 className="font-serif font-semibold text-foreground text-sm sm:text-base truncate group-hover:text-primary transition-colors">
                            {resource.name}
                          </h3>
                        </div>
                        <button
                          onClick={() =>
                            toggle(resource.name, resource.url, resource.category)
                          }
                          className="p-1.5 rounded-md hover:bg-destructive/10 transition-colors flex-shrink-0"
                          aria-label={`Remove ${resource.name} from saved`}
                          title="Remove from saved"
                        >
                          <Trash2 className="w-4 h-4 text-muted-foreground hover:text-destructive transition-colors" />
                        </button>
                      </div>

                      {details?.description && (
                        <p className="text-xs sm:text-sm text-muted-foreground mb-3 line-clamp-2 flex-1">
                          {details.description}
                        </p>
                      )}

                      {details?.tags && details.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {details.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 bg-secondary text-muted-foreground rounded text-[10px] font-medium"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="flex items-center justify-between mt-auto pt-2 border-t border-border/50">
                        <div className="flex items-center gap-1.5 text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          <span className="text-[10px]">
                            Saved {formatDate(resource.savedAt)}
                          </span>
                        </div>
                        <a
                          href={resource.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-xs text-primary hover:text-primary/80 font-medium transition-colors"
                        >
                          Visit
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>

                      <p className="text-[10px] text-muted-foreground/60 mt-1">
                        {resource.category}
                      </p>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : saved.length > 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <Search className="w-10 h-10 text-muted-foreground/40 mx-auto mb-4" />
              <p className="text-muted-foreground">
                No saved resources match your filters.
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory(null);
                }}
                className="mt-3 text-sm text-primary hover:underline"
              >
                Clear filters
              </button>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center py-20"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <Bookmark className="w-8 h-8 text-primary/50" />
              </div>
              <h3 className="text-xl font-serif font-semibold text-foreground mb-2">
                No saved resources yet
              </h3>
              <p className="text-muted-foreground max-w-md mx-auto mb-6">
                Browse the resources section on the main page and click the bookmark icon to save resources for quick access.
              </p>
              <Link
                to="/resources"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                Browse Resources
              </Link>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="text-xs text-muted-foreground text-center mt-12">
          Your bookmarks stay in this browser or installed app. Opening a resource contacts its external provider. <Link to="/privacy" className="text-primary underline">Privacy</Link>
        </p>
      </main>
    </div>
  );
};

export default SavedResources;

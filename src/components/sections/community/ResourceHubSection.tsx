import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Brain, Sparkles, BookOpen, ExternalLink, Lightbulb, Search } from "lucide-react";

type Resource = { name: string; description: string; url: string };
type Category = { title: string; icon: typeof Brain; blurb: string; guidance: string; resources: Resource[] };

const categories: Category[] = [
  {
    title: "Mental Health Support for Students",
    icon: Brain,
    blurb: "Trusted organizations that focus on student and young-adult mental health.",
    guidance: "Start with JED for campus-focused tools, Active Minds for peer-led events, or the Steve Fund for culturally specific support.",
    resources: [
      {
        name: "The JED Foundation",
        description: "Emotional health and suicide prevention for teens and young adults.",
        url: "https://jedfoundation.org/",
      },
      {
        name: "Active Minds",
        description: "Student-led mental health awareness across hundreds of campuses.",
        url: "https://www.activeminds.org/",
      },
      {
        name: "The Steve Fund",
        description: "Mental health and emotional well-being of students of color.",
        url: "https://www.stevefund.org/",
      },
    ],
  },
  {
    title: "Neurodiversity & Autism Support",
    icon: Sparkles,
    blurb: "Resources written by and for neurodivergent students and allies.",
    guidance: "Understood.org covers ADHD and dyslexia; ASAN is autistic-led advocacy; Embrace Autism offers research-based self-exploration.",
    resources: [
      {
        name: "Autistic Self Advocacy Network",
        description: "Run by and for autistic people — advocacy, policy, and community.",
        url: "https://autisticadvocacy.org/",
      },
      {
        name: "Understood.org",
        description: "Practical guides on ADHD, dyslexia, autism, and learning differences.",
        url: "https://www.understood.org/",
      },
      {
        name: "Embrace Autism",
        description: "Clear, research-backed educational content about autism.",
        url: "https://embrace-autism.com/",
      },
    ],
  },
  {
    title: "Stress, Anxiety & Academic Pressure",
    icon: BookOpen,
    blurb: "Help for the everyday weight of deadlines, exams, and burnout.",
    guidance: "Try the UNC Learning Center for study skills, ADAA for anxiety information, and GGIE for quick, research-backed wellbeing practices.",
    resources: [
      {
        name: "Anxiety & Depression Association of America",
        description: "Education, self-help tools, and a therapist directory.",
        url: "https://adaa.org/",
      },
      {
        name: "UNC Learning Center",
        description: "Free guides on time management, focus, and academic stress.",
        url: "https://learningcenter.unc.edu/tips-and-tools/",
      },
      {
        name: "Greater Good in Education",
        description: "Berkeley's research-backed practices for student wellbeing.",
        url: "https://ggie.berkeley.edu/",
      },
    ],
  },
];

export const ResourceHubSection = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const query = searchQuery.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    if (!query) return categories;
    return categories
      .map((cat) => {
        const categoryMatches =
          cat.title.toLowerCase().includes(query) ||
          cat.blurb.toLowerCase().includes(query) ||
          cat.guidance.toLowerCase().includes(query);
        const resources = categoryMatches
          ? cat.resources
          : cat.resources.filter(
              (r) =>
                r.name.toLowerCase().includes(query) ||
                r.description.toLowerCase().includes(query)
            );
        return { ...cat, resources };
      })
      .filter((cat) => cat.resources.length > 0);
  }, [query]);

  const hasResults = filteredCategories.length > 0;

  return (
    <section id="resource-hub" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 max-w-2xl mx-auto"
        >
          <span className="section-badge">Resource Hub</span>
          <h2 className="mt-6 text-3xl md:text-4xl font-serif font-semibold">
            Find support that fits you
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A curated set of trustworthy organizations covering mental health, neurodiversity,
            and academic pressure. All free to explore.
          </p>
        </motion.div>

        <div className="max-w-xl mx-auto mb-10">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search resources by keyword..."
              className="w-full pl-10 pr-10 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-sage/50 focus:border-sage/50 transition-all"
              aria-label="Search community resources"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Clear search"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {filteredCategories.map((cat, i) => (
            <motion.article
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-elevated p-6 flex flex-col"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-sage/15 flex items-center justify-center">
                  <cat.icon className="w-5 h-5 text-sage-dark" />
                </div>
                <h3 className="text-lg font-serif font-semibold leading-tight">{cat.title}</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-5">{cat.blurb}</p>
              <ul className="space-y-3">
                {cat.resources.map((r) => (
                  <li
                    key={r.name}
                    className="p-3 rounded-lg bg-background border border-border/50 hover:border-sage/30 transition-colors"
                  >
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-foreground group-hover:text-sage-dark transition-colors">
                          {r.name}
                        </p>
                        <p className="mt-0.5 text-sm text-muted-foreground">{r.description}</p>
                      </div>
                      <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-sage-dark flex-shrink-0 mt-1" />
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-5 flex items-start gap-2 text-sm text-muted-foreground">
                <Lightbulb className="w-4 h-4 text-sage-dark flex-shrink-0 mt-0.5" />
                <p>{cat.guidance}</p>
              </div>
            </motion.article>
          ))}
        </div>

        {!hasResults && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              No resources match "<strong className="text-foreground">{searchQuery}</strong>". Try a different keyword.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

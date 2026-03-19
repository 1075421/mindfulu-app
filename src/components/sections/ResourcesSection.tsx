import { motion } from "framer-motion";
import { Brain, MessageCircle, Sparkles, Bot, ExternalLink, Phone, Copy } from "lucide-react";
import { toast } from "sonner";

const resourceCategories = [
  {
    title: "Mental Health",
    icon: Brain,
    resources: [
      {
        name: "National Institute of Mental Health",
        description: "Science-backed information on mental disorders, research, and treatment options.",
        url: "https://www.nimh.nih.gov/",
      },
      {
        name: "Mental Health America",
        description: "Resources for understanding mental health conditions and finding local support.",
        url: "https://www.mhanational.org/",
      },
      {
        name: "SAMHSA National Helpline",
        description: "24/7 free, confidential helpline for mental health and substance abuse.",
        url: "https://www.samhsa.gov/find-help/national-helpline",
      },
    ],
  },
  {
    title: "Communication",
    icon: MessageCircle,
    resources: [
      {
        name: "HelpGuide - Communication Skills",
        description: "Tips for improving communication in relationships and reducing conflict.",
        url: "https://www.helpguide.org/articles/relationships-communication/effective-communication.htm",
      },
      {
        name: "Verywell Mind",
        description: "Expert advice on improving mental wellness and interpersonal skills.",
        url: "https://www.verywellmind.com/",
      },
      {
        name: "Psychology Today",
        description: "Articles on social skills, therapy resources, and finding mental health professionals.",
        url: "https://www.psychologytoday.com/",
      },
    ],
  },
  {
    title: "Motivation",
    icon: Sparkles,
    resources: [
      {
        name: "Headspace",
        description: "Guided meditation and mindfulness exercises for focus and motivation.",
        url: "https://www.headspace.com/",
      },
      {
        name: "TED Talks - Motivation",
        description: "Inspiring talks from experts on motivation, productivity, and personal growth.",
        url: "https://www.ted.com/topics/motivation",
      },
      {
        name: "Mindful.org",
        description: "Practical guides for mindfulness, stress reduction, and staying motivated.",
        url: "https://www.mindful.org/",
      },
    ],
  },
  {
    title: "AI Support",
    icon: Bot,
    resources: [
      {
        name: "Woebot",
        description: "AI-powered mental health companion using cognitive behavioral therapy techniques.",
        url: "https://woebothealth.com/",
      },
      {
        name: "Wysa",
        description: "Emotionally intelligent AI chatbot for anxiety, stress, and emotional support.",
        url: "https://www.wysa.io/",
      },
      {
        name: "ChatGPT",
        description: "General AI assistant that can help brainstorm solutions and provide information.",
        url: "https://chatgpt.com/",
        copyOnly: true,
      },
    ],
  },
];

export const ResourcesSection = () => {
  return (
    <section id="resources" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="section-badge">Resources</span>
          <h2 className="mt-6 text-3xl md:text-4xl font-serif font-semibold">
            Helpful Resources & Links
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Curated collection of trusted websites and tools to support your mental health journey.
          </p>
        </motion.div>

        {/* Resource Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {resourceCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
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
                          <h4 className="font-semibold text-foreground">{resource.name}</h4>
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
                              toast.success("ChatGPT URL copied.");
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
                          <h4 className="font-semibold text-foreground group-hover:text-sage-dark transition-colors">
                            {resource.name}
                          </h4>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {resource.description}
                          </p>
                        </div>
                        <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-sage-dark transition-colors flex-shrink-0 mt-1" />
                      </div>
                    </a>
                  ),
                )}
              </div>
            </motion.div>
          ))}
        </div>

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

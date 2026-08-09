import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Wind, Video, BookOpen, Lightbulb, LayoutDashboard, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const tools = [
  {
    icon: Wind,
    title: "Wellness Activities",
    description: "Guided box breathing, 5-4-3-2-1 grounding, and a private journal.",
    action: "Start a practice",
    href: "#wellness",
  },
  {
    icon: BookOpen,
    title: "Mental Health Resources",
    description: "Trusted organizations, hotlines, and tools — searchable and savable.",
    action: "Browse resources",
    href: "#resources",
  },
  {
    icon: Video,
    title: "Educational Videos",
    description: "Short, student-friendly videos on stress, anxiety, and support.",
    action: "Watch videos",
    href: "#videos",
  },
  {
    icon: Lightbulb,
    title: "Mental Health Tips",
    description: "Practical everyday habits for stress, focus, and communication.",
    action: "Read tips",
    href: "#tips",
  },
  {
    icon: LayoutDashboard,
    title: "Your Dashboard",
    description: "Track your mood over time and revisit journal entries privately.",
    action: "Open dashboard",
    to: "/dashboard",
  },
  {
    icon: Users,
    title: "Community & Support",
    description: "Neurodiversity support, accessibility tools, and awareness.",
    action: "Visit community",
    to: "/community",
  },
];

export const ToolsSection = () => {
  return (
    <section id="tools" className="py-16 sm:py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="section-badge">Start here</span>
          <h2 className="mt-5 text-2xl sm:text-3xl md:text-4xl font-serif font-semibold">
            What you can do on MindfulU
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground">
            Everything is free, private, and made for students.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {tools.map((tool, i) => (
            <motion.div
              key={tool.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="h-full rounded-2xl border border-border/60 bg-card p-6 flex flex-col hover:shadow-lg hover:-translate-y-0.5 transition-all"
            >
              <div className="w-11 h-11 rounded-xl bg-sage/15 flex items-center justify-center">
                <tool.icon className="w-5 h-5 text-sage" />
              </div>
              <h3 className="mt-4 text-lg font-serif font-semibold">{tool.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground flex-1">{tool.description}</p>
              <Button variant="ghost" asChild className="mt-4 self-start px-0 hover:bg-transparent text-sage">
                {tool.to ? (
                  <Link to={tool.to}>{tool.action} →</Link>
                ) : (
                  <a href={tool.href}>{tool.action} →</a>
                )}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

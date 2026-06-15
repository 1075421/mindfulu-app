import { motion } from "framer-motion";
import { AccessibilityControls } from "@/components/AccessibilityControls";
import { MousePointer2, Keyboard, Eye, Layout } from "lucide-react";

const notes = [
  {
    icon: Layout,
    title: "Simple, clean navigation",
    body: "Predictable headers, clear sections, and a single primary action per screen so nothing feels overwhelming.",
  },
  {
    icon: Keyboard,
    title: "Keyboard friendly",
    body: "Every interactive element is reachable with Tab and activates with Enter or Space.",
  },
  {
    icon: Eye,
    title: "High contrast colors",
    body: "Text and UI meet WCAG AA contrast in both light and dark modes.",
  },
  {
    icon: MousePointer2,
    title: "Comfortable tap targets",
    body: "Buttons and links are sized for thumbs on mobile, not just precise mouse clicks.",
  },
];

export const AccessibilitySection = () => {
  return (
    <section id="accessibility" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 max-w-2xl mx-auto"
        >
          <span className="section-badge">Accessibility</span>
          <h2 className="mt-6 text-3xl md:text-4xl font-serif font-semibold">
            Built to work the way you do
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Adjust how MindfulU looks and moves. Your settings stay on your device — nothing
            is sent anywhere.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <AccessibilityControls />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {notes.map((n, i) => (
              <motion.div
                key={n.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="p-5 rounded-xl border border-border/50 bg-background"
              >
                <div className="w-9 h-9 rounded-lg bg-sage/15 flex items-center justify-center mb-3">
                  <n.icon className="w-4 h-4 text-sage-dark" />
                </div>
                <p className="font-semibold text-foreground">{n.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{n.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

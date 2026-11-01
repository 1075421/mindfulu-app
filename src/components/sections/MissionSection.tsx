import { motion } from "framer-motion";
import { Heart, ShieldCheck, Accessibility } from "lucide-react";

const pillars = [
  { icon: Accessibility, title: "Accessible", text: "Text scaling, readable fonts, and reduced motion built in." },
  { icon: ShieldCheck, title: "Private", text: "Your moods and journal entries stay on your device." },
  { icon: Heart, title: "Student-first", text: "Written for the pressures of student life, not clinical jargon." },
];

export const MissionSection = () => {
  return (
    <section id="about" className="py-16 sm:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="section-badge">Our mission</span>
            <h2 className="mt-5 text-2xl sm:text-3xl md:text-4xl font-serif font-semibold">
              Why MindfulU exists
            </h2>
            <p className="mt-4 text-sm sm:text-base text-muted-foreground">
              Mental health information is often hard to find, hard to read, or hidden behind a cost.
              MindfulU brings awareness, wellness practices, and trusted resources into one calm,
              free place — so students can get support the moment they need it.
            </p>
          </motion.div>

          <div className="grid gap-4">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex gap-4 rounded-2xl border border-border/60 bg-card p-5"
              >
                <div className="w-10 h-10 shrink-0 rounded-xl bg-gold/15 flex items-center justify-center">
                  <p.icon className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

import { motion } from "framer-motion";
import { Ear, MessageSquareHeart, LifeBuoy } from "lucide-react";

const supportTips = [
  {
    icon: Ear,
    title: "Listen without fixing",
    body: "Sometimes a friend doesn't need answers — they need to feel heard. Ask, then listen.",
  },
  {
    icon: MessageSquareHeart,
    title: "Use respectful language",
    body: "Follow the words people use for themselves. Avoid labels like 'crazy' or 'suffers from'.",
  },
  {
    icon: LifeBuoy,
    title: "Know when to point to help",
    body: "You don't have to be the expert. Pointing someone to 988 or a counselor is enough.",
  },
];

export const AwarenessSection = () => {
  return (
    <section id="awareness" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 max-w-2xl mx-auto"
        >
          <span className="section-badge">Community Awareness</span>
          <h2 className="mt-6 text-3xl md:text-4xl font-serif font-semibold">
            Peer support changes everything
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="card-elevated p-6"
          >
            <h3 className="font-serif text-xl font-semibold mb-3">Why peer support matters</h3>
            <p className="text-muted-foreground leading-relaxed">
              Most students reach out to a friend before they ever reach out to a counselor.
              That makes everyday conversations one of the most powerful tools we have for
              reducing stigma around mental health.
            </p>
            <p className="text-muted-foreground leading-relaxed mt-3">
              You don't need a clinical background to make a difference. Showing up, asking
              honestly how someone is doing, and treating their answer with care is enough to
              help someone feel less alone.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="card-elevated p-6"
          >
            <h3 className="font-serif text-xl font-semibold mb-3">
              Neurodiversity & inclusion
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Neurodiversity is the simple idea that brains naturally work in different
              ways. Autism, ADHD, dyslexia, anxiety — these aren't problems to be fixed,
              they're part of the normal range of human experience.
            </p>
            <p className="text-muted-foreground leading-relaxed mt-3">
              Inclusion means designing classrooms, group chats, and clubs where different
              ways of thinking, focusing, and communicating are expected and welcomed — not
              treated as exceptions.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {supportTips.map((tip, i) => (
            <motion.div
              key={tip.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="p-5 rounded-xl border border-border/50 bg-background"
            >
              <div className="w-9 h-9 rounded-lg bg-sage/15 flex items-center justify-center mb-3">
                <tip.icon className="w-4 h-4 text-sage-dark" />
              </div>
              <p className="font-semibold text-foreground">{tip.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{tip.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

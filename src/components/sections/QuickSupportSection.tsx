import { motion } from "framer-motion";
import { Phone, MessageSquare, LifeBuoy } from "lucide-react";
import { Link } from "react-router-dom";
import { StudentSafetyNotice } from "@/components/StudentSafetyNotice";

const supports = [
  {
    icon: Phone,
    title: "988 Suicide & Crisis Lifeline",
    detail: "In the US, call or text 988 — free, confidential, 24/7.",
    href: "tel:988",
    cta: "Call 988",
  },
  {
    icon: MessageSquare,
    title: "Crisis Text Line",
    detail: "In the US, text HOME to 741741 for a trained volunteer Crisis Counselor — free, 24/7.",
    href: "sms:741741?body=HOME",
    cta: "Text 741741",
  },
  {
    icon: LifeBuoy,
    title: "Campus support",
    detail: "Find counseling and student services on your campus.",
    href: "/resources#campus",
    cta: "See campus help",
  },
];

export const QuickSupportSection = () => {
  return (
    <section id="support" className="py-16 sm:py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="section-badge">Need help now?</span>
          <h2 className="mt-5 text-2xl sm:text-3xl md:text-4xl font-serif font-semibold">
            Quick support
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground">
            If you or someone you know is struggling, reach out right away.
          </p>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {supports.map((s, i) => {
            const supportCard = (
              <>
                <div className="flex items-center gap-2 text-destructive">
                  <s.icon className="w-5 h-5" />
                  <span className="font-semibold text-sm">{s.cta}</span>
                </div>
                <h3 className="mt-3 font-serif text-lg font-semibold text-foreground">{s.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.detail}</p>
              </>
            );
            const animation = {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.4, delay: i * 0.06 },
              className: "rounded-2xl border border-destructive/20 bg-destructive/5 p-6 hover:shadow-md transition-all",
            };

            return s.href.startsWith("/") ? (
              <motion.div key={s.title} {...animation}>
                <Link to={s.href} className="block h-full">
                  {supportCard}
                </Link>
              </motion.div>
            ) : (
              <motion.a key={s.title} href={s.href} {...animation}>
                {supportCard}
              </motion.a>
            );
          })}
        </div>
        <div className="max-w-3xl mx-auto"><StudentSafetyNotice /></div>
      </div>
    </section>
  );
};

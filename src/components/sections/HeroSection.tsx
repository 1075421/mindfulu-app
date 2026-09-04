import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronDown, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { value: "1 in 5", label: "young adults face mental health challenges" },
  { value: "75%", label: "of mental illness begins by age 24" },
  { value: "50%", label: "see improvement with proper support" },
];

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

export const HeroSection = () => {
  return (
    <section id="home" className="wave-bg min-h-screen flex items-center justify-center pt-24 sm:pt-28 relative overflow-hidden">
      {/* Animated Wave Background Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-1/4 -left-1/4 w-3/4 h-3/4 rounded-full bg-sage/10 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-1/4 -right-1/4 w-2/3 h-2/3 rounded-full bg-gold/10 blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div {...fadeInUp} transition={{ duration: 0.5 }}>
            <span className="section-badge text-xs sm:text-sm">
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              Mental Health Awareness
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            {...fadeInUp}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-6 sm:mt-8 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-semibold leading-tight"
          >
            MindfulU — Your Mental Health{" "}
            <span className="text-gradient">Matters</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            {...fadeInUp}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto"
          >
            Free, accessible mental health awareness, wellness practices, and educational
            resources — made for students.
          </motion.p>

          {/* CTAs */}
          <motion.div
            {...fadeInUp}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-7 sm:mt-9 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center"
          >
            <Button variant="hero" asChild className="w-full sm:w-auto">
              <a href="#tools">Get Started</a>
            </Button>
            <Button variant="heroOutline" asChild className="w-full sm:w-auto">
              <Link to="/resources">Explore Resources</Link>
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            {...fadeInUp}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="mt-10 sm:mt-14 grid grid-cols-3 gap-4 sm:gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.value}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.45 + index * 0.1 }}
                className="text-center"
              >
                <div className="stat-number text-3xl sm:text-4xl md:text-5xl">{stat.value}</div>
                <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Quote */}
          <motion.blockquote
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="mt-8 sm:mt-10 max-w-xl mx-auto text-sm sm:text-base italic text-muted-foreground"
          >
            "It's okay to not be okay. What matters is that you reach out and take the first step."
          </motion.blockquote>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="mt-8 sm:mt-10 flex justify-center text-muted-foreground"
          >
            <motion.a
              href="#tools"
              aria-label="Scroll to explore MindfulU"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ChevronDown className="w-5 h-5" />
            </motion.a>
          </motion.div>
        </div>
      </div>

    </section>
  );
};

import { motion } from "framer-motion";
import { Zap, Heart, MessageSquare, Target, Focus } from "lucide-react";

const quickWins = [
  "Start each day with 3 things you're grateful for",
  "Spend 5 minutes journaling your thoughts",
  "Take 3 deep breaths before stressful situations",
];

const tipCategories = [
  {
    title: "Reducing Stress",
    icon: Heart,
    tips: [
      "Practice deep breathing: Try the 4-7-8 technique (inhale 4s, hold 7s, exhale 8s)",
      "Take regular breaks: Step away from work every 50-90 minutes",
      "Exercise regularly: Even a 20-minute walk can reduce stress hormones",
      "Limit caffeine and alcohol: Both can increase anxiety levels",
      "Maintain a sleep schedule: Aim for 7-9 hours of quality sleep",
    ],
  },
  {
    title: "Better Communication",
    icon: MessageSquare,
    tips: [
      "Listen actively: Focus on understanding, not just responding",
      'Use "I" statements: Express feelings without blame',
      "Ask open-ended questions: Encourage deeper conversations",
      "Practice empathy: Try to see things from others' perspectives",
      "Be present: Put away distractions during important conversations",
    ],
  },
  {
    title: "Staying Motivated",
    icon: Target,
    tips: [
      "Set SMART goals: Specific, Measurable, Achievable, Relevant, Time-bound",
      "Break big tasks into smaller ones: Celebrate small wins",
      'Find your "why": Connect tasks to your deeper purpose',
      "Create accountability: Share goals with a friend or mentor",
      "Visualize success: Imagine achieving your goals daily",
    ],
  },
  {
    title: "Improving Focus",
    icon: Focus,
    tips: [
      "Use the Pomodoro Technique: 25 minutes work, 5 minutes break",
      "Eliminate distractions: Turn off notifications during deep work",
      "Single-task: Focus on one thing at a time, avoid multitasking",
      "Create a dedicated workspace: Environment affects concentration",
      "Practice mindfulness: Regular meditation improves focus over time",
    ],
  },
];

interface TipsSectionProps {
  searchQuery?: string;
}

export const TipsSection = ({ searchQuery = "" }: TipsSectionProps) => {
  const query = searchQuery.toLowerCase().trim();

  const filteredCategories = query
    ? tipCategories
        .map((cat) => ({
          ...cat,
          tips: cat.tips.filter((tip) =>
            tip.toLowerCase().includes(query) ||
            cat.title.toLowerCase().includes(query)
          ),
        }))
        .filter((cat) => cat.tips.length > 0)
    : tipCategories;

  const filteredQuickWins = query
    ? quickWins.filter((w) => w.toLowerCase().includes(query))
    : quickWins;

  return (
    <section id="tips" className="py-16 sm:py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-16"
        >
          <span className="section-badge">Advice</span>
          <h2 className="mt-6 text-2xl sm:text-3xl md:text-4xl font-serif font-semibold">
            Tips & Actionable Advice
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Practical strategies you can start using today to improve your mental well-being.
          </p>
        </motion.div>

        {/* Quick Wins */}
        {filteredQuickWins.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-8 sm:mb-12"
          >
            <div className="card-elevated p-4 sm:p-6 bg-gradient-to-r from-gold/10 to-sage/10">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-5 h-5 text-gold" />
                <h3 className="text-base sm:text-lg font-serif font-semibold">Quick Wins to Start Today</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                {filteredQuickWins.map((win, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 bg-background/60 rounded-lg"
                  >
                    <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-bold text-gold-light">✓</span>
                    </div>
                    <p className="text-xs sm:text-sm text-foreground">{win}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Tip Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8">
          {filteredCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 + categoryIndex * 0.1 }}
              className="card-elevated p-4 sm:p-6"
            >
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-sage/15 flex items-center justify-center">
                  <category.icon className="w-4 h-4 sm:w-5 sm:h-5 text-sage-dark" />
                </div>
                <h3 className="text-lg sm:text-xl font-serif font-semibold">{category.title}</h3>
              </div>

              <ol className="space-y-2.5 sm:space-y-3">
                {category.tips.map((tip, tipIndex) => (
                  <li key={tipIndex} className="flex gap-2.5 sm:gap-3">
                    <span className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-sage/15 flex items-center justify-center text-[10px] sm:text-xs font-semibold text-sage-dark">
                      {tipIndex + 1}
                    </span>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{tip}</p>
                  </li>
                ))}
              </ol>
            </motion.div>
          ))}
        </div>

        <p className="mt-10 text-center text-xs sm:text-sm text-muted-foreground max-w-2xl mx-auto">
          General tips written by the MindfulU student team, drawing on information from{" "}
          <a href="https://www.nimh.nih.gov/health/topics/caring-for-your-mental-health" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">NIMH</a>{" "}
          and the{" "}
          <a href="https://www.apa.org/topics/stress" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">American Psychological Association</a>. Not reviewed by a clinician and not medical advice.
        </p>

        {filteredCategories.length === 0 && filteredQuickWins.length === 0 && (
          <p className="text-center text-muted-foreground mt-12">
            No tips match your search.
          </p>
        )}
      </div>
    </section>
  );
};

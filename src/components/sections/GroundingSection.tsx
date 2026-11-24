import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, Hand, Ear, Wind, Coffee, Play, RotateCcw, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const STEPS = [
  { count: 5, sense: "See", icon: Eye, prompt: "Name 5 things you can see around you", duration: 12 },
  { count: 4, sense: "Touch", icon: Hand, prompt: "Name 4 things you can physically feel", duration: 12 },
  { count: 3, sense: "Hear", icon: Ear, prompt: "Name 3 things you can hear right now", duration: 12 },
  { count: 2, sense: "Smell", icon: Wind, prompt: "Name 2 things you can smell", duration: 12 },
  { count: 1, sense: "Taste", icon: Coffee, prompt: "Name 1 thing you can taste", duration: 12 },
];

export const GroundingSection = () => {
  const [isActive, setIsActive] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (!isActive || completed) return;
    if (timeLeft <= 0) {
      if (currentStep < STEPS.length - 1) {
        setCurrentStep((s) => s + 1);
        setTimeLeft(STEPS[currentStep + 1].duration);
      } else {
        setCompleted(true);
        setIsActive(false);
      }
      return;
    }
    const timer = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [isActive, timeLeft, currentStep, completed]);

  const start = useCallback(() => {
    setIsActive(true);
    setCurrentStep(0);
    setTimeLeft(STEPS[0].duration);
    setCompleted(false);
  }, []);

  const reset = useCallback(() => {
    setIsActive(false);
    setCurrentStep(0);
    setTimeLeft(0);
    setCompleted(false);
  }, []);

  const step = STEPS[currentStep];
  const progress = isActive ? ((step.duration - timeLeft) / step.duration) * 100 : 0;

  return (
    <section id="grounding" className="py-16 sm:py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8 sm:mb-12"
        >
          <span className="section-badge">
            <Eye className="w-4 h-4" />
            Grounding Tool
          </span>
          <h2 className="mt-6 text-2xl sm:text-3xl md:text-4xl font-serif font-semibold">
            5-4-3-2-1 Grounding Exercise
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            A one-minute sensory exercise to bring you back to the present moment.
            Focus on each sense, one step at a time.
          </p>
          <p className="mt-2 text-xs sm:text-sm text-muted-foreground max-w-2xl mx-auto">
            5-4-3-2-1 grounding is a widely used relaxation technique, described here in our own words. For more general self-care ideas, see{" "}
            <a href="https://www.nhs.uk/every-mind-matters/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">NHS Every Mind Matters</a>.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-lg mx-auto"
        >
          <div className="card-elevated p-6 sm:p-8 md:p-12 flex flex-col items-center">
            {/* Step indicators */}
            <div className="flex items-center gap-1.5 sm:gap-2 mb-6 sm:mb-8">
              {STEPS.map((s, i) => {
                const Icon = s.icon;
                const isDone = completed || (isActive && i < currentStep);
                const isCurrent = isActive && i === currentStep;
                return (
                  <motion.div
                    key={i}
                    className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-sm font-semibold border-2 transition-colors duration-300 ${
                      isDone
                        ? "bg-primary border-primary text-primary-foreground"
                        : isCurrent
                        ? "border-primary text-primary bg-primary/10"
                        : "border-border text-muted-foreground"
                    }`}
                    animate={isCurrent ? { scale: [1, 1.1, 1] } : {}}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    {isDone ? <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
                  </motion.div>
                );
              })}
            </div>

            {/* Main display */}
            <AnimatePresence mode="wait">
              {!isActive && !completed && (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-center mb-6 sm:mb-8"
                >
                  <p className="text-4xl sm:text-5xl font-serif font-bold text-primary mb-2">5-4-3-2-1</p>
                  <p className="text-sm sm:text-base text-muted-foreground">Tap start to begin the exercise</p>
                </motion.div>
              )}

              {isActive && !completed && (
                <motion.div
                  key={`step-${currentStep}`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="text-center mb-6 sm:mb-8 w-full"
                >
                  <motion.div
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3 sm:mb-4"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <step.icon className="w-7 h-7 sm:w-8 sm:h-8 text-primary" />
                  </motion.div>
                  <p className="text-3xl sm:text-4xl font-serif font-bold text-primary mb-1">{step.count}</p>
                  <p className="text-base sm:text-lg font-serif font-semibold text-foreground mb-2">
                    Things You Can {step.sense}
                  </p>
                  <p className="text-muted-foreground text-xs sm:text-sm mb-4">{step.prompt}</p>

                  {/* Timer bar */}
                  <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
                    <motion.div
                      className="h-full bg-primary rounded-full"
                      initial={{ width: "0%" }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">{timeLeft}s remaining</p>
                </motion.div>
              )}

              {completed && (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center mb-6 sm:mb-8"
                >
                  <motion.div
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-primary/15 flex items-center justify-center mx-auto mb-3 sm:mb-4"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", damping: 10 }}
                  >
                    <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10 text-primary" />
                  </motion.div>
                  <p className="text-xl sm:text-2xl font-serif font-semibold text-foreground mb-2">
                    You're grounded ✨
                  </p>
                  <p className="text-muted-foreground text-xs sm:text-sm">
                    Great job. Take a deep breath and carry this calm with you.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Controls */}
            <div className="flex items-center gap-3">
              {!isActive && !completed && (
                <Button variant="hero" size="lg" onClick={start} className="gap-2">
                  <Play className="w-4 h-4" /> Start
                </Button>
              )}
              {(isActive || completed) && (
                <Button variant="outline" size="lg" onClick={reset} className="gap-2">
                  <RotateCcw className="w-4 h-4" /> {completed ? "Try Again" : "Reset"}
                </Button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wind, Play, Pause, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

const PHASES = [
  { label: "Breathe In", duration: 4, scale: 1.6 },
  { label: "Hold", duration: 4, scale: 1.6 },
  { label: "Breathe Out", duration: 4, scale: 1 },
  { label: "Hold", duration: 4, scale: 1 },
];

const TOTAL_CYCLE = PHASES.reduce((sum, p) => sum + p.duration, 0);

export const BreathingSection = () => {
  const [isActive, setIsActive] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [cycles, setCycles] = useState(0);

  useEffect(() => {
    if (!isActive) return;
    const interval = setInterval(() => {
      setElapsed((prev) => {
        const next = prev + 0.05;
        if (next >= TOTAL_CYCLE) {
          setCycles((c) => c + 1);
          return 0;
        }
        return next;
      });
    }, 50);
    return () => clearInterval(interval);
  }, [isActive]);

  const getCurrentPhase = useCallback(() => {
    let accumulated = 0;
    for (let i = 0; i < PHASES.length; i++) {
      accumulated += PHASES[i].duration;
      if (elapsed < accumulated) {
        const phaseElapsed = elapsed - (accumulated - PHASES[i].duration);
        const progress = phaseElapsed / PHASES[i].duration;
        return { ...PHASES[i], index: i, progress, remaining: Math.ceil(PHASES[i].duration - phaseElapsed) };
      }
    }
    return { ...PHASES[0], index: 0, progress: 0, remaining: PHASES[0].duration };
  }, [elapsed]);

  const phase = getCurrentPhase();

  const getScale = () => {
    if (!isActive && elapsed === 0) return 1;
    const prev = phase.index === 0 ? PHASES[3] : PHASES[phase.index - 1];
    const fromScale = prev.scale;
    const toScale = PHASES[phase.index].scale;
    return fromScale + (toScale - fromScale) * phase.progress;
  };

  const reset = () => {
    setIsActive(false);
    setElapsed(0);
    setCycles(0);
  };

  return (
    <section id="breathing" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="section-badge">
            <Wind className="w-4 h-4" />
            Wellness Tool
          </span>
          <h2 className="mt-6 text-3xl md:text-4xl font-serif font-semibold">
            Box Breathing Exercise
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            A simple technique used by Navy SEALs and therapists to calm anxiety and improve focus. 
            Follow the circle — 4 seconds each: inhale, hold, exhale, hold.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-lg mx-auto"
        >
          <div className="card-elevated p-8 md:p-12 flex flex-col items-center">
            {/* Breathing circle */}
            <div className="relative w-48 h-48 md:w-56 md:h-56 flex items-center justify-center mb-8">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border-2 border-sage/20" />
              
              {/* Animated circle */}
              <motion.div
                className="rounded-full flex items-center justify-center"
                style={{
                  width: "80px",
                  height: "80px",
                  background: `radial-gradient(circle, hsl(var(--sage-light) / 0.6) 0%, hsl(var(--sage) / 0.3) 100%)`,
                  boxShadow: isActive ? `0 0 60px hsl(var(--sage) / 0.3)` : `0 0 20px hsl(var(--sage) / 0.1)`,
                }}
                animate={{ scale: getScale() }}
                transition={{ duration: 0.05, ease: "linear" }}
              />

              {/* Phase label */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={isActive ? phase.label + phase.index : "ready"}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
                >
                  <span className="text-lg font-serif font-semibold text-foreground">
                    {isActive ? phase.label : "Ready?"}
                  </span>
                  {isActive && (
                    <span className="text-3xl font-serif font-bold text-sage-dark mt-1">
                      {phase.remaining}
                    </span>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-3">
              <Button
                variant="hero"
                size="lg"
                onClick={() => setIsActive(!isActive)}
                className="gap-2"
              >
                {isActive ? (
                  <>
                    <Pause className="w-4 h-4" /> Pause
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" /> {elapsed > 0 ? "Resume" : "Start"}
                  </>
                )}
              </Button>
              {(isActive || elapsed > 0) && (
                <Button variant="outline" size="lg" onClick={reset}>
                  <RotateCcw className="w-4 h-4" />
                </Button>
              )}
            </div>

            {/* Cycle counter */}
            {cycles > 0 && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-4 text-sm text-muted-foreground"
              >
                {cycles} cycle{cycles !== 1 ? "s" : ""} completed ✨
              </motion.p>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";
import { moods, saveMoodEntry, getTodayMood, type MoodEntry } from "@/hooks/use-mood";
import { STORAGE_ERROR } from "@/lib/wellness-storage";
import { toast } from "@/hooks/use-toast";
import { MOOD_PRIVACY_NOTICE } from "@/lib/wellness-privacy";
import { StudentSafetyNotice } from "@/components/StudentSafetyNotice";

export const MoodCheckIn = () => {
  const [todayMood, setTodayMood] = useState<MoodEntry | null>(null);
  const [justSelected, setJustSelected] = useState(false);

  useEffect(() => {
    setTodayMood(getTodayMood());
  }, []);

  const handleSelect = (mood: typeof moods[number]) => {
    const entry = saveMoodEntry(mood);
    if (!entry) { toast({ title: "Check-in not saved", description: STORAGE_ERROR, variant: "destructive" }); return; }
    setTodayMood(entry);
    setJustSelected(true);
    setTimeout(() => setJustSelected(false), 2000);
  };

  return (
    <section className="py-12 sm:py-16 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto text-center"
        >
          <span className="section-badge mb-4">
            <Heart className="w-4 h-4" />
            Daily Check-In
          </span>
          <h2 className="mt-4 text-2xl sm:text-3xl md:text-4xl font-serif font-semibold text-foreground">
            How are you feeling today?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground">
            Take a moment to check in with yourself. Your feelings are valid.
          </p>

          <p id="mood-storage-notice" className="mt-4 text-sm text-muted-foreground">{MOOD_PRIVACY_NOTICE}</p>
          <div className="mt-8 sm:mt-10 flex justify-center gap-2 sm:gap-4 md:gap-6">
            {moods.map((mood) => {
              const isSelected = todayMood?.mood === mood.value;
              return (
                <motion.button
                  key={mood.value}
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleSelect(mood)}
                  aria-label={mood.label}
                  aria-describedby="mood-storage-notice"
                  aria-pressed={isSelected}
                  className={`flex flex-col items-center gap-1.5 sm:gap-2 p-2 sm:p-3 md:p-4 rounded-2xl transition-colors ${
                    isSelected
                      ? "bg-primary/15 ring-2 ring-primary"
                      : "hover:bg-secondary"
                  }`}
                >
                  <span className="text-2xl sm:text-3xl md:text-4xl">{mood.emoji}</span>
                  <span className={`text-[10px] sm:text-xs md:text-sm font-medium ${
                    isSelected ? "text-primary" : "text-muted-foreground"
                  }`}>
                    {mood.label}
                  </span>
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence>
            {justSelected && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-6 text-sm text-primary font-medium"
              >
                Thanks for checking in! Your mood has been saved. 💚
              </motion.p>
            )}
          </AnimatePresence>

          {todayMood && !justSelected && (
            <p className="mt-6 text-sm text-muted-foreground">
              Today you're feeling: {todayMood.emoji} {todayMood.label}
            </p>
          )}
          <StudentSafetyNotice />
        </motion.div>
      </div>
    </section>
  );
};

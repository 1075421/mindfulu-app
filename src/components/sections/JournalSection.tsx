import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { BookOpen, Save, ChevronLeft, ChevronRight, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";

const JOURNAL_KEY = "mindfulu-journal";

interface JournalEntry {
  date: string;
  text: string;
  timestamp: number;
}

function getEntries(): JournalEntry[] {
  try {
    return JSON.parse(localStorage.getItem(JOURNAL_KEY) || "[]");
  } catch {
    return [];
  }
}

function todayKey() {
  return new Date().toISOString().split("T")[0];
}

export const JournalSection = () => {
  const [date, setDate] = useState(todayKey());
  const [text, setText] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const entry = getEntries().find((e) => e.date === date);
    setText(entry?.text || "");
    setSaved(false);
  }, [date]);

  const handleSave = () => {
    const entries = getEntries().filter((e) => e.date !== date);
    if (text.trim()) {
      entries.push({ date, text: text.trim(), timestamp: Date.now() });
    }
    localStorage.setItem(JOURNAL_KEY, JSON.stringify(entries));
    setSaved(true);
    toast({ title: "Journal saved", description: `Entry for ${formatDate(date)} saved.` });
    setTimeout(() => setSaved(false), 2000);
  };

  const handleDelete = () => {
    const entries = getEntries().filter((e) => e.date !== date);
    localStorage.setItem(JOURNAL_KEY, JSON.stringify(entries));
    setText("");
    toast({ title: "Entry deleted", description: `Entry for ${formatDate(date)} removed.` });
  };

  const shiftDate = (days: number) => {
    const d = new Date(date + "T12:00:00");
    d.setDate(d.getDate() + days);
    const key = d.toISOString().split("T")[0];
    if (key <= todayKey()) setDate(key);
  };

  const formatDate = (d: string) =>
    new Date(d + "T12:00:00").toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    });

  const isToday = date === todayKey();
  const entryCount = getEntries().length;

  const prompts = [
    "What am I grateful for today?",
    "How did I take care of myself?",
    "What's one thing I learned?",
    "What emotion stood out today?",
  ];

  return (
    <section id="journal" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto"
        >
          <div className="text-center mb-8">
            <span className="section-badge mb-4">
              <BookOpen className="w-4 h-4" />
              Daily Journal
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl font-serif font-semibold text-foreground">
              Reflect & Recharge
            </h2>
            <p className="mt-3 text-muted-foreground">
              Writing helps process emotions. Your entries stay private on this device.
            </p>
          </div>

          {/* Date navigation */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <Button variant="ghost" size="icon" onClick={() => shiftDate(-1)}>
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <span className="text-sm font-medium text-foreground min-w-[200px] text-center">
              {formatDate(date)} {isToday && "(Today)"}
            </span>
            <Button variant="ghost" size="icon" onClick={() => shiftDate(1)} disabled={isToday}>
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>

          {/* Prompts */}
          {!text && (
            <div className="flex flex-wrap justify-center gap-2 mb-4">
              {prompts.map((p) => (
                <button
                  key={p}
                  onClick={() => setText(p + "\n")}
                  className="text-xs px-3 py-1.5 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                >
                  {p}
                </button>
              ))}
            </div>
          )}

          <Textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write your thoughts here..."
            className="min-h-[180px] text-base bg-background resize-none"
          />

          <div className="flex items-center justify-between mt-4">
            <span className="text-xs text-muted-foreground">
              {entryCount} journal {entryCount === 1 ? "entry" : "entries"} saved
            </span>
            <div className="flex gap-2">
              {text && (
                <Button variant="ghost" size="sm" onClick={handleDelete}>
                  <Trash2 className="w-4 h-4 mr-1" /> Delete
                </Button>
              )}
              <Button size="sm" onClick={handleSave} disabled={!text.trim()}>
                <Save className="w-4 h-4 mr-1" /> {saved ? "Saved ✓" : "Save Entry"}
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

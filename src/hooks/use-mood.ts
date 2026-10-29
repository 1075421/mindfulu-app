import { localDay, readRecords, writeRecords } from "@/lib/wellness-storage";

export interface MoodEntry {
  date: string; // YYYY-MM-DD
  mood: number; // 1-5
  emoji: string;
  label: string;
  timestamp: number;
}

const MOOD_KEY = "mindfulu-mood-entries";

export const moods = [
  { value: 1, emoji: "😢", label: "Struggling" },
  { value: 2, emoji: "😟", label: "Low" },
  { value: 3, emoji: "😐", label: "Okay" },
  { value: 4, emoji: "🙂", label: "Good" },
  { value: 5, emoji: "😊", label: "Great" },
];

export function getMoodEntries(): MoodEntry[] {
  return readRecords(MOOD_KEY, (v): v is MoodEntry => {
    if (!v || typeof v !== "object") return false;
    const r = v as Record<string, unknown>;
    return typeof r.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(r.date) && typeof r.mood === "number" && Number.isInteger(r.mood) && r.mood >= 1 && r.mood <= 5 && typeof r.emoji === "string" && typeof r.label === "string" && typeof r.timestamp === "number" && Number.isFinite(r.timestamp);
  });
}

export function saveMoodEntry(mood: typeof moods[number]): MoodEntry | null {
  const entries = getMoodEntries();
  const today = localDay();
  const entry: MoodEntry = {
    date: today,
    mood: mood.value,
    emoji: mood.emoji,
    label: mood.label,
    timestamp: Date.now(),
  };
  // Replace today's entry if exists
  const filtered = entries.filter((e) => e.date !== today);
  filtered.push(entry);
  return writeRecords(MOOD_KEY, filtered) ? entry : null;
}

export function getTodayMood(): MoodEntry | null {
  const today = localDay();
  return getMoodEntries().find((e) => e.date === today) || null;
}

export function getWeekMoods(): (MoodEntry | null)[] {
  const entries = getMoodEntries();
  const result: (MoodEntry | null)[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = localDay(d);
    result.push(entries.find((e) => e.date === key) || null);
  }
  return result;
}

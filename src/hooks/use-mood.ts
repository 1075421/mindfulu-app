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
  try {
    return JSON.parse(localStorage.getItem(MOOD_KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveMoodEntry(mood: typeof moods[number]): MoodEntry {
  const entries = getMoodEntries();
  const today = new Date().toISOString().split("T")[0];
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
  localStorage.setItem(MOOD_KEY, JSON.stringify(filtered));
  return entry;
}

export function getTodayMood(): MoodEntry | null {
  const today = new Date().toISOString().split("T")[0];
  return getMoodEntries().find((e) => e.date === today) || null;
}

export function getWeekMoods(): (MoodEntry | null)[] {
  const entries = getMoodEntries();
  const result: (MoodEntry | null)[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().split("T")[0];
    result.push(entries.find((e) => e.date === key) || null);
  }
  return result;
}

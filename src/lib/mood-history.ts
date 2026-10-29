import type { MoodEntry } from "@/hooks/use-mood";
import { localDay } from "./wellness-storage";

export type MoodRange = 7 | 30 | 90 | "all";

const dayKey = localDay;

/** One point per day in the range (null mood = no check-in). "all" starts at the first check-in. */
export function moodSeries(entries: MoodEntry[], range: MoodRange, today = new Date()) {
  const byDate = new Map(entries.map((e) => [e.date, e]));
  let days: number;
  if (range === "all") {
    if (entries.length === 0) return [];
    const first = [...entries].sort((a, b) => a.date.localeCompare(b.date))[0].date;
    days = Math.floor((Date.parse(dayKey(today)) - Date.parse(first)) / 86400000) + 1;
  } else days = range;
  const out: { date: string; mood: number | null }[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const k = dayKey(d);
    out.push({ date: k, mood: byDate.get(k)?.mood ?? null });
  }
  return out;
}

/** Per-month totals, newest month first. */
export function monthlySummary(moods: MoodEntry[], journalDates: string[]) {
  const months = new Map<string, { sum: number; count: number; journals: number }>();
  const get = (m: string) => {
    const existing = months.get(m);
    if (existing) return existing;
    const value = { sum: 0, count: 0, journals: 0 }; months.set(m, value); return value;
  };
  moods.forEach((e) => { const m = get(e.date.slice(0, 7)); m.sum += e.mood; m.count++; });
  journalDates.forEach((d) => { get(d.slice(0, 7)).journals++; });
  return [...months.entries()]
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([month, v]) => ({
      month,
      checkIns: v.count,
      averageMood: v.count ? Math.round((v.sum / v.count) * 10) / 10 : null,
      journals: v.journals,
    }));
}

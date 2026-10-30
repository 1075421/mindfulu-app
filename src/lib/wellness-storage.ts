import { safeGet } from "./safe-storage";

export const WELLNESS_KEYS = ["mindfulu-journal", "mindfulu-mood-entries", "mindfulu-saved-resources", "mindfulpath_analytics"] as const;
export const STORAGE_ERROR = "This device couldn't save your changes. Free up storage or allow site storage, then try again. Keep a copy of anything you wrote.";

export function localDay(date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export function readRecords<T>(key: string, valid: (record: unknown) => record is T): T[] {
  try {
    const value: unknown = JSON.parse(safeGet(key) ?? "[]");
    return Array.isArray(value) ? value.filter(valid) : [];
  } catch { return []; }
}

export function writeRecords(key: string, records: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(records));
    window.dispatchEvent(new Event("wellness-data-change"));
    return true;
  } catch { return false; }
}

export interface JournalEntry { date: string; text: string; timestamp: number }
export const isJournalEntry = (v: unknown): v is JournalEntry => {
  if (!v || typeof v !== "object") return false;
  const r = v as Record<string, unknown>;
  return typeof r.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(r.date) && typeof r.text === "string" && typeof r.timestamp === "number" && Number.isFinite(r.timestamp);
};
export const getJournalEntries = () => readRecords("mindfulu-journal", isJournalEntry);

export function wellnessExport(): string {
  const data: Record<string, unknown> = {};
  for (const key of WELLNESS_KEYS) {
    try { data[key] = JSON.parse(safeGet(key) ?? "null"); }
    catch { data[key] = null; }
  }
  return JSON.stringify({ app: "MindfulU", exportedAt: new Date().toISOString(), data }, null, 2);
}

export function clearWellnessData(): boolean {
  let cleared = true;
  for (const key of WELLNESS_KEYS) {
    try {
      localStorage.removeItem(key);
      if (localStorage.getItem(key) !== null) cleared = false;
    } catch { cleared = false; }
  }
  window.dispatchEvent(new Event("wellness-data-change"));
  return cleared;
}
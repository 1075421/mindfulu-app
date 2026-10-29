import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";
import { clearWellnessData, getJournalEntries, localDay, wellnessExport, writeRecords, WELLNESS_KEYS } from "./wellness-storage";
import { getMoodEntries, saveMoodEntry, moods } from "@/hooks/use-mood";
import { canSendConcern } from "./ai-consent";
import { publicResourceUrl } from "./native";

beforeEach(() => localStorage.clear());
afterEach(() => vi.restoreAllMocks());
describe("private wellness persistence", () => {
  it("keeps journal records exclusively in localStorage", () => {
    const entry = { date: "2026-10-29", text: "A small step today", timestamp: 42 };
    expect(writeRecords("mindfulu-journal", [entry])).toBe(true);
    expect(getJournalEntries()).toEqual([entry]);
  });
  it("does not claim a save when device storage is unavailable", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new DOMException("Quota", "QuotaExceededError"); });
    expect(writeRecords("mindfulu-journal", [{ date: "2026-10-29", text: "keep my draft", timestamp: 1 }])).toBe(false);
    expect(saveMoodEntry(moods[3])).toBeNull();
  });
  it("uses the user's local calendar instead of the UTC day", () => {
    const date = new Date("2026-10-29T01:00:00Z");
    vi.spyOn(date, "getFullYear").mockReturnValue(2026);
    vi.spyOn(date, "getMonth").mockReturnValue(9);
    vi.spyOn(date, "getDate").mockReturnValue(28);
    expect(localDay(date)).toBe("2026-10-28");
  });
  it("replaces today's check-in without deleting other days", () => {
    vi.useFakeTimers(); vi.setSystemTime(new Date(2026, 9, 29, 12));
    saveMoodEntry(moods[0]); saveMoodEntry(moods[4]);
    expect(getMoodEntries()).toHaveLength(1);
    expect(getMoodEntries()[0].mood).toBe(5);
    vi.useRealTimers();
  });
  it("ignores malformed records rather than crashing the dashboard", () => {
    localStorage.setItem("mindfulu-journal", JSON.stringify([null, { text: 3 }, { date: "2026-10-29", text: "valid", timestamp: 1 }]));
    expect(getJournalEntries()).toHaveLength(1);
    localStorage.setItem("mindfulu-mood-entries", "{}");
    expect(getMoodEntries()).toEqual([]);
  });
  it("exports and clears only local wellness data, not auth or online stories", () => {
    for (const key of WELLNESS_KEYS) localStorage.setItem(key, "[]");
    localStorage.setItem("owner-session", "preserve");
    expect(Object.keys(JSON.parse(wellnessExport()).data)).toEqual([...WELLNESS_KEYS]);
    expect(clearWellnessData()).toBe(true);
    for (const key of WELLNESS_KEYS) expect(localStorage.getItem(key)).toBeNull();
    expect(localStorage.getItem("owner-session")).toBe("preserve");
  });
});
it("requires explicit permission before AI concern text can be sent", () => {
  expect(canSendConcern(false, "Exam stress", false)).toBe(false);
  expect(canSendConcern(true, "Exam stress", false)).toBe(true);
  expect(canSendConcern(true, "Exam stress", true)).toBe(false);
});
it("resource sharing accepts public web URLs, not executable or private local paths", () => {
  expect(publicResourceUrl("https://jedfoundation.org/")).toBe("https://jedfoundation.org/");
  expect(publicResourceUrl("javascript:alert(1)")).toBeNull();
  expect(publicResourceUrl("file:///private/journal.json")).toBeNull();
});
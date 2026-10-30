import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";
import { clearWellnessData, getJournalEntries, localDay, wellnessExport, writeRecords, WELLNESS_KEYS } from "./wellness-storage";
import { getMoodEntries, saveMoodEntry, moods } from "@/hooks/use-mood";
import { publicResourceUrl } from "./native";
import { getSavedResources } from "@/hooks/use-saved-resources";
import { getAnalytics } from "@/hooks/use-analytics";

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
describe("wellness clearing scope", () => {
  it("removes saved journal entries", () => {
    writeRecords("mindfulu-journal", [{ date: "2026-10-29", text: "Shared device test", timestamp: 1 }]);
    expect(getJournalEntries()).toHaveLength(1);
    expect(clearWellnessData()).toBe(true);
    expect(localStorage.getItem("mindfulu-journal")).toBeNull();
    expect(getJournalEntries()).toEqual([]);
  });
  it("removes mood check-ins", () => {
    saveMoodEntry(moods[3]);
    expect(getMoodEntries()).toHaveLength(1);
    expect(clearWellnessData()).toBe(true);
    expect(localStorage.getItem("mindfulu-mood-entries")).toBeNull();
    expect(getMoodEntries()).toEqual([]);
  });
  it("removes bookmarked resources", () => {
    writeRecords("mindfulu-saved-resources", [{ name: "Test resource", url: "https://example.org/", category: "Article", savedAt: 1 }]);
    expect(getSavedResources()).toHaveLength(1);
    expect(clearWellnessData()).toBe(true);
    expect(localStorage.getItem("mindfulu-saved-resources")).toBeNull();
    expect(getSavedResources()).toEqual([]);
  });
  it("removes local activity records", () => {
    localStorage.setItem("mindfulpath_analytics", JSON.stringify({ pageViews: 4, sectionViews: { journal: 2 }, contactSubmissions: 1, visitDates: ["2026-10-29"], firstVisit: "2026-10-29T12:00:00Z" }));
    expect(getAnalytics().pageViews).toBe(4);
    expect(clearWellnessData()).toBe(true);
    expect(localStorage.getItem("mindfulpath_analytics")).toBeNull();
    expect(getAnalytics()).toMatchObject({ pageViews: 0, sectionViews: {}, contactSubmissions: 0, visitDates: [] });
  });
  it("preserves cookies, sessions, preferences, sessionStorage and browser history", () => {
    const keys = ["owner-session", "theme", "mindfulu:a11y", "mindfulu-reminder-time", "mindfulu-hidden-stories", "mindfulu-gsc-site"];
    keys.forEach(key => localStorage.setItem(key, "preserve"));
    sessionStorage.setItem("other-tab-data", "preserve");
    document.cookie = "wellness-test=preserve; path=/";
    const historyLength = window.history.length;
    expect(clearWellnessData()).toBe(true);
    keys.forEach(key => expect(localStorage.getItem(key)).toBe("preserve"));
    expect(sessionStorage.getItem("other-tab-data")).toBe("preserve");
    expect(document.cookie).toContain("wellness-test=preserve");
    expect(window.history.length).toBe(historyLength);
  });
  it("reports partial failure and still attempts remaining wellness keys", () => {
    WELLNESS_KEYS.forEach(key => localStorage.setItem(key, "[]"));
    const remove = Storage.prototype.removeItem;
    vi.spyOn(Storage.prototype, "removeItem").mockImplementation(function (this: Storage, key: string) {
      if (key === "mindfulu-journal") throw new DOMException("Blocked", "SecurityError");
      remove.call(this, key);
    });
    expect(clearWellnessData()).toBe(false);
    expect(localStorage.getItem("mindfulu-journal")).toBe("[]");
    expect(localStorage.getItem("mindfulu-mood-entries")).toBeNull();
    expect(localStorage.getItem("mindfulu-saved-resources")).toBeNull();
    expect(localStorage.getItem("mindfulpath_analytics")).toBeNull();
  });
  it("does not report success when a removal leaves records behind", () => {
    localStorage.setItem("mindfulu-journal", "[]");
    vi.spyOn(Storage.prototype, "removeItem").mockImplementation(() => {});
    expect(clearWellnessData()).toBe(false);
    expect(localStorage.getItem("mindfulu-journal")).toBe("[]");
  });
});
it("resource sharing accepts public web URLs, not executable or private local paths", () => {
  expect(publicResourceUrl("https://jedfoundation.org/")).toBe("https://jedfoundation.org/");
  expect(publicResourceUrl("javascript:alert(1)")).toBeNull();
  expect(publicResourceUrl("file:///private/journal.json")).toBeNull();
});
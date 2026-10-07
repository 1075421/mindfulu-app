import { describe, it, expect } from "vitest";
import { moodSeries, monthlySummary } from "./mood-history";

const e = (date: string, mood: number) => ({ date, mood, emoji: "", label: "", timestamp: 0 });
const today = new Date("2026-10-07T12:00:00Z");

describe("moodSeries", () => {
  it("30-day range has 30 days ending today", () => {
    const s = moodSeries([e("2026-10-07", 4)], 30, today);
    expect(s).toHaveLength(30);
    expect(s[29]).toEqual({ date: "2026-10-07", mood: 4 });
  });
  it("all-time range starts at the first check-in", () => {
    const s = moodSeries([e("2026-10-01", 2), e("2026-10-05", 5)], "all", today);
    expect(s[0].date).toBe("2026-10-01");
    expect(s).toHaveLength(7);
  });
});

describe("monthlySummary", () => {
  it("averages mood per month and counts journals", () => {
    const r = monthlySummary([e("2026-09-02", 2), e("2026-09-03", 5), e("2026-10-01", 4)], ["2026-09-10"]);
    expect(r[0]).toEqual({ month: "2026-10", checkIns: 1, averageMood: 4, journals: 0 });
    expect(r[1]).toEqual({ month: "2026-09", checkIns: 2, averageMood: 3.5, journals: 1 });
  });
});

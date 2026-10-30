import { describe, expect, it, vi } from "vitest";
import { canRecommend, needsCrisisSupport, recommendationCatalog, recommendResources } from "./resource-recommendations";

describe("on-device recommendations", () => {
  it("recommends real sleep resources across books, articles and podcasts", () => {
    const result = recommendResources("I can't sleep and stay awake at night");
    expect(result.picks.map(p => p.resource.name)).toContain("Why We Sleep — Matthew Walker");
    expect(result.picks.every(p => p.resource.tags?.includes("Sleep"))).toBe(true);
    expect(new Set(result.picks.map(p => p.resource.type)).size).toBe(3);
    expect(result.picks.every(p => recommendationCatalog.includes(p.resource))).toBe(true);
  });
  it("matches exam pressure to the stress collection", () => {
    expect(recommendResources("Overwhelmed by exams").picks.every(p => p.resource.tags?.includes("Stress"))).toBe(true);
  });
  it("offers an honest general fallback when no topic matches", () => {
    const result = recommendResources("xyzzy qqqq");
    expect(result.matched).toBe(false);
    expect(result.picks).toHaveLength(3);
  });
  it("does not send requests or persist concern text", () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const saveSpy = vi.spyOn(Storage.prototype, "setItem");
    try {
      expect(recommendResources("I feel lonely at college").picks.length).toBeGreaterThan(0);
      expect(fetchSpy).not.toHaveBeenCalled();
      expect(saveSpy).not.toHaveBeenCalled();
    } finally { vi.restoreAllMocks(); }
  });
  it("retains crisis support for explicit self-harm concerns without claiming risk assessment", () => {
    expect(recommendResources("I want to end my life").crisis).toBe(true);
    expect(needsCrisisSupport("I am suicidal")).toBe(true);
    expect(needsCrisisSupport("I am studying for exams")).toBe(false);
  });
  it("rejects blank and oversized input", () => {
    expect(canRecommend(" ")).toBe(false);
    expect(canRecommend("a".repeat(1001))).toBe(false);
    expect(recommendResources(" ").picks).toEqual([]);
  });
  it("documents false positives for negation and quoted educational wording", () => {
    expect(needsCrisisSupport("I am not suicidal")).toBe(true);
    expect(needsCrisisSupport("Our class discussed suicide prevention")).toBe(true);
  });
  it("documents missed indirect distress and non-English wording", () => {
    expect(needsCrisisSupport("Everyone would be better off without me")).toBe(false);
    expect(needsCrisisSupport("Quiero morir")).toBe(false);
  });
});
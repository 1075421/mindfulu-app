import { describe, expect, it } from "vitest";
import { RESOURCE_CATEGORIES } from "./resourceData";

const allResources = RESOURCE_CATEGORIES.flatMap((category) =>
  category.resources.map((resource) => ({ ...resource, category: category.title })),
);

describe("resource library contents", () => {
  it("does not list ChatGPT or Woebot anywhere", () => {
    for (const banned of ["chatgpt", "woebot"]) {
      const hits = allResources.filter(
        (r) =>
          r.name.toLowerCase().includes(banned) ||
          r.description.toLowerCase().includes(banned) ||
          r.url.toLowerCase().includes(banned),
      );
      expect(hits.map((r) => r.name)).toEqual([]);
    }
  });

  it("keeps the AI Support category with at least one working listing", () => {
    const ai = RESOURCE_CATEGORIES.find((c) => c.title === "AI Support");
    expect(ai).toBeDefined();
    expect(ai!.resources.length).toBeGreaterThan(0);
    for (const r of ai!.resources) {
      expect(r.name.trim().length).toBeGreaterThan(0);
      expect(r.description.trim().length).toBeGreaterThan(0);
      expect(r.url).toMatch(/^https:\/\//);
    }
  });

  it("has no empty or broken listings in any category", () => {
    for (const r of allResources) {
      expect(r.name.trim().length, r.name).toBeGreaterThan(0);
      expect(r.description.trim().length, r.name).toBeGreaterThan(0);
      expect(r.url, r.name).toMatch(/^https?:\/\//);
    }
    for (const category of RESOURCE_CATEGORIES) {
      expect(category.resources.length, category.title).toBeGreaterThan(0);
    }
  });
});

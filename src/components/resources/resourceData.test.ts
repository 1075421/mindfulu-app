import { describe, expect, it } from "vitest";
import { resourceCategories } from "./resourceData";

const allResources = resourceCategories.flatMap((category) =>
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
    const ai = resourceCategories.find((c) => c.title === "AI Support");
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
    for (const category of resourceCategories) {
      expect(category.resources.length, category.title).toBeGreaterThan(0);
    }
  });
});

describe("Wysa eligibility note", () => {
  it("shows the 13+ note only on Wysa", () => {
    const all = resourceCategories.flatMap((c) => c.resources);
    expect(all.find((r) => r.name === "Wysa")?.eligibilityNote).toBe(
      "Age requirement: 13+. Users under 18 may require parent or guardian consent depending on applicable local laws. Wysa is not a crisis service or a replacement for professional mental health care.",
    );
    expect(all.filter((r) => r.eligibilityNote?.includes("13+")).length).toBe(1);
  });

  it("gives every listed app an age, cost and privacy check note", () => {
    const apps = resourceCategories.find((c) => c.title === "Apps")!.resources.filter((r) => r.name !== "Wysa");
    for (const app of apps) expect(app.eligibilityNote, app.name).toMatch(/parent or guardian/);
  });
});

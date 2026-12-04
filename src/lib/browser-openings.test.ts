import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";

describe("browser-only openings", () => {
  beforeEach(() => {
    vi.resetModules();
    localStorage.clear();
  });
  afterEach(() => vi.restoreAllMocks());

  it("saves only a count locally, starting at one", async () => {
    const { countBrowserOpening, BROWSER_OPENINGS_KEY } = await import("./browser-openings");
    expect(countBrowserOpening()).toBe(1);
    expect(localStorage.length).toBe(1);
    expect(localStorage.getItem(BROWSER_OPENINGS_KEY)).toBe("1");
  });

  it("does not count remounts or route changes again", async () => {
    const { countBrowserOpening } = await import("./browser-openings");
    expect(countBrowserOpening()).toBe(1);
    expect(countBrowserOpening()).toBe(1);
  });

  it("increments on a new document and resets after browser data is cleared", async () => {
    let counter = await import("./browser-openings");
    expect(counter.countBrowserOpening()).toBe(1);
    vi.resetModules();
    counter = await import("./browser-openings");
    expect(counter.countBrowserOpening()).toBe(2);
    localStorage.clear();
    vi.resetModules();
    counter = await import("./browser-openings");
    expect(counter.countBrowserOpening()).toBe(1);
  });

  it.each(["broken", "-1", "1.5", '"4"', "null"])("rejects invalid stored count %s", async (raw) => {
    const counter = await import("./browser-openings");
    localStorage.setItem(counter.BROWSER_OPENINGS_KEY, raw);
    expect(counter.countBrowserOpening()).toBe(1);
  });

  it("reports unavailable when storage fails", async () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("Disabled"); });
    const { countBrowserOpening } = await import("./browser-openings");
    expect(countBrowserOpening()).toBeNull();
  });

  it("does not claim a count when a write fails silently", async () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {});
    const { countBrowserOpening } = await import("./browser-openings");
    expect(countBrowserOpening()).toBeNull();
  });
});
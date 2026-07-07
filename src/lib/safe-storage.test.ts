import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { safeGet, safeSet } from "./safe-storage";

describe("safe-storage", () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.restoreAllMocks();
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("safeGet", () => {
    it("returns the stored value", () => {
      window.localStorage.setItem("k", "v");
      expect(safeGet("k")).toBe("v");
    });

    it("returns null for missing keys", () => {
      expect(safeGet("nope")).toBeNull();
    });

    it("returns null when getItem throws (e.g. access denied)", () => {
      vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
        throw new Error("SecurityError: access denied");
      });
      expect(safeGet("k")).toBeNull();
    });
  });

  describe("safeSet", () => {
    it("persists the value", () => {
      safeSet("k", "v");
      expect(window.localStorage.getItem("k")).toBe("v");
    });

    it("does not throw when setItem throws (e.g. quota exceeded)", () => {
      vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
        throw new Error("QuotaExceededError");
      });
      expect(() => safeSet("k", "v")).not.toThrow();
    });

    it("accepts empty string values", () => {
      safeSet("k", "");
      expect(window.localStorage.getItem("k")).toBe("");
    });
  });
});

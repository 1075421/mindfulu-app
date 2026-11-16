import { describe, expect, it } from "vitest";
import { campuses } from "./CampusSection";

const OFFICIAL = ["ucla.edu", "stanford.edu", "umich.edu", "nyu.edu", "berkeley.edu", "utexas.edu", "ufl.edu", "bu.edu"];

describe("Campus Support listings", () => {
  it("keeps all eight universities", () => {
    expect(campuses.length).toBe(8);
  });
  it("links each to an https page on an official university domain, never a bare homepage", () => {
    for (const c of campuses) {
      const u = new URL(c.url);
      expect(u.protocol).toBe("https:");
      expect(OFFICIAL.some((d) => u.hostname === d || u.hostname.endsWith("." + d))).toBe(true);
      expect(["www.ucla.edu", "www.stanford.edu", "umich.edu", "www.nyu.edu", "www.berkeley.edu", "www.utexas.edu", "www.ufl.edu", "www.bu.edu"]).not.toContain(u.hostname + (u.pathname === "/" ? "" : "x"));
    }
  });
  it("shows no phone numbers or 24/7 claims", () => {
    const text = JSON.stringify(campuses);
    expect(text).not.toMatch(/\(\d{3}\)|\d{3}-\d{4}/);
    expect(text).not.toMatch(/24\/7/);
  });
});

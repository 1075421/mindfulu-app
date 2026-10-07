import { describe, it, expect } from "vitest";
import { validateStory } from "./peer-stories";

describe("validateStory", () => {
  it("rejects stories under 20 characters", () => {
    expect(validateStory("too short")).not.toBeNull();
  });
  it("rejects stories over 2000 characters", () => {
    expect(validateStory("a".repeat(2001))).not.toBeNull();
  });
  it("rejects stories containing an email address", () => {
    expect(validateStory("Reach me at someone@example.com if you feel the same")).not.toBeNull();
  });
  it("accepts a normal anonymous story", () => {
    expect(validateStory("Midterms have been really hard and I feel behind everyone.")).toBeNull();
  });
});

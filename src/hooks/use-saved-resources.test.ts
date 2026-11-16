import { beforeEach, describe, expect, it } from "vitest";
import { getSavedResources } from "./use-saved-resources";

const KEY = "mindfulu-saved-resources";

function seed(records: unknown[]) {
  localStorage.setItem(KEY, JSON.stringify(records));
}

const valid = (name: string, url: string, category = "AI Support") => ({
  name,
  url,
  category,
  savedAt: 1,
});

describe("retired resource listings", () => {
  beforeEach(() => localStorage.clear());

  it("hides bookmarks for ChatGPT and Woebot", () => {
    seed([
      valid("ChatGPT", "https://chatgpt.com/"),
      valid("Woebot", "https://woebothealth.com/"),
      valid("Headspace", "https://www.headspace.com/", "Motivation"),
    ]);
    expect(getSavedResources().map((r) => r.name)).toEqual(["Headspace"]);
  });

  it("hides them even when saved under a different label", () => {
    seed([
      valid("My AI helper", "https://chatgpt.com/"),
      valid("CBT bot", "https://woebothealth.com/app"),
    ]);
    expect(getSavedResources()).toEqual([]);
  });

  it("keeps unrelated bookmarks, including look-alike hosts", () => {
    seed([
      valid("Wysa", "https://www.wysa.io/"),
      valid("Not Woebot", "https://example.com/woebothealth.com/page"),
      valid("ChatGPT wiki", "https://en.wikipedia.org/wiki/ChatGPT"),
    ]);
    expect(getSavedResources().map((r) => r.name)).toEqual([
      "Wysa",
      "Not Woebot",
      "ChatGPT wiki",
    ]);
  });

  it("does not crash on malformed stored urls", () => {
    seed([valid("Broken", "not a url"), valid("Wysa", "https://www.wysa.io/")]);
    // the storage validator already rejects non-http urls; host parsing must not throw either
    expect(() => getSavedResources()).not.toThrow();
    expect(getSavedResources().map((r) => r.name)).toEqual(["Wysa"]);
  });
});

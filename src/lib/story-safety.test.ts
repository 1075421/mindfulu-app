import { expect, it } from "vitest";
import { storyReportUrl, approvedStoryAction } from "./story-safety";
it("routes story complaints to the owner with the story identifier", () => {
  const url = new URL(storyReportUrl("story-123"));
  expect(url.pathname).toBe("ekakshyas@gmail.com");
  expect(url.searchParams.get("subject")).toBe("MindfulU story report: story-123");
});
it("allows an owner to withdraw approved content without deleting other stories", () => {
  expect(approvedStoryAction("remove")).toBe("rejected");
  expect(approvedStoryAction("approve")).toBe("approved");
  expect(approvedStoryAction("unknown")).toBeNull();
});
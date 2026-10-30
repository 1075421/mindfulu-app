import { expect, it } from "vitest";
import { parseStoryRequest, storyStatusForAction } from "../../supabase/functions/moderate-stories/actions";
const id = "11111111-1111-4111-8111-111111111111";
it("requires explicit confirmation and a single valid story ID for permanent deletion", () => {
  expect(parseStoryRequest({ action: "delete", id })).toBeNull();
  expect(parseStoryRequest({ action: "delete", id, confirmDelete: true })).toEqual({ action: "delete", id, confirmDelete: true });
  expect(parseStoryRequest({ action: "delete", id: "all", confirmDelete: true })).toBeNull();
});
it("unpublishing retains rejected content rather than executing a delete", () => {
  expect(storyStatusForAction("unpublish")).toBe("rejected");
  expect(storyStatusForAction("remove")).toBe("rejected");
  expect(storyStatusForAction("delete")).toBeNull();
});
it("makes pending, rejected and approved stories separately reviewable without automatic expiry", () => {
  for (const action of ["list", "list-rejected", "list-approved"]) expect(parseStoryRequest({ action })).toEqual({ action });
  expect(parseStoryRequest({ action: "expire-all" })).toBeNull();
});
it("rejects malformed bodies and extra deletion selectors", () => {
  expect(parseStoryRequest(null)).toBeNull();
  expect(parseStoryRequest({ action: "delete", id, confirmDelete: true, status: "approved" })).toBeNull();
});
import { test, expect } from "@playwright/test";

test.use({ viewport: { width: 1280, height: 1800 }, reducedMotion: "reduce" });
test("private removal requests send codes in POST bodies, never URL or local storage", async ({ page }) => {
  const code = "a".repeat(64);
  let requestBody: Record<string, unknown> | undefined;
  await page.route("**/functions/v1/request-story-removal", async route => {
    expect(route.request().url()).not.toContain(code);
    requestBody = route.request().postDataJSON();
    await route.fulfill({ json: { ok: true, message: "If the code matches a retained submission, its request is queued for owner review." } });
  });
  await page.goto("/peer-support");
  await page.getByLabel("Private removal code", { exact: true }).fill(code);
  await page.getByLabel("Requested action", { exact: true }).selectOption("delete");
  await page.getByRole("button", { name: "Send removal request", exact: true }).click();
  await expect(page.getByRole("status").filter({ hasText: "If the code matches" })).toBeVisible();
  expect(requestBody).toEqual({ receipt: code, action: "delete" });
  expect(await page.evaluate(c => Object.values(localStorage).some(v => v.includes(c)), code)).toBe(false);
});
test("invalid removal codes never reach the service", async ({ page }) => {
  let calls = 0; await page.route("**/functions/v1/request-story-removal", async route => { calls++; await route.abort(); });
  await page.goto("/peer-support"); await page.getByLabel("Private removal code", { exact: true }).fill("wrong");
  await page.getByRole("button", { name: "Send removal request", exact: true }).click();
  await expect(page.getByRole("status").filter({ hasText: "64-character" })).toBeVisible(); expect(calls).toBe(0);
});
test("peer-story submissions are paused: no form, no submit request", async ({ page }) => {
  let calls = 0; await page.route("**/functions/v1/submit-story", async route => { calls++; await route.abort(); });
  await page.route("**/rest/v1/peer_stories**", async route => { if (route.request().method() !== "GET") calls++; await route.continue(); });
  await page.goto("/peer-support");
  await expect(page.getByText("Peer-story submissions are temporarily unavailable.")).toBeVisible();
  await expect(page.getByLabel("Your story", { exact: true })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Share anonymously" })).toHaveCount(0);
  expect(calls).toBe(0);
});

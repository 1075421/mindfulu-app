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
test("submission receipt is generated securely and never stored automatically", async ({ page }) => {
  let received: Record<string, unknown> | undefined;
  await page.route("**/functions/v1/submit-story", async route => { received = route.request().postDataJSON(); await route.fulfill({ json: { ok: true } }); });
  await page.goto("/peer-support"); await page.getByLabel("Your story", { exact: true }).fill("A fictional student takes study breaks during exams.");
  await page.getByText("I understand this story is stored online", { exact: false }).click();
  await page.getByRole("button", { name: "Share anonymously" }).click();
  await expect(page.getByLabel("Your private removal code", { exact: true })).toBeVisible();
  const code = await page.getByLabel("Your private removal code", { exact: true }).inputValue();
  expect(code).toMatch(/^[a-f0-9]{64}$/); expect(received?.receipt).toBe(code); expect(received?.consent).toBe(true);
  expect(await page.evaluate(c => Object.values(localStorage).some(v => v.includes(c)), code)).toBe(false);
});
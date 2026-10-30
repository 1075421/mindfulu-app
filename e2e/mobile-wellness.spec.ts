import { test, expect } from "@playwright/test";

test.use({ viewport: { width: 375, height: 812 } });

test("phone journal and mood persist into the existing dashboard", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu", exact: true }).click();
  await page.locator("#mobile-navigation").getByRole("link", { name: "Wellness", exact: true }).click();
  await expect(page).toHaveURL(/\/wellness$/);
  const journal = page.getByRole("textbox", { name: "Journal entry", exact: true });
  await journal.fill("Phone wellness regression: made time for a walk.");
  await page.getByRole("button", { name: "Save Entry", exact: true }).click();
  await page.reload();
  await expect(journal).toHaveValue("Phone wellness regression: made time for a walk.");
  await page.goto("/explore");
  await page.getByRole("button", { name: "Good", exact: true }).click();
  await page.reload();
  await expect(page.getByRole("button", { name: "Good", exact: true })).toHaveAttribute("aria-pressed", "true");
  await page.goto("/dashboard");
  await expect(page.getByText("Phone wellness regression: made time for a walk.", { exact: true })).toBeVisible();
});

test("public recommendations work offline without sending or saving concerns", async ({ page, context }) => {
  await page.goto("/resources");
  const concern = page.getByRole("textbox", { name: "What are you dealing with?" });
  const submit = page.getByRole("button", { name: "Get recommendations", exact: true });
  await expect(submit).toBeDisabled();
  await concern.fill("I cannot sleep at night");
  await expect(submit).toBeEnabled();
  const requests: string[] = [];
  page.on("request", request => requests.push(request.url()));
  await context.setOffline(true);
  await submit.click();
  const section = page.locator('section[aria-labelledby="recommender-heading"]');
  await expect(section.getByRole("heading", { name: "Why We Sleep — Matthew Walker" })).toBeVisible();
  await expect(section.locator("li")).toHaveCount(6);
  expect(requests.filter(url => url.includes("recommend-resources") || url.includes("ai.gateway"))).toEqual([]);
  expect(await page.evaluate(() => Object.values(localStorage).some(value => value.includes("I cannot sleep at night")))).toBe(false);
  await context.setOffline(false);
  await page.reload();
  await expect(concern).toHaveValue("");
});

test("save failure keeps the journal draft and never reports success", async ({ page }) => {
  await page.goto("/wellness");
  const journal = page.getByRole("textbox", { name: "Journal entry", exact: true });
  await journal.fill("My unsaved draft");
  await page.evaluate(() => { Storage.prototype.setItem = () => { throw new DOMException("Quota", "QuotaExceededError"); }; });
  await page.getByRole("button", { name: "Save Entry", exact: true }).click();
  await expect(page.getByText("Journal not saved", { exact: true })).toBeVisible();
  await expect(journal).toHaveValue("My unsaved draft");
});

test("clear wellness records requires explicit confirmation", async ({ page }) => {
  await page.goto("/dashboard");
  await page.evaluate(() => localStorage.setItem("mindfulu-journal", JSON.stringify([{ date: "2026-10-29", text: "Keep this", timestamp: 1 }])));
  await page.getByRole("button", { name: "Clear wellness data", exact: true }).click();
  await page.getByRole("button", { name: "Cancel", exact: true }).click();
  expect(await page.evaluate(() => localStorage.getItem("mindfulu-journal"))).not.toBeNull();
  await page.getByRole("button", { name: "Clear wellness data", exact: true }).click();
  await page.getByRole("button", { name: "Clear this device", exact: true }).click();
  await expect.poll(() => page.evaluate(() => localStorage.getItem("mindfulu-journal"))).toBeNull();
});
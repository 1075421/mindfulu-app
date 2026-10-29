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

test("AI cannot send a concern without affirmative permission", async ({ page }) => {
  await page.goto("/resources");
  await page.getByRole("textbox", { name: "What are you dealing with?" }).fill("Exam stress");
  const submit = page.getByRole("button", { name: "Get recommendations", exact: true });
  await expect(submit).toBeDisabled();
  await page.getByRole("checkbox", { name: "I agree to send" }).check();
  await expect(submit).toBeEnabled();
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
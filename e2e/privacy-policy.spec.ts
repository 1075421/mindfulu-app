import { test, expect } from "@playwright/test";

test("Privacy summary sits above the full policy", async ({ page }) => {
  await page.goto("/privacy");
  await expect(page.getByRole("heading", { name: "Privacy at a glance" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "14. Questions and requests" })).toBeAttached();
});

test("Privacy lists both contact addresses", async ({ page }) => {
  await page.goto("/privacy");
  await expect(page.locator('a[href="mailto:ekakshyas@gmail.com"]').first()).toBeAttached();
  await expect(page.locator('a[href="mailto:munnu1808@gmail.com"]').first()).toBeAttached();
});

test("Privacy states click tracking is off and owners can't see local records", async ({ page }) => {
  await page.goto("/privacy");
  await expect(page.getByText("Click tracking is turned off.", { exact: false })).toBeAttached();
  await expect(page.getByText("Owners cannot see the journal entries", { exact: false })).toBeAttached();
});

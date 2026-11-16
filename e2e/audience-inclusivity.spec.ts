import { test, expect } from "@playwright/test";

test("FAQ states 13+ eligibility and no age verification", async ({ page }) => {
  await page.goto("/faq");
  await page.getByText("What is MindfulU?").first().click();
  await page.getByText("age verification or a parent").first().click();
  await expect(page.getByText("high school students and older (ages 13+)", { exact: false }).first()).toBeAttached();
  await expect(page.getByText("I'm under 13. Can I use MindfulU?", { exact: false })).toBeAttached();
  await expect(page.getByText("Elementary school", { exact: false })).toHaveCount(0);
  await expect(page.getByText("does not check or verify anyone's age", { exact: false })).toBeAttached();
});

test("Privacy says under 13 not permitted", async ({ page }) => {
  await page.goto("/privacy");
  await expect(page.getByText("Users under 13 are not permitted", { exact: false }).first()).toBeVisible();
  await expect(page.getByText("any age or setting", { exact: false })).toHaveCount(0);
});

test("Home and footer show 13+", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("made for ages 13+", { exact: false }).first()).toBeVisible();
  await expect(page.getByText("users under 13 are not permitted", { exact: false }).first()).toBeAttached();
});

// The 13+ story-form checkbox returns with the form; while submissions are paused there is no form to offer anyone.
test("Peer story form is not offered while submissions are paused", async ({ page }) => {
  await page.goto("/peer-support");
  await expect(page.getByLabel("Your story", { exact: true })).toHaveCount(0);
});

import { test, expect } from "@playwright/test";

test.use({ viewport: { width: 1280, height: 1800 } });

test("crisis links remain available without a keyword match or top banner", async ({ page }) => {
  for (const path of ["/wellness", "/explore", "/resources", "/peer-support", "/support"]) {
    await page.goto(path);
    await page.getByRole("button", { name: "Dismiss crisis banner", exact: true }).click();
    const support = page.getByRole("complementary", { name: "Safety and urgent support" }).first();
    await expect(support.getByRole("link", { name: "Call 988", exact: true })).toHaveAttribute("href", "tel:988");
    await expect(support.getByRole("link", { name: "text 988", exact: true })).toHaveAttribute("href", "sms:988");
    await expect(support.getByRole("link", { name: "text HOME to 741741", exact: true })).toHaveAttribute("href", "sms:741741?body=HOME");
  }
});

test("keyword limitations preserve recommendations and independent support links", async ({ page }) => {
  await page.goto("/resources");
  const concern = page.getByRole("textbox", { name: "What are you dealing with?" });
  await concern.fill("I am not suicidal");
  await page.getByRole("button", { name: "Get recommendations", exact: true }).click();
  await expect(page.locator('section[aria-labelledby="recommender-heading"] li').first()).toBeVisible();
  await concern.fill("Everyone would be better off without me");
  await page.getByRole("button", { name: "Get recommendations", exact: true }).click();
  await expect(page.getByRole("complementary", { name: "Safety and urgent support" }).getByRole("link", { name: "Call 988", exact: true })).toBeVisible();
});
import { test, expect } from "@playwright/test";

test.use({ viewport: { width: 1280, height: 1800 } });

test("FAQ says MindfulU is for every student, not only high school and college", async ({ page }) => {
  await page.goto("/faq");

  await expect(
    page.getByRole("heading", { name: "Frequently asked questions", level: 1 }),
  ).toBeVisible();

  // The narrow phrasing must be gone everywhere on the page.
  await expect(page.getByText("high school and college students", { exact: false })).toHaveCount(0);

  await page.getByText("What is MindfulU?", { exact: false }).first().click();
  await expect(
    page.getByText("middle school, high school, college, university, graduate, trade school", {
      exact: false,
    }).first(),
  ).toBeVisible();

  await page.getByText("Who is MindfulU for?", { exact: false }).first().click();
  const audience = page.getByText("if you're learning somewhere, this space is for you", {
    exact: false,
  });
  await expect(audience).toBeVisible();
  await expect(audience.getByText("homeschooled", { exact: false })).toBeVisible();
});

test("Privacy policy describes the audience as students of any age or setting", async ({ page }) => {
  await page.goto("/privacy");

  await expect(
    page.getByText("intended for students of any age or setting", { exact: false }).first(),
  ).toBeVisible();
  await expect(
    page.getByText("intended for high school and college students", { exact: false }),
  ).toHaveCount(0);
});

test("Homepage hero welcomes every student", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByText("made for every student", { exact: false }).first()).toBeVisible();
});

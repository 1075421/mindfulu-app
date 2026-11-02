import { test, expect } from "@playwright/test";

test.use({ viewport: { width: 1280, height: 1800 } });

test("FAQ says MindfulU is for anyone, not only students", async ({ page }) => {
  await page.goto("/faq");

  await expect(
    page.getByRole("heading", { name: "Questions, answered", level: 1 }),
  ).toBeVisible();

  // The narrow phrasing must be gone everywhere on the page.
  await expect(page.getByText("high school and college students", { exact: false })).toHaveCount(0);
  await expect(page.getByText("for every student", { exact: false })).toHaveCount(0);

  await page.getByText("What is MindfulU?", { exact: false }).first().click();
  await expect(
    page.getByText("a free educational wellbeing space for anyone", { exact: false }).first(),
  ).toBeVisible();
  await expect(
    page.getByText("or not in school at all", { exact: false }).first(),
  ).toBeVisible();

  await page.getByText("Who is MindfulU for?", { exact: false }).first().click();
  await expect(
    page.getByText("Anyone. Elementary school, middle school, high school", { exact: false }),
  ).toBeVisible();
  await expect(
    page.getByText("and anyone outside school too", { exact: false }).first(),
  ).toBeVisible();
  await expect(page.getByText("apprenticeship", { exact: false }).first()).toBeVisible();

  await page.getByText("I'm in elementary school. Can I use MindfulU?", { exact: false }).first().click();
  await expect(
    page.getByText("Yes, with a grown-up's help", { exact: false }).first(),
  ).toBeVisible();
  await expect(
    page.getByText("don't post a peer story without a guardian's help", { exact: false }).first(),
  ).toBeVisible();
});

test("Privacy policy describes the audience as anyone of any age or setting", async ({ page }) => {
  await page.goto("/privacy");

  await expect(
    page.getByText("intended for anyone of any age or setting", { exact: false }).first(),
  ).toBeVisible();
  await expect(
    page.getByText("intended for students of any age or setting", { exact: false }),
  ).toHaveCount(0);
  await expect(
    page.getByText("elementary school, middle school, high school", { exact: false }).first(),
  ).toBeVisible();
});

test("Homepage hero welcomes anyone", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByText("made for anyone", { exact: false }).first()).toBeVisible();
  await expect(page.getByText("made for every student", { exact: false })).toHaveCount(0);
});

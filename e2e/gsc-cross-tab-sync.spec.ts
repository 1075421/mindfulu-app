import { test, expect, Page } from "@playwright/test";

const STORAGE_KEY = "mindfulu-gsc-site";
const DAYS_STORAGE_KEY = "mindfulu-gsc-days";

const rangeValue = (page: Page) =>
  page.locator("#gsc-range").innerText();

const openDashboard = async (page: Page) => {
  await page.goto("/dashboard", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: "Search Performance" })).toBeVisible();
};

test.describe("Search Performance panel cross-tab sync", () => {
  test("range and site changes in one tab propagate to the other tab", async ({ context }) => {
    const tabA = await context.newPage();
    const tabB = await context.newPage();

    // Seed a known baseline before either tab mounts the panel.
    await tabA.goto("/", { waitUntil: "domcontentloaded" });
    await tabA.evaluate(
      ([daysKey, siteKey]) => {
        localStorage.setItem(daysKey, "28");
        localStorage.setItem(siteKey, "https://example.com/");
      },
      [DAYS_STORAGE_KEY, STORAGE_KEY],
    );

    await openDashboard(tabA);
    await openDashboard(tabB);

    await expect.poll(() => rangeValue(tabB)).toMatch(/Last 28 days/);

    // Tab A changes the range -> storage event fires in tab B.
    await tabA.evaluate(
      (key) => localStorage.setItem(key, "7"),
      DAYS_STORAGE_KEY,
    );
    await expect.poll(() => rangeValue(tabB), { timeout: 10_000 }).toMatch(/Last 7 days/);

    // Tab A changes the site -> tab B mirrors the new value.
    await tabA.evaluate(
      (key) => localStorage.setItem(key, "https://mindfulu.test/"),
      STORAGE_KEY,
    );
    await expect
      .poll(async () => {
        const input = tabB.locator("input#gsc-site");
        if (await input.count()) return input.inputValue();
        return tabB.locator("#gsc-site").innerText();
      }, { timeout: 10_000 })
      .toContain("mindfulu.test");

    // Invalid values must be ignored, not applied.
    await tabA.evaluate(
      ([daysKey, siteKey]) => {
        localStorage.setItem(daysKey, "not-a-number");
        localStorage.setItem(siteKey, "");
      },
      [DAYS_STORAGE_KEY, STORAGE_KEY],
    );
    await tabB.waitForTimeout(500);
    expect(await rangeValue(tabB)).toMatch(/Last 7 days/);
    const siteInput = tabB.locator("input#gsc-site");
    if (await siteInput.count()) {
      expect(await siteInput.inputValue()).toContain("mindfulu.test");
    }

    // Tab A itself is unaffected by its own writes (no self storage event).
    await expect(tabA.getByRole("heading", { name: "Search Performance" })).toBeVisible();
  });
});

test.describe("Search Performance panel URL filter state", () => {
  test("URL query params seed the filters and reflect changes", async ({ page }) => {
    await page.goto("/dashboard?site=https%3A%2F%2Furlparam.test%2F&days=90", {
      waitUntil: "domcontentloaded",
    });
    await expect(page.getByRole("heading", { name: "Search Performance" })).toBeVisible();

    await expect.poll(() => rangeValue(page)).toMatch(/Last 90 days/);
    const siteInput = page.locator("input#gsc-site");
    if (await siteInput.count()) {
      expect(await siteInput.inputValue()).toContain("urlparam.test");
    }

    // localStorage mirrors the URL-provided state.
    const stored = await page.evaluate(
      ([siteKey, daysKey]) => [localStorage.getItem(siteKey), localStorage.getItem(daysKey)],
      [STORAGE_KEY, DAYS_STORAGE_KEY],
    );
    expect(stored[0]).toContain("urlparam.test");
    expect(stored[1]).toBe("90");

    // Changing the range through the UI updates the URL.
    await page.locator("#gsc-range").click();
    await page.getByRole("option", { name: "Last 7 days" }).click();
    await expect.poll(() => new URL(page.url()).searchParams.get("days"), { timeout: 10_000 }).toBe("7");

    // Reload keeps the filters from the URL.
    await page.reload({ waitUntil: "domcontentloaded" });
    await expect.poll(() => rangeValue(page)).toMatch(/Last 7 days/);
  });

  test("cross-tab storage change also updates the URL of the other tab", async ({ context }) => {
    const tabA = await context.newPage();
    const tabB = await context.newPage();
    await tabA.goto("/dashboard?days=28", { waitUntil: "domcontentloaded" });
    await tabB.goto("/dashboard?days=28", { waitUntil: "domcontentloaded" });
    await expect(tabB.getByRole("heading", { name: "Search Performance" })).toBeVisible();

    await tabA.evaluate((key) => localStorage.setItem(key, "90"), DAYS_STORAGE_KEY);

    await expect.poll(() => new URL(tabB.url()).searchParams.get("days"), { timeout: 10_000 }).toBe("90");
    await expect.poll(() => rangeValue(tabB)).toMatch(/Last 90 days/);
  });
});

import { test, expect, Page } from "@playwright/test";

const STORAGE_KEY = "mindfulu-gsc-site";
const DAYS_STORAGE_KEY = "mindfulu-gsc-days";

const openDashboard = async (page: Page) => {
  await page.goto("/dashboard", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: "Search Performance" })).toBeVisible();
};

const assertFilterA11y = async (page: Page) => {
  const range = page.locator("#gsc-range");
  const site = page.locator("#gsc-site");

  // Both controls exist and are labelled by their <Label htmlFor=...>
  await expect(range).toBeVisible();
  await expect(site).toBeVisible();

  const rangeLabel = page.locator('label[for="gsc-range"]');
  const siteLabel = page.locator('label[for="gsc-site"]');
  await expect(rangeLabel).toHaveText(/Range/);
  await expect(siteLabel).toHaveText(/Site/);

  // Radix select triggers must keep their combobox semantics + ARIA state.
  const rangeRole = await range.getAttribute("role");
  if (rangeRole === "combobox") {
    await expect(range).toHaveAttribute("aria-expanded", /true|false/);
    await expect(range).toHaveAttribute("aria-controls", /.+/);
  }

  // Accessible names must resolve (never empty).
  for (const el of [range, site]) {
    const name = await el.evaluate((node) => {
      const id = node.getAttribute("id");
      const label = id ? document.querySelector(`label[for="${id}"]`) : null;
      return (
        node.getAttribute("aria-label") ||
        label?.textContent?.trim() ||
        ""
      );
    });
    expect(name.length).toBeGreaterThan(0);
  }
};

test.describe("Search Performance filter controls accessibility", () => {
  test("labels and ARIA attributes are intact on load and after cross-tab sync", async ({ context }) => {
    const tabA = await context.newPage();
    const tabB = await context.newPage();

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

    await assertFilterA11y(tabB);

    // Focus the range trigger in tab B, then mutate storage from tab A.
    await tabB.locator("#gsc-range").focus();
    await expect(tabB.locator("#gsc-range")).toBeFocused();

    await tabA.evaluate((key) => localStorage.setItem(key, "7"), DAYS_STORAGE_KEY);
    await expect.poll(() => tabB.locator("#gsc-range").innerText(), { timeout: 10_000 }).toMatch(
      /Last 7 days/,
    );

    // Cross-tab sync must not steal or drop focus, and must not break ARIA/labels.
    await expect(tabB.locator("#gsc-range")).toBeFocused();
    await assertFilterA11y(tabB);

    await tabA.evaluate((key) => localStorage.setItem(key, "https://mindfulu.test/"), STORAGE_KEY);
    await tabB.waitForTimeout(500);
    await expect(tabB.locator("#gsc-range")).toBeFocused();
    await assertFilterA11y(tabB);
  });

  test("range control is operable by keyboard and exposes aria-expanded", async ({ page }) => {
    await openDashboard(page);

    const range = page.locator("#gsc-range");
    await expect(range).toBeEnabled({ timeout: 15_000 });
    await range.focus();
    await expect(range).toHaveAttribute("aria-expanded", "false");

    await page.keyboard.press("Enter");
    await expect(range).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByRole("option", { name: "Last 7 days" })).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(range).toHaveAttribute("aria-expanded", "false");
    await expect(range).toBeFocused();
    await assertFilterA11y(page);
  });
});

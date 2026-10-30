import { test, expect } from "@playwright/test";

test.use({ viewport: { width: 1280, height: 1800 } });

test("clearing through Dashboard removes wellness records but preserves other browser data", async ({ page }) => {
  await page.goto("/wellness");
  await page.getByRole("textbox", { name: "Journal entry", exact: true }).fill("Fictional shared-device journal");
  await page.getByRole("button", { name: "Save Entry", exact: true }).click();
  await page.goto("/explore");
  await page.getByRole("button", { name: "Good", exact: true }).click();
  await page.goto("/resources");
  await page.getByRole("button", { name: /^Bookmark / }).first().click();
  await page.evaluate(() => {
    localStorage.setItem("mindfulpath_analytics", JSON.stringify({ pageViews: 4, sectionViews: { journal: 2 }, contactSubmissions: 1, visitDates: ["2026-10-29"], firstVisit: "2026-10-29T12:00:00Z" }));
    localStorage.setItem("shared-device-test-session", "preserve");
    sessionStorage.setItem("shared-device-test-tab", "preserve");
    document.cookie = "shared-device-test=preserve; path=/";
  });
  await page.goto("/dashboard");
  await expect(page.getByText("Fictional shared-device journal", { exact: true })).toBeVisible();
  const before = await page.evaluate(() => ({ history: history.length, theme: localStorage.getItem("theme"), a11y: localStorage.getItem("mindfulu:a11y") }));
  await page.getByRole("button", { name: "Clear wellness data", exact: true }).click();
  await page.getByRole("button", { name: "Cancel", exact: true }).click();
  expect(await page.evaluate(() => localStorage.getItem("mindfulu-journal"))).not.toBeNull();
  await page.getByRole("button", { name: "Clear wellness data", exact: true }).click();
  await page.getByRole("button", { name: "Clear this device", exact: true }).click();
  await expect.poll(() => page.evaluate(() => ["mindfulu-journal", "mindfulu-mood-entries", "mindfulu-saved-resources", "mindfulpath_analytics"].map(key => localStorage.getItem(key)))).toEqual([null, null, null, null]);
  await expect(page.getByText("Fictional shared-device journal", { exact: true })).toHaveCount(0);
  const after = await page.evaluate(() => ({ history: history.length, theme: localStorage.getItem("theme"), a11y: localStorage.getItem("mindfulu:a11y"), session: localStorage.getItem("shared-device-test-session"), tab: sessionStorage.getItem("shared-device-test-tab"), cookies: document.cookie }));
  expect(after.history).toBe(before.history);
  expect(after.theme).toBe(before.theme);
  expect(after.a11y).toBe(before.a11y);
  expect(after.session).toBe("preserve");
  expect(after.tab).toBe("preserve");
  expect(after.cookies).toContain("shared-device-test=preserve");
  await page.goto("/wellness");
  await expect(page.getByRole("textbox", { name: "Journal entry", exact: true })).toHaveValue("");
  await page.goto("/explore");
  await expect(page.getByRole("button", { name: "Good", exact: true })).toHaveAttribute("aria-pressed", "false");
});
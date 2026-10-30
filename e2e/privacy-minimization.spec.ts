import { test, expect } from "@playwright/test";

test.use({ viewport: { width: 1280, height: 1800 } });

test("page-initiated requests do not send a referrer", async ({ page }) => {
  let observed: Record<string, string> | undefined;
  await page.route("https://privacy-probe.example/pixel.png", async route => {
    observed = await route.request().allHeaders();
    await route.fulfill({ status: 200, contentType: "image/png", body: Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a6x8AAAAASUVORK5CYII=", "base64") });
  });
  await page.goto("/resources?privacy_probe=fictional");
  await page.evaluate(() => new Promise<void>(resolve => {
    const image = new Image();
    image.onload = image.onerror = () => resolve();
    image.src = "https://privacy-probe.example/pixel.png";
    document.body.appendChild(image);
  }));
  expect(observed).toBeDefined();
  expect(observed?.referer).toBeUndefined();
});

test("optional hosting click capture excludes app interactions", async ({ page }) => {
  await page.goto("/resources");
  const submit = page.getByRole("button", { name: "Get recommendations", exact: true });
  expect(await submit.evaluate(element => Boolean(element.closest("[data-lov-no-capture][data-private][data-lovable-mask]")))).toBe(true);
});

test("video keeps playback permissions without sensor or clipboard access", async ({ page }) => {
  await page.route("https://www.youtube-nocookie.com/**", route => route.fulfill({ status: 200, contentType: "text/html", body: "<html><body>Test video</body></html>" }));
  await page.goto("/explore");
  await page.getByRole("button", { name: /^Play / }).first().click();
  const frame = page.locator('iframe[src^="https://www.youtube-nocookie.com/"]');
  await expect(frame).toHaveAttribute("allow", "autoplay; encrypted-media; picture-in-picture");
  await expect(frame).toHaveAttribute("referrerpolicy", "no-referrer");
});
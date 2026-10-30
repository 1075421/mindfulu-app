import { test, expect } from "@playwright/test";

test.use({ viewport: { width: 1280, height: 1800 } });

test("founder page shows the real story, background and contact details", async ({ page }) => {
  await page.goto("/about");

  await expect(page.getByRole("heading", { name: "Ekakshya Singh", level: 1 })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Why MindfulU exists", level: 2 }),
  ).toBeVisible();
  await expect(
    page.getByText("Sewa International's Design to Lead (DTL) program", { exact: false }).first(),
  ).toBeVisible();
  await expect(page.getByText("technology and app development lead", { exact: false }).first()).toBeVisible();

  await expect(
    page.getByRole("heading", { name: "A little background", level: 2 }),
  ).toBeVisible();
  await expect(page.getByText("senior at John Champe High School", { exact: false }).first()).toBeVisible();
  await expect(page.getByText("Civil engineering, technology", { exact: false }).first()).toBeVisible();

  await expect(
    page.getByRole("heading", { name: "What MindfulU is — and what it isn't", level: 2 }),
  ).toBeVisible();
  await expect(
    page.getByText("not medical care, therapy, or a crisis-response service", { exact: false }),
  ).toBeVisible();

  const contact = page.getByRole("region", { name: "Get in touch" });
  await expect(
    contact.getByRole("link", { name: "Email Ekakshya at ekakshyas@gmail.com" }),
  ).toHaveAttribute("href", "mailto:ekakshyas@gmail.com");
  await expect(contact.getByText("@yourvoicematters6")).toBeVisible();
  await expect(contact.getByRole("link", { name: /yourvoicematters6/i })).toHaveCount(0);
  await expect(contact.getByRole("link", { name: "988" })).toHaveAttribute("href", "tel:988");
});

test("founder page is linked from the navbar as 'About the Founder' and not from the footer", async ({
  page,
}) => {
  await page.goto("/");
  const link = page
    .getByRole("navigation", { name: "Main" })
    .getByRole("link", { name: "About the Founder" });
  await expect(link).toHaveAttribute("href", "/about");
  await link.click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.locator("footer a[href='/about']")).toHaveCount(0);
});

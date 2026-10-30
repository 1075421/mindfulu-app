import { test, expect } from "@playwright/test";

test.use({ viewport: { width: 1280, height: 1800 } });

test("meet the team page shows the story, every member and contact details", async ({ page }) => {
  await page.goto("/about");

  await expect(page.getByRole("heading", { name: "Meet the team", level: 1 })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Why MindfulU exists", level: 2 }),
  ).toBeVisible();
  await expect(
    page.getByText("Sewa International's Design to Lead (DTL) program", { exact: false }).first(),
  ).toBeVisible();

  const team = page.getByRole("region", { name: "The people behind it" });
  await expect(team.getByRole("heading", { name: "Ekakshya Singh", level: 3 })).toBeVisible();
  await expect(team.getByRole("heading", { name: "Abhiram Kasba", level: 3 })).toBeVisible();
  await expect(team.getByRole("heading", { name: "Chanasya Joshi", level: 3 })).toBeVisible();
  await expect(team.getByRole("heading", { name: "Akshay", level: 3 })).toBeVisible();

  await expect(team.getByText("Freshman, James Madison University", { exact: false })).toBeVisible();
  await expect(team.getByText("Junior, John Champe / AOS", { exact: false })).toBeVisible();
  await expect(team.getByText("Junior, high school", { exact: false })).toBeVisible();
  await expect(team.getByText("I'm a freshman at James Madison University", { exact: false })).toBeVisible();
  await expect(team.getByText("I am a junior at John Champe/AOS", { exact: false })).toBeVisible();
  await expect(team.getByText("Hi, I'm Akshay, a junior in high school", { exact: false })).toBeVisible();
  await expect(team.getByText("11th grade, Briar Woods High School", { exact: false })).toHaveCount(0);
  await expect(team.getByText("Freshman, John Champe / AOS", { exact: false })).toHaveCount(0);
  await expect(team.getByText("I'm really glad my team and I are doing our best", { exact: false })).toBeVisible();
  await expect(team.getByText("even small initiatives can spark meaningful change", { exact: false })).toBeVisible();
  await expect(team.getByText("knowing you're not alone is the first step toward healing", { exact: false })).toBeVisible();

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

test("team page is linked from the navbar as 'Meet the Team' and not from the footer", async ({
  page,
}) => {
  await page.goto("/");
  const link = page
    .getByRole("navigation", { name: "Main" })
    .getByRole("link", { name: "Meet the Team" });
  await expect(link).toHaveAttribute("href", "/about");
  await link.click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.locator("footer a[href='/about']")).toHaveCount(0);
});

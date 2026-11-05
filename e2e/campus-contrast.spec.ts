import { test, expect } from "@playwright/test";

test.use({ viewport: { width: 1280, height: 1800 } });

/**
 * Every opaque text line in the campus section must clear WCAG AA 4.5:1 against
 * the surface it actually renders on. Text layered over a campus photo is
 * excluded: its backdrop is the photo plus the dark scrim, not a background color,
 * so a computed-style walk cannot measure it.
 */
const measure = () => {
  const lin = (c: number) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  const lum = ([r, g, b]: number[]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  const parse = (s: string) => {
    const m = s.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const p = m[1].split(/[,\s]+/).map(Number);
    return { rgb: p.slice(0, 3), a: p.length > 3 ? p[3] : 1 };
  };
  const bgOf = (el: Element): number[] => {
    let n: Element | null = el;
    while (n) {
      const c = parse(getComputedStyle(n).backgroundColor);
      if (c && c.a > 0.9) return c.rgb;
      n = n.parentElement;
    }
    return [255, 255, 255];
  };
  const ratio = (f: number[], b: number[]) => {
    let x = lum(f);
    let y = lum(b);
    if (x < y) [x, y] = [y, x];
    return (x + 0.05) / (y + 0.05);
  };

  const section = document.querySelector(".campus-section");
  if (!section) return { error: "campus section missing", samples: [] as any[] };

  const samples: { text: string; ratio: number }[] = [];
  for (const el of Array.from(section.querySelectorAll("p, span, h2, h3, h4"))) {
    const text = (el.textContent || "").trim();
    if (text.length < 8) continue;
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") continue;
    const photoHeader = el.closest("div.relative");
    if (photoHeader && photoHeader.querySelector("img")) continue;
    const fg = parse(cs.color);
    if (!fg) continue;
    const bg = bgOf(el);
    const eff = fg.a < 1 ? fg.rgb.map((v, i) => v * fg.a + bg[i] * (1 - fg.a)) : fg.rgb;
    samples.push({ text: text.slice(0, 40), ratio: ratio(eff, bg) });
  }
  return { error: null, samples };
};

for (const mode of ["light", "dark"] as const) {
  test(`campus section text clears 4.5:1 in ${mode} mode`, async ({ page }) => {
    await page.goto("/resources");
    await page.waitForTimeout(1200);
    if (mode === "dark") {
      await page.evaluate("document.documentElement.classList.add('dark')");
      await page.waitForTimeout(500);
    }

    const result = await page.evaluate(measure);
    expect(result.error).toBeNull();
    expect(result.samples.length).toBeGreaterThan(5);

    const failing = result.samples.filter((s) => s.ratio < 4.5);
    expect(failing, `below 4.5:1 -> ${JSON.stringify(failing)}`).toEqual([]);
  });
}

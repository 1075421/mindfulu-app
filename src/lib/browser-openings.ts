export const BROWSER_OPENINGS_KEY = "mindfulu_browser_openings";

// Shared across footer remounts and React StrictMode; a reload creates a new module instance.
let documentCount: number | null | undefined;

export function countBrowserOpening(): number | null {
  if (documentCount !== undefined) return documentCount;
  try {
    const raw = window.localStorage.getItem(BROWSER_OPENINGS_KEY);
    let parsed: unknown = 0;
    if (raw !== null) {
      try { parsed = JSON.parse(raw); } catch { parsed = 0; }
    }
    const previous = typeof parsed === "number" && Number.isSafeInteger(parsed) && parsed >= 0
      ? parsed : 0;
    if (previous >= Number.MAX_SAFE_INTEGER) return (documentCount = null);
    const next = previous + 1;
    window.localStorage.setItem(BROWSER_OPENINGS_KEY, String(next));
    documentCount = window.localStorage.getItem(BROWSER_OPENINGS_KEY) === String(next) ? next : null;
  } catch {
    documentCount = null;
  }
  return documentCount;
}
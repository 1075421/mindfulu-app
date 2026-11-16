import { useState, useCallback } from "react";
import { readRecords, writeRecords, STORAGE_ERROR } from "@/lib/wellness-storage";
import { toast } from "@/hooks/use-toast";

const STORAGE_KEY = "mindfulu-saved-resources";

/**
 * Listings retired from the Resource Library. Anyone who bookmarked them while
 * they were still listed should not keep seeing them on Saved Resources or the
 * Dashboard, so they are dropped when bookmarks are read back.
 */
const RETIRED_RESOURCES: Array<{ name: string; host: string }> = [
  { name: "ChatGPT", host: "chatgpt.com" },
  { name: "Woebot", host: "woebothealth.com" },
];

function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "").toLowerCase();
  } catch {
    return "";
  }
}

function isRetiredResource(record: SavedResource): boolean {
  const name = record.name.trim().toLowerCase();
  const host = hostOf(record.url);
  return RETIRED_RESOURCES.some(
    (r) => name === r.name.toLowerCase() || (host !== "" && (host === r.host || host.endsWith(`.${r.host}`))),
  );
}

export interface SavedResource {
  name: string;
  url: string;
  category: string;
  savedAt: number;
}

export function getSavedResources(): SavedResource[] {
  return readRecords(STORAGE_KEY, (v): v is SavedResource => {
    if (!v || typeof v !== "object") return false;
    const r = v as Record<string, unknown>;
    return typeof r.name === "string" && typeof r.url === "string" && /^https?:\/\//.test(r.url) && typeof r.category === "string" && typeof r.savedAt === "number" && Number.isFinite(r.savedAt);
  }).filter((record) => !isRetiredResource(record));
}

export function isResourceSaved(name: string): boolean {
  return getSavedResources().some((r) => r.name === name);
}

export function useSavedResources() {
  const [saved, setSaved] = useState<SavedResource[]>(getSavedResources);

  const toggle = useCallback((name: string, url: string, category: string) => {
    const prev = getSavedResources();
      const exists = prev.some((r) => r.name === name);
      const next = exists
        ? prev.filter((r) => r.name !== name)
        : [...prev, { name, url, category, savedAt: Date.now() }];
      if (writeRecords(STORAGE_KEY, next)) { setSaved(next); return true; }
      toast({ title: "Bookmark not changed", description: STORAGE_ERROR, variant: "destructive" });
      return false;
  }, []);

  const isSaved = useCallback(
    (name: string) => saved.some((r) => r.name === name),
    [saved]
  );

  return { saved, toggle, isSaved };
}

import { useState, useCallback } from "react";
import { readRecords, writeRecords, STORAGE_ERROR } from "@/lib/wellness-storage";
import { toast } from "@/hooks/use-toast";

const STORAGE_KEY = "mindfulu-saved-resources";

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
  });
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

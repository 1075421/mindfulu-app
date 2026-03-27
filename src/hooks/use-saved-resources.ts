import { useState, useCallback } from "react";

const STORAGE_KEY = "mindfulu-saved-resources";

export interface SavedResource {
  name: string;
  url: string;
  category: string;
  savedAt: number;
}

export function getSavedResources(): SavedResource[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

export function isResourceSaved(name: string): boolean {
  return getSavedResources().some((r) => r.name === name);
}

export function useSavedResources() {
  const [saved, setSaved] = useState<SavedResource[]>(getSavedResources);

  const toggle = useCallback((name: string, url: string, category: string) => {
    setSaved((prev) => {
      const exists = prev.some((r) => r.name === name);
      const next = exists
        ? prev.filter((r) => r.name !== name)
        : [...prev, { name, url, category, savedAt: Date.now() }];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const isSaved = useCallback(
    (name: string) => saved.some((r) => r.name === name),
    [saved]
  );

  return { saved, toggle, isSaved };
}

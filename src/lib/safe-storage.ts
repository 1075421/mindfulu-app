/**
 * localStorage helpers that never throw.
 * Used so quota errors, disabled storage, or malformed values
 * can't break panels that persist filters.
 */

export const safeGet = (key: string): string | null => {
  try {
    return typeof window !== "undefined" ? window.localStorage.getItem(key) : null;
  } catch {
    return null;
  }
};

export const safeSet = (key: string, value: string): void => {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* ignore quota / access errors */
  }
};

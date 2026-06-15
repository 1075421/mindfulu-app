import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type TextSize = "sm" | "base" | "lg" | "xl";

interface AccessibilitySettings {
  textSize: TextSize;
  readableFont: boolean;
  reducedMotion: boolean;
}

interface AccessibilityContextValue extends AccessibilitySettings {
  setTextSize: (s: TextSize) => void;
  setReadableFont: (v: boolean) => void;
  setReducedMotion: (v: boolean) => void;
  reset: () => void;
}

const STORAGE_KEY = "mindfulu:a11y";
const defaults: AccessibilitySettings = {
  textSize: "base",
  readableFont: false,
  reducedMotion: false,
};

const AccessibilityContext = createContext<AccessibilityContextValue | null>(null);

export const AccessibilityProvider = ({ children }: { children: ReactNode }) => {
  const [settings, setSettings] = useState<AccessibilitySettings>(defaults);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setSettings({ ...defaults, ...JSON.parse(raw) });
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-text-size", settings.textSize);
    root.setAttribute("data-readable-font", String(settings.readableFont));
    root.setAttribute("data-reduced-motion", String(settings.reducedMotion));
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      /* ignore */
    }
  }, [settings]);

  const value: AccessibilityContextValue = {
    ...settings,
    setTextSize: (textSize) => setSettings((s) => ({ ...s, textSize })),
    setReadableFont: (readableFont) => setSettings((s) => ({ ...s, readableFont })),
    setReducedMotion: (reducedMotion) => setSettings((s) => ({ ...s, reducedMotion })),
    reset: () => setSettings(defaults),
  };

  return (
    <AccessibilityContext.Provider value={value}>{children}</AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) throw new Error("useAccessibility must be used within AccessibilityProvider");
  return ctx;
};

import { safeSet } from "@/lib/safe-storage";
import { localDay } from "@/lib/wellness-storage";
const STORAGE_KEY = "mindfulpath_analytics";

interface AnalyticsData {
  pageViews: number;
  sectionViews: Record<string, number>;
  contactSubmissions: number;
  visitDates: string[];
  firstVisit: string;
}

const getDefaultData = (): AnalyticsData => ({
  pageViews: 0,
  sectionViews: {},
  contactSubmissions: 0,
  visitDates: [],
  firstVisit: new Date().toISOString(),
});

export const getAnalytics = (): AnalyticsData => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const data = JSON.parse(raw);
      if (typeof data.pageViews === "number" && data.sectionViews && typeof data.sectionViews === "object" && Array.isArray(data.visitDates) && typeof data.contactSubmissions === "number") return data;
    }
  } catch {}
  return getDefaultData();
};

const save = (data: AnalyticsData) => {
  safeSet(STORAGE_KEY, JSON.stringify(data));
};

export const trackPageView = () => {
  const data = getAnalytics();
  data.pageViews += 1;
  const today = localDay();
  if (!data.visitDates.includes(today)) {
    data.visitDates.push(today);
  }
  save(data);
};

export const trackSectionView = (section: string) => {
  const data = getAnalytics();
  data.sectionViews[section] = (data.sectionViews[section] || 0) + 1;
  save(data);
};

export const trackContactSubmission = () => {
  const data = getAnalytics();
  data.contactSubmissions += 1;
  save(data);
};

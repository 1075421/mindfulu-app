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
    if (raw) return JSON.parse(raw);
  } catch {}
  return getDefaultData();
};

const save = (data: AnalyticsData) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const trackPageView = () => {
  const data = getAnalytics();
  data.pageViews += 1;
  const today = new Date().toISOString().split("T")[0];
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

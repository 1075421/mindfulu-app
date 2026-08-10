import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ComposedChart, Area, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";
import { MousePointerClick, Eye, TrendingUp, ArrowUpDown, RefreshCw, AlertCircle, SearchX, Database, Lock, LogOut } from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useSession } from "@/hooks/use-session";
import { safeGet, safeSet } from "@/lib/safe-storage";

interface Row {
  keys: string[];
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
}

interface Site {
  siteUrl: string;
  permissionLevel?: string;
}

const STORAGE_KEY = "mindfulu-gsc-site";
const DAYS_STORAGE_KEY = "mindfulu-gsc-days";
const SITE_PARAM = "site";
const DAYS_PARAM = "days";
const DEFAULT_DAYS = 28;

const parseDays = (value: string | null | undefined): number | null => {
  if (!value) return null;
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : null;
};

const readInitialSite = (): string => {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get(SITE_PARAM);
    if (fromUrl) return fromUrl;
  } catch {
    /* ignore */
  }
  return safeGet(STORAGE_KEY) || "";
};

const readInitialDays = (): number => {
  try {
    const fromUrl = parseDays(new URLSearchParams(window.location.search).get(DAYS_PARAM));
    if (fromUrl) return fromUrl;
  } catch {
    /* ignore */
  }
  return parseDays(safeGet(DAYS_STORAGE_KEY)) ?? DEFAULT_DAYS;
};

const GSCPerformancePanel = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sites, setSites] = useState<Site[]>([]);
  const [siteUrl, setSiteUrl] = useState<string>(readInitialSite);
  const [days, setDays] = useState<number>(readInitialDays);
  const [rows, setRows] = useState<Row[]>([]);
  const [topQueries, setTopQueries] = useState<Row[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sitesError, setSitesError] = useState<string | null>(null);
  const loadingRef = useRef(false);

  // Keep the URL query string (and localStorage) in sync with the active filters.
  useEffect(() => {
    if (siteUrl) safeSet(STORAGE_KEY, siteUrl);
    safeSet(DAYS_STORAGE_KEY, String(days));
    const next = new URLSearchParams(searchParams);
    const currentSite = next.get(SITE_PARAM) || "";
    const currentDays = next.get(DAYS_PARAM) || "";
    let changed = false;

    if (siteUrl) {
      if (currentSite !== siteUrl) { next.set(SITE_PARAM, siteUrl); changed = true; }
    } else if (currentSite) {
      next.delete(SITE_PARAM);
      changed = true;
    }

    if (currentDays !== String(days)) { next.set(DAYS_PARAM, String(days)); changed = true; }

    if (changed) setSearchParams(next, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [siteUrl, days]);

  // Adopt filters when the URL changes (back/forward, shared link).
  useEffect(() => {
    const urlSite = searchParams.get(SITE_PARAM);
    if (urlSite && urlSite !== siteUrl) {
      setSiteUrl(urlSite);
      safeSet(STORAGE_KEY, urlSite);
    }
    const urlDays = parseDays(searchParams.get(DAYS_PARAM));
    if (urlDays && urlDays !== days) {
      setDays(urlDays);
      safeSet(DAYS_STORAGE_KEY, String(urlDays));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const applySite = useCallback((value: string) => {
    setSiteUrl(value);
    safeSet(STORAGE_KEY, value);
  }, []);

  const applyDays = useCallback((value: number) => {
    setDays(value);
    safeSet(DAYS_STORAGE_KEY, String(value));
  }, []);


  const loadSites = async (): Promise<Site[]> => {
    setLoading(true);
    setError(null);
    setSitesError(null);
    try {
      const { data, error } = await supabase.functions.invoke("gsc-performance", {
        body: { action: "sites" },
      });
      if (error) {
        setSitesError(error.message);
        return [];
      }
      const entries: Site[] = data?.siteEntry ?? [];
      setSites(entries);
      if (!entries.length) {
        setSitesError("No verified sites found in this Google Search Console account.");
        return [];
      }
      if (!siteUrl && entries.length) {
        applySite(entries[0].siteUrl);
      }
      return entries;
    } catch (e: any) {
      setSitesError(e.message || "Failed to load sites.");
      return [];
    } finally {
      setLoading(false);
    }
  };

  const loadData = async (targetSiteUrl?: string, targetDays?: number) => {
    const target = targetSiteUrl || siteUrl;
    const rangeDays = targetDays ?? days;
    if (!target) return;
    setLoading(true);
    setError(null);
    try {
      const [byDate, byQuery] = await Promise.all([
        supabase.functions.invoke("gsc-performance", {
          body: { siteUrl: target, days: rangeDays, dimensions: ["date"] },
        }),
        supabase.functions.invoke("gsc-performance", {
          body: { siteUrl: target, days: rangeDays, dimensions: ["query"], rowLimit: 10 },
        }),
      ]);
      if (byDate.error) throw new Error(byDate.error.message);
      if (byQuery.error) throw new Error(byQuery.error.message);
      setRows(byDate.data?.rows ?? []);
      setTopQueries((byQuery.data?.rows ?? []).slice(0, 10));
    } catch (e: any) {
      setError(e.message || "Failed to load Search Console data.");
    } finally {
      setLoading(false);
    }
  };

  const handleRetry = async () => {
    if (loadingRef.current) return;
    loadingRef.current = true;
    try {
      if (sitesError || sites.length === 0) {
        const entries = await loadSites();
        if (entries.length > 0) {
          const current = entries.find((s) => s.siteUrl === siteUrl)?.siteUrl || entries[0].siteUrl;
          if (current !== siteUrl) {
            applySite(current);
          }
          await loadData(current, days);
        }
        return;
      }
      if (siteUrl) {
        await loadData(siteUrl, days);
      }
    } finally {
      loadingRef.current = false;
    }
  };

  useEffect(() => { loadSites(); }, []);
  useEffect(() => { if (siteUrl) loadData(siteUrl, days); /* eslint-disable-next-line */ }, [siteUrl, days]);

  // Cross-tab sync: react to filter changes made in other tabs
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      try {
        if (e.storageArea && e.storageArea !== window.localStorage) return;
        if (e.key === STORAGE_KEY) {
          const next = e.newValue || "";
          if (next && next !== siteUrl) setSiteUrl(next);
        } else if (e.key === DAYS_STORAGE_KEY) {
          const n = Number(e.newValue);
          if (Number.isFinite(n) && n > 0 && n !== days) setDays(n);
        }
      } catch {
        /* ignore malformed events */
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [siteUrl, days]);

  const totals = useMemo(() => {
    return rows.reduce(
      (acc, r) => ({
        clicks: acc.clicks + r.clicks,
        impressions: acc.impressions + r.impressions,
        positionWeighted: acc.positionWeighted + (r.position || 0) * r.impressions,
      }),
      { clicks: 0, impressions: 0, positionWeighted: 0 },
    );
  }, [rows]);

  const avgCtr = totals.impressions ? (totals.clicks / totals.impressions) * 100 : 0;
  const avgPosition = totals.impressions ? totals.positionWeighted / totals.impressions : 0;

  const chartData = rows.map((r) => ({
    date: r.keys[0],
    clicks: r.clicks,
    impressions: r.impressions,
    position: r.position ? Number(r.position.toFixed(2)) : null,
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-8"
    >
      <Card className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-serif font-bold text-foreground">Search Performance</h2>
            <p className="text-sm text-muted-foreground">Google Search Console — clicks & impressions</p>
          </div>
          <Button onClick={() => loadData(siteUrl, days)} variant="outline" size="sm" disabled={loading || !siteUrl}>
            <RefreshCw className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 mb-6">
          <div>
            <Label htmlFor="gsc-site" className="text-xs flex items-center gap-2">
              Site
              {loading && sites.length === 0 && (
                <RefreshCw className="w-3 h-3 text-muted-foreground animate-spin" />
              )}
            </Label>
            {sites.length > 0 ? (
              <Select
                value={siteUrl}
                onValueChange={(v) => applySite(v)}
              >
                <SelectTrigger id="gsc-site"><SelectValue placeholder="Select a site" /></SelectTrigger>
                <SelectContent>
                  {sites.map((s) => (
                    <SelectItem key={s.siteUrl} value={s.siteUrl}>{s.siteUrl}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : (
              <Input
                id="gsc-site"
                value={siteUrl}
                placeholder="https://example.com/"
                onChange={(e) => setSiteUrl(e.target.value)}
                onBlur={() => safeSet(STORAGE_KEY, siteUrl)}
              />
            )}
          </div>
          <div>
            <Label htmlFor="gsc-range" className="text-xs">Range</Label>
            <Select value={String(days)} onValueChange={(v) => { const n = Number(v); if (Number.isFinite(n) && n > 0) applyDays(n); }}>
              <SelectTrigger id="gsc-range"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="7">Last 7 days</SelectItem>
                <SelectItem value="28">Last 28 days</SelectItem>
                <SelectItem value="90">Last 90 days</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {sitesError && !sites.length && (
          <div className="flex items-start gap-2 p-3 rounded-lg bg-destructive/10 text-destructive text-sm mb-4">
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
            <div className="flex-1">
              <p className="font-medium">No Search Console sites connected.</p>
              <p className="text-xs opacity-80 mt-1">{sitesError}</p>
              <p className="text-xs opacity-80 mt-1">
                Verify a site in Google Search Console, then retry.
              </p>
            </div>
            <Button onClick={handleRetry} variant="outline" size="sm" disabled={loading}>
              <RefreshCw className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`} />
              Retry
            </Button>
          </div>
        )}

        {error && (
          <div className="flex items-start gap-2 p-3 rounded-lg bg-destructive/10 text-destructive text-sm mb-4">
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
            <div className="flex-1">
              <p className="font-medium">Couldn't load Search Console data.</p>
              <p className="text-xs opacity-80 mt-1">{error}</p>
              <p className="text-xs opacity-80 mt-1">
                Make sure the site is verified in your Google Search Console account and the selected date range includes data.
              </p>
            </div>
            <Button onClick={handleRetry} variant="outline" size="sm" disabled={loading || !siteUrl}>
              <RefreshCw className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`} />
              Retry
            </Button>
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <Card className="p-4">
            <MousePointerClick className="w-4 h-4 text-primary mb-2" />
            <p className="text-2xl font-serif font-bold">{totals.clicks.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground">Clicks</p>
          </Card>
          <Card className="p-4">
            <Eye className="w-4 h-4 text-primary mb-2" />
            <p className="text-2xl font-serif font-bold">{totals.impressions.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground">Impressions</p>
          </Card>
          <Card className="p-4">
            <TrendingUp className="w-4 h-4 text-primary mb-2" />
            <p className="text-2xl font-serif font-bold">{avgCtr.toFixed(2)}%</p>
            <p className="text-xs text-muted-foreground">Avg CTR</p>
          </Card>
          <Card className="p-4">
            <ArrowUpDown className="w-4 h-4 text-primary mb-2" />
            <p className="text-2xl font-serif font-bold">{avgPosition ? avgPosition.toFixed(1) : "—"}</p>
            <p className="text-xs text-muted-foreground">Avg Position</p>
          </Card>
        </div>

        <div className="h-64 w-full mb-6">
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={chartData}>
                <defs>
                  <linearGradient id="gClicks" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gImps" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--muted-foreground))" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(var(--muted-foreground))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="date" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis yAxisId="left" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis yAxisId="pos" orientation="right" reversed domain={[1, "dataMax + 5"]} hide />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                  formatter={(value: any, name: string) =>
                    name === "position" ? [Number(value).toFixed(1), "Avg position"] : [value, name]
                  }
                />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Area yAxisId="right" type="monotone" dataKey="impressions" stroke="hsl(var(--muted-foreground))" fill="url(#gImps)" />
                <Area yAxisId="left" type="monotone" dataKey="clicks" stroke="hsl(var(--primary))" fill="url(#gClicks)" />
                <Line yAxisId="pos" type="monotone" dataKey="position" stroke="hsl(var(--destructive))" strokeWidth={2} dot={false} connectNulls />
              </ComposedChart>
            </ResponsiveContainer>
          ) : (
            <Card className="h-full flex flex-col items-center justify-center gap-3 p-6 border border-dashed border-border bg-muted/20">
              {loading ? (
                <div className="w-full h-full p-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-3">
                    <Skeleton className="h-3 w-16 rounded" />
                    <Skeleton className="h-3 w-16 rounded" />
                    <Skeleton className="h-3 w-16 rounded" />
                  </div>
                  <div className="flex-1 flex items-end justify-between gap-2 px-2">
                    {[35, 55, 25, 70, 45, 60, 30, 80, 50, 40, 65, 35].map((h, i) => (
                      <Skeleton
                        key={i}
                        className="w-full rounded-t"
                        style={{ height: `${h}%`, opacity: 0.4 + (i % 3) * 0.2 }}
                      />
                    ))}
                  </div>
                  <div className="flex justify-between gap-2">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <Skeleton key={i} className="h-2 w-12 rounded" />
                    ))}
                  </div>
                </div>
              ) : error ? (
                <>
                  <AlertCircle className="w-6 h-6 text-destructive" />
                  <p className="text-sm text-destructive font-medium">Unable to load chart data</p>
                  <p className="text-xs text-muted-foreground max-w-xs text-center">
                    Fix the error above and try again.
                  </p>
                  <Button onClick={handleRetry} variant="outline" size="sm" disabled={loading || !siteUrl}>
                    <RefreshCw className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`} />
                    Retry
                  </Button>
                </>
              ) : (
                <>
                  <Database className="w-6 h-6 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground font-medium">No performance data for this range</p>
                  <p className="text-xs text-muted-foreground max-w-xs text-center">
                    Try selecting a different date range or verify that the site has indexed search traffic.
                  </p>
                  <Button onClick={handleRetry} variant="outline" size="sm" disabled={loading || !siteUrl}>
                    <RefreshCw className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`} />
                    Retry
                  </Button>
                </>
              )}
            </Card>
          )}
        </div>

        {topQueries.length > 0 ? (
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-3">Top queries</h3>
            <div className="overflow-hidden rounded-lg border border-border">
              <table className="w-full text-sm">
                <thead className="bg-muted/50 text-xs text-muted-foreground">
                  <tr>
                    <th className="text-left p-2 font-medium">Query</th>
                    <th className="text-right p-2 font-medium">Clicks</th>
                    <th className="text-right p-2 font-medium">Impr.</th>
                    <th className="text-right p-2 font-medium">CTR</th>
                    <th className="text-right p-2 font-medium">Pos.</th>
                  </tr>
                </thead>
                <tbody>
                  {topQueries.map((q) => (
                    <tr key={q.keys[0]} className="border-t border-border">
                      <td className="p-2 truncate max-w-[200px]">{q.keys[0]}</td>
                      <td className="p-2 text-right">{q.clicks}</td>
                      <td className="p-2 text-right">{q.impressions}</td>
                      <td className="p-2 text-right">{(q.ctr * 100).toFixed(1)}%</td>
                      <td className="p-2 text-right">{q.position.toFixed(1)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : loading ? (
          <Card className="flex flex-col gap-3 p-4 border border-dashed border-border bg-muted/20">
            <Skeleton className="h-4 w-32 rounded" />
            <div className="rounded-lg border border-border overflow-hidden">
              <div className="grid grid-cols-5 gap-2 p-2 bg-muted/50">
                <Skeleton className="h-3 w-full rounded" />
                <Skeleton className="h-3 w-10 rounded justify-self-end" />
                <Skeleton className="h-3 w-10 rounded justify-self-end" />
                <Skeleton className="h-3 w-10 rounded justify-self-end" />
                <Skeleton className="h-3 w-10 rounded justify-self-end" />
              </div>
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="grid grid-cols-5 gap-2 p-2 border-t border-border items-center">
                  <Skeleton className="h-3 w-full rounded" />
                  <Skeleton className="h-3 w-8 rounded justify-self-end" />
                  <Skeleton className="h-3 w-8 rounded justify-self-end" />
                  <Skeleton className="h-3 w-10 rounded justify-self-end" />
                  <Skeleton className="h-3 w-6 rounded justify-self-end" />
                </div>
              ))}
            </div>
          </Card>
        ) : !error && sites.length > 0 ? (
          <Card className="flex flex-col items-center justify-center gap-2 p-6 border border-dashed border-border bg-muted/20">
            <SearchX className="w-5 h-5 text-muted-foreground" />
            <p className="text-sm text-muted-foreground font-medium">No top queries for this range</p>
            <p className="text-xs text-muted-foreground max-w-xs text-center">
              Search queries will appear once the site starts getting impressions.
            </p>
            <Button onClick={handleRetry} variant="outline" size="sm" disabled={loading || !siteUrl}>
              <RefreshCw className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`} />
              Retry
            </Button>
          </Card>
        ) : null}
      </Card>
    </motion.div>
  );
};

/** Search Console data is owner-only, so the panel renders behind an auth gate. */
const GSCPerformanceSection = () => {
  const { session, loading } = useSession();

  if (loading) {
    return (
      <Card className="p-6 mb-8">
        <Skeleton className="h-6 w-48 mb-2" />
        <Skeleton className="h-4 w-72" />
      </Card>
    );
  }

  if (!session) {
    return (
      <Card className="p-6 mb-8 text-center">
        <Lock className="w-8 h-8 mx-auto mb-3 text-muted-foreground" />
        <h2 className="text-xl font-serif font-bold text-foreground mb-1">Search Performance</h2>
        <p className="text-sm text-muted-foreground mb-4 max-w-md mx-auto">
          Google Search Console analytics are private to the site owner. Sign in to view clicks,
          impressions, and top queries.
        </p>
        <Button asChild variant="outline" size="sm">
          <Link to="/auth">Sign in</Link>
        </Button>
      </Card>
    );
  }

  return (
    <div className="mb-8">
      <GSCPerformancePanel />
      <div className="flex justify-end mt-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => supabase.auth.signOut()}
          className="text-muted-foreground"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Sign out
        </Button>
      </div>
    </div>
  );
};

export default GSCPerformanceSection;


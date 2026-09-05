// Edge function: proxies Google Search Console Search Analytics via Lovable connector gateway
import { createClient } from "npm:@supabase/supabase-js@2";
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const GATEWAY = "https://connector-gateway.lovable.dev/google_search_console";

const ALLOWED_ACTIONS = new Set(["query", "sites"]);
const ALLOWED_DIMENSIONS = new Set([
  "date",
  "query",
  "page",
  "country",
  "device",
  "searchAppearance",
]);
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const MAX_SITE_URL_LEN = 2048;
const MAX_HISTORY_DAYS = 490; // GSC retains ~16 months
const MIN_ISO_DATE = "2000-01-01";

function jsonResponse(payload: unknown, status: number) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}
const jsonError = (message: string, status = 400) => jsonResponse({ error: message }, status);

function parseIsoDate(s: string): Date | null {
  if (!ISO_DATE.test(s)) return null;
  const d = new Date(`${s}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return null;
  // Round-trip check to reject values like 2024-02-31
  if (d.toISOString().slice(0, 10) !== s) return null;
  return d;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }
  if (req.method !== "POST") {
    return jsonError("Method not allowed", 405);
  }

  // Require an authenticated user session before touching Search Console data
  const authHeader = req.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    return jsonError("Unauthorized", 401);
  }
  const token = authHeader.slice("Bearer ".length).trim();
  const supabase = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_ANON_KEY") ?? "",
    { global: { headers: { Authorization: authHeader } } },
  );
  const { data: claimsData, error: claimsError } = await supabase.auth.getClaims(token);
  const claims = claimsData?.claims as
    | { sub?: string; role?: string; email?: string }
    | undefined;
  if (claimsError || !claims?.sub || claims.role !== "authenticated") {
    return jsonError("Unauthorized", 401);
  }

  // Owner allow-list: only explicitly approved owner accounts may access GSC data
  const ownerEmails = (Deno.env.get("OWNER_EMAILS") ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  const callerEmail = claims.email?.toLowerCase();
  if (ownerEmails.length === 0 || !callerEmail || !ownerEmails.includes(callerEmail)) {
    return jsonError("Forbidden", 403);
  }


  const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
  const GSC_KEY = Deno.env.get("GOOGLE_SEARCH_CONSOLE_API_KEY");
  if (!LOVABLE_API_KEY || !GSC_KEY) {
    return jsonError("Google Search Console connector is not configured.", 500);
  }

  const authHeaders = {
    Authorization: `Bearer ${LOVABLE_API_KEY}`,
    "X-Connection-Api-Key": GSC_KEY,
    "Content-Type": "application/json",
  };

  const gatewayFetch = async (url: string, init?: RequestInit) => {
    try {
      return await fetch(url, init);
    } catch {
      return null;
    }
  };

  const fetchAllowedSites = async (): Promise<string[] | null> => {
    const r = await gatewayFetch(`${GATEWAY}/webmasters/v3/sites`, { headers: authHeaders });
    if (!r) return null;
    if (!r.ok) return null;
    const data = await r.json().catch(() => null);
    if (!data || !Array.isArray((data as { siteEntry?: unknown }).siteEntry)) return [];
    return (data as { siteEntry: Array<{ siteUrl?: unknown }> }).siteEntry
      .map((e) => e?.siteUrl)
      .filter((s): s is string => typeof s === "string");
  };

  // Parse body safely
  const contentType = req.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return jsonError("Content-Type must be application/json");
  }
  const rawText = await req.text();
  if (rawText.length > 8192) {
    return jsonError("Request body too large");
  }
  let body: Record<string, unknown> = {};
  if (rawText.trim().length > 0) {
    try {
      const parsed = JSON.parse(rawText);
      if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
        return jsonError("Request body must be a JSON object");
      }
      body = parsed as Record<string, unknown>;
    } catch {
      return jsonError("Invalid JSON in request body");
    }
  }

  const action = typeof body.action === "string" ? body.action : "query";
  if (!ALLOWED_ACTIONS.has(action)) {
    return jsonError(`Unsupported action: ${action}`);
  }

  try {
    if (action === "sites") {
      const r = await gatewayFetch(`${GATEWAY}/webmasters/v3/sites`, { headers: authHeaders });
      if (!r) return jsonError("Upstream request failed", 502);
      const text = await r.text();
      return new Response(text, {
        status: r.status,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // action === "query"

    // siteUrl
    const siteUrl = body.siteUrl;
    if (typeof siteUrl !== "string" || siteUrl.length === 0 || siteUrl.length > MAX_SITE_URL_LEN) {
      return jsonError("siteUrl must be a non-empty string up to 2048 chars");
    }
    // Basic shape check: sc-domain:example.com or an absolute http(s) URL
    const isDomainProp = siteUrl.startsWith("sc-domain:");
    if (!isDomainProp) {
      try {
        const u = new URL(siteUrl);
        if (u.protocol !== "http:" && u.protocol !== "https:") {
          return jsonError("siteUrl must use http(s) or sc-domain: scheme");
        }
      } catch {
        return jsonError("siteUrl is not a valid URL");
      }
    }

    // Allow-list against the connected account's own sites
    const allowedSites = await fetchAllowedSites();
    if (allowedSites === null) {
      return jsonError("Failed to verify site ownership with upstream", 502);
    }
    if (!allowedSites.includes(siteUrl)) {
      return jsonError("siteUrl is not authorized for this connection", 403);
    }

    // days
    let days = 28;
    if (body.days !== undefined) {
      if (typeof body.days !== "number" || !Number.isFinite(body.days) || body.days < 1 || body.days > MAX_HISTORY_DAYS) {
        return jsonError(`days must be an integer between 1 and ${MAX_HISTORY_DAYS}`);
      }
      days = Math.floor(body.days);
    }

    // rowLimit
    let rowLimit = 1000;
    if (body.rowLimit !== undefined) {
      if (typeof body.rowLimit !== "number" || !Number.isFinite(body.rowLimit) || body.rowLimit < 1 || body.rowLimit > 25000) {
        return jsonError("rowLimit must be an integer between 1 and 25000");
      }
      rowLimit = Math.floor(body.rowLimit);
    }

    // startRow
    let startRow: number | undefined;
    if (body.startRow !== undefined) {
      if (typeof body.startRow !== "number" || !Number.isFinite(body.startRow) || body.startRow < 0 || body.startRow > 100000) {
        return jsonError("startRow must be an integer between 0 and 100000");
      }
      startRow = Math.floor(body.startRow);
    }

    // dimensions
    let dimensions: string[] = ["date"];
    if (body.dimensions !== undefined) {
      if (!Array.isArray(body.dimensions) || body.dimensions.length === 0 || body.dimensions.length > 4) {
        return jsonError("dimensions must be a non-empty array (max 4)");
      }
      const seen = new Set<string>();
      for (const d of body.dimensions) {
        if (typeof d !== "string" || !ALLOWED_DIMENSIONS.has(d)) {
          return jsonError(`invalid dimension: ${String(d)}`);
        }
        if (seen.has(d)) return jsonError(`duplicate dimension: ${d}`);
        seen.add(d);
      }
      dimensions = body.dimensions as string[];
    }

    // searchType (optional)
    const ALLOWED_TYPES = new Set(["web", "image", "video", "news", "discover", "googleNews"]);
    let searchType: string | undefined;
    if (body.searchType !== undefined) {
      if (typeof body.searchType !== "string" || !ALLOWED_TYPES.has(body.searchType)) {
        return jsonError("searchType is invalid");
      }
      searchType = body.searchType;
    }

    // dataState (optional)
    const ALLOWED_DATA_STATES = new Set(["final", "all"]);
    let dataState: string | undefined;
    if (body.dataState !== undefined) {
      if (typeof body.dataState !== "string" || !ALLOWED_DATA_STATES.has(body.dataState)) {
        return jsonError("dataState must be 'final' or 'all'");
      }
      dataState = body.dataState;
    }

    // Dates: compute defaults, then validate ordering + range
    const today = new Date();
    const defaultEnd = new Date(today);
    defaultEnd.setUTCDate(defaultEnd.getUTCDate() - 2);
    const defaultStart = new Date(defaultEnd);
    defaultStart.setUTCDate(defaultEnd.getUTCDate() - (days - 1));
    const fmt = (d: Date) => d.toISOString().slice(0, 10);

    let startDateStr = fmt(defaultStart);
    let endDateStr = fmt(defaultEnd);

    if (body.startDate !== undefined) {
      if (typeof body.startDate !== "string") return jsonError("startDate must be a string");
      const d = parseIsoDate(body.startDate);
      if (!d || body.startDate < MIN_ISO_DATE) return jsonError("startDate must be a valid YYYY-MM-DD");
      startDateStr = body.startDate;
    }
    if (body.endDate !== undefined) {
      if (typeof body.endDate !== "string") return jsonError("endDate must be a string");
      const d = parseIsoDate(body.endDate);
      if (!d || body.endDate < MIN_ISO_DATE) return jsonError("endDate must be a valid YYYY-MM-DD");
      endDateStr = body.endDate;
    }
    const startD = parseIsoDate(startDateStr)!;
    const endD = parseIsoDate(endDateStr)!;
    if (startD.getTime() > endD.getTime()) {
      return jsonError("startDate must be on or before endDate");
    }
    const spanDays = Math.round((endD.getTime() - startD.getTime()) / 86400000) + 1;
    if (spanDays > MAX_HISTORY_DAYS) {
      return jsonError(`date range too large (max ${MAX_HISTORY_DAYS} days)`);
    }

    const query: Record<string, unknown> = {
      startDate: startDateStr,
      endDate: endDateStr,
      dimensions,
      rowLimit,
    };
    if (startRow !== undefined) query.startRow = startRow;
    if (searchType !== undefined) query.type = searchType;
    if (dataState !== undefined) query.dataState = dataState;

    const encodedSite = encodeURIComponent(siteUrl);
    const r = await gatewayFetch(
      `${GATEWAY}/webmasters/v3/sites/${encodedSite}/searchAnalytics/query`,
      { method: "POST", headers: authHeaders, body: JSON.stringify(query) },
    );
    if (!r) return jsonError("Upstream request failed", 502);
    const text = await r.text();
    return new Response(text, {
      status: r.status,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (_err) {
    return jsonError("Internal error", 500);
  }
});

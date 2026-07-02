// Edge function: proxies Google Search Console Search Analytics via Lovable connector gateway
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const GATEWAY = "https://connector-gateway.lovable.dev/google_search_console";

const ALLOWED_DIMENSIONS = new Set([
  "date",
  "query",
  "page",
  "country",
  "device",
  "searchAppearance",
]);
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function jsonError(message: string, status = 400) {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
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

  const fetchAllowedSites = async (): Promise<string[]> => {
    const r = await fetch(`${GATEWAY}/webmasters/v3/sites`, { headers: authHeaders });
    if (!r.ok) return [];
    const data = await r.json().catch(() => ({}));
    const entries = Array.isArray(data?.siteEntry) ? data.siteEntry : [];
    return entries
      .map((e: { siteUrl?: string }) => e?.siteUrl)
      .filter((s: unknown): s is string => typeof s === "string");
  };

  try {
    const body = await req.json().catch(() => ({}));
    const action = body.action ?? "query";

    if (action === "sites") {
      const r = await fetch(`${GATEWAY}/webmasters/v3/sites`, { headers: authHeaders });
      const text = await r.text();
      return new Response(text, {
        status: r.status,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (action !== "query") return jsonError("Unsupported action");

    // Validate siteUrl against the connected account's own sites (server-side allow-list)
    const siteUrl: unknown = body.siteUrl;
    if (typeof siteUrl !== "string" || siteUrl.length === 0 || siteUrl.length > 2048) {
      return jsonError("siteUrl is required");
    }
    const allowedSites = await fetchAllowedSites();
    if (!allowedSites.includes(siteUrl)) {
      return jsonError("siteUrl is not authorized for this connection", 403);
    }

    // Validate days (1-90)
    let days = 28;
    if (body.days !== undefined) {
      if (typeof body.days !== "number" || !Number.isFinite(body.days) || body.days < 1 || body.days > 90) {
        return jsonError("days must be a number between 1 and 90");
      }
      days = Math.floor(body.days);
    }

    // Validate rowLimit (1-1000)
    let rowLimit = 1000;
    if (body.rowLimit !== undefined) {
      if (typeof body.rowLimit !== "number" || !Number.isFinite(body.rowLimit) || body.rowLimit < 1 || body.rowLimit > 1000) {
        return jsonError("rowLimit must be a number between 1 and 1000");
      }
      rowLimit = Math.floor(body.rowLimit);
    }

    // Validate dimensions
    let dimensions: string[] = ["date"];
    if (body.dimensions !== undefined) {
      if (!Array.isArray(body.dimensions) || body.dimensions.length === 0 || body.dimensions.length > 4) {
        return jsonError("dimensions must be a non-empty array (max 4)");
      }
      for (const d of body.dimensions) {
        if (typeof d !== "string" || !ALLOWED_DIMENSIONS.has(d)) {
          return jsonError(`invalid dimension: ${String(d)}`);
        }
      }
      dimensions = body.dimensions;
    }

    // Validate optional dates
    if (body.startDate !== undefined && (typeof body.startDate !== "string" || !ISO_DATE.test(body.startDate))) {
      return jsonError("startDate must be YYYY-MM-DD");
    }
    if (body.endDate !== undefined && (typeof body.endDate !== "string" || !ISO_DATE.test(body.endDate))) {
      return jsonError("endDate must be YYYY-MM-DD");
    }

    const today = new Date();
    const end = new Date(today);
    end.setDate(end.getDate() - 2); // GSC data lag
    const start = new Date(end);
    start.setDate(end.getDate() - (days - 1));
    const fmt = (d: Date) => d.toISOString().slice(0, 10);

    const query = {
      startDate: body.startDate ?? fmt(start),
      endDate: body.endDate ?? fmt(end),
      dimensions,
      rowLimit,
    };

    const encodedSite = encodeURIComponent(siteUrl);
    const r = await fetch(
      `${GATEWAY}/webmasters/v3/sites/${encodedSite}/searchAnalytics/query`,
      { method: "POST", headers: authHeaders, body: JSON.stringify(query) },
    );
    const text = await r.text();
    return new Response(text, {
      status: r.status,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (_err) {
    return jsonError("Internal error", 500);
  }
});

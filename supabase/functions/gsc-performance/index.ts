// Edge function: proxies Google Search Console Search Analytics via Lovable connector gateway
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const GATEWAY = "https://connector-gateway.lovable.dev/google_search_console";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
  const GSC_KEY = Deno.env.get("GOOGLE_SEARCH_CONSOLE_API_KEY");
  if (!LOVABLE_API_KEY || !GSC_KEY) {
    return new Response(
      JSON.stringify({ error: "Google Search Console connector is not configured." }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  }

  const authHeaders = {
    Authorization: `Bearer ${LOVABLE_API_KEY}`,
    "X-Connection-Api-Key": GSC_KEY,
    "Content-Type": "application/json",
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

    // action === "query"
    const siteUrl: string | undefined = body.siteUrl;
    if (!siteUrl) {
      return new Response(JSON.stringify({ error: "siteUrl is required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const today = new Date();
    const end = new Date(today);
    end.setDate(end.getDate() - 2); // GSC data lag
    const start = new Date(end);
    const days = typeof body.days === "number" ? body.days : 28;
    start.setDate(end.getDate() - (days - 1));
    const fmt = (d: Date) => d.toISOString().slice(0, 10);

    const query = {
      startDate: body.startDate ?? fmt(start),
      endDate: body.endDate ?? fmt(end),
      dimensions: body.dimensions ?? ["date"],
      rowLimit: body.rowLimit ?? 1000,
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
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err) }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});

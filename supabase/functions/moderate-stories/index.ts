import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const authHeader = req.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) return json({ error: "Unauthorized" }, 401);
  const token = authHeader.slice(7).trim();
  const url = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !anonKey || !serviceKey) return json({ error: "Service unavailable" }, 503);
  const userClient = createClient(url, anonKey, {
    global: { headers: { Authorization: authHeader } },
  });
  const { data: claimsData, error } = await userClient.auth.getClaims(token);
  const claims = claimsData?.claims;
  if (error || !claims?.sub || claims.role !== "authenticated") return json({ error: "Unauthorized" }, 401);
  const owners = (Deno.env.get("OWNER_EMAILS") ?? "").split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
  const email = String(claims.email ?? "").toLowerCase();
  if (!email || !owners.includes(email)) return json({ error: "Forbidden" }, 403);

  let body: { action?: unknown; id?: unknown };
  try {
    body = await req.json();
  } catch {
    return json({ error: "Invalid request" }, 400);
  }
  const admin = createClient(url, serviceKey);

  if (body.action === "list" || body.action === "list-approved") {
    const { data, error: e } = await admin
      .from("peer_stories")
      .select("id, body, topic, status, created_at")
      .eq("status", body.action === "list-approved" ? "approved" : "pending")
      .order("created_at", { ascending: true })
      .limit(100);
    if (e) return json({ error: "Could not load stories" }, 500);
    return json({ stories: data });
  }

  if ((body.action === "approve" || body.action === "reject" || body.action === "remove") && typeof body.id === "string" && UUID.test(body.id)) {
    const { error: e } = await admin
      .from("peer_stories")
      .update({ status: body.action === "approve" ? "approved" : "rejected", reviewed_at: new Date().toISOString() })
      .eq("id", body.id);
    if (e) return json({ error: "Could not update story" }, 500);
    return json({ ok: true });
  }

  return json({ error: "Invalid action" }, 400);
});

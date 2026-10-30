import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { parseStoryRequest, storyStatusForAction } from "./actions.ts";
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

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

  let input: unknown;
  try {
    const text = await req.text();
    if (text.length > 2048) return json({ error: "Request too large" }, 413);
    input = JSON.parse(text);
  } catch {
    return json({ error: "Invalid request" }, 400);
  }
  const body = parseStoryRequest(input);
  if (!body) return json({ error: "Invalid action or missing deletion confirmation" }, 400);
  const admin = createClient(url, serviceKey);

  if (["list", "list-approved", "list-rejected", "list-requests"].includes(body.action)) {
    const { data, error: e } = await admin.rpc("owner_story_page", { queue: body.action === "list-approved" ? "approved" : body.action === "list-rejected" ? "rejected" : body.action === "list-requests" ? "requests" : "pending", after_time: body.cursor?.time ?? null, after_id: body.cursor?.id ?? null });
    if (e) return json({ error: "Could not load stories" }, 500);
    const stories = (data ?? []).slice(0, 50);
    const last = stories.at(-1);
    return json({ stories, nextCursor: data?.length > 50 && last ? { time: last.created_at, id: last.id } : null });
  }

  if (body.action === "delete" && body.id) {
    const { data, error: e } = await admin.from("peer_stories").delete().eq("id", body.id).select("id");
    if (e) return json({ error: "Could not permanently delete story" }, 500);
    if (!data?.length) return json({ error: "Story not found" }, 404);
    return json({ ok: true, deletedId: body.id });
  }

  const status = storyStatusForAction(body.action);
  if (status && body.id) {
    const { data, error: e } = await admin
      .from("peer_stories")
      .update({ status, reviewed_at: new Date().toISOString() })
      .eq("id", body.id).select("id");
    if (e) return json({ error: "Could not update story" }, 500);
    if (!data?.length) return json({ error: "Story not found" }, 404);
    if (body.action === "unpublish") {
      const { error: receiptError } = await admin.from("peer_story_receipts").update({ requested_action: null, requested_at: null }).eq("story_id", body.id).eq("requested_action", "unpublish");
      if (receiptError) return json({ error: "Story unpublished; request could not be resolved. Retry." }, 500);
    }
    return json({ ok: true });
  }

  return json({ error: "Invalid action" }, 400);
});

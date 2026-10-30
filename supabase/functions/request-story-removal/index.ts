import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { removalSchema, hashReceipt } from "../_shared/story-input.ts";
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "no-store" } });
Deno.serve(async req => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  let input: unknown;
  try { const text = await req.text(); if (text.length > 512) return json({ error: "Request too large" }, 413); input = JSON.parse(text); } catch { return json({ error: "Invalid request" }, 400); }
  const parsed = removalSchema.safeParse(input);
  if (!parsed.success) return json({ error: "Enter a valid-format private removal code and action" }, 400);
  const url = Deno.env.get("SUPABASE_URL"), key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) return json({ error: "Unavailable" }, 503);
  const { error } = await createClient(url, key).rpc("request_peer_story_removal", { receipt_hash: await hashReceipt(parsed.data.receipt), requested: parsed.data.action });
  if (error) return json({ error: "Request could not be processed" }, 503);
  return json({ ok: true, message: "If the code matches a retained submission, its request is queued for owner review. No story is changed or deleted automatically." });
});
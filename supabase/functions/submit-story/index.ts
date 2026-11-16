// deno-lint-ignore-file no-unreachable
import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { submissionSchema, hashReceipt } from "../_shared/story-input.ts";
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "no-store" } });
Deno.serve(async req => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  // Peer-story submissions are paused. Nothing below this line runs.
  return json({ error: "Peer-story submissions are temporarily unavailable." }, 503);
  let input: unknown;
  try { const text = await req.text(); if (new TextEncoder().encode(text).length > 10000) return json({ error: "Request too large" }, 413); input = JSON.parse(text); } catch { return json({ error: "Invalid request" }, 400); }
  const parsed = submissionSchema.safeParse(input);
  if (!parsed.success) return json({ error: "Check your story, topic and storage acknowledgement. Remove email addresses and phone numbers." }, 400);
  const url = Deno.env.get("SUPABASE_URL"), key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) return json({ error: "Unavailable" }, 503);
  const admin = createClient(url, key);
  const { error } = await admin.rpc("submit_peer_story", { story_body: parsed.data.body, story_topic: parsed.data.topic, receipt_hash: await hashReceipt(parsed.data.receipt), acknowledged: true });
  if (error) return json({ error: "Story could not be submitted" }, 400);
  return json({ ok: true });
});
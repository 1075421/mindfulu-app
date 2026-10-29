import { createOpenAI } from "npm:@ai-sdk/openai";
import { streamText } from "npm:ai";
import { createLovableAiGatewayRunIdFetch, getLovableAiGatewayRunId } from "../_shared/run-id.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-lovable-aig-run-id",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

type Item = { id: number; name: string; type: string; description: string; tags: string[] };

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  let body: { concern?: unknown; catalog?: unknown; consent?: unknown };
  try {
    body = await req.json();
  } catch {
    return json({ error: "Invalid request" }, 400);
  }
  const concern = typeof body.concern === "string" ? body.concern.trim() : "";
  if (body.consent !== true) return json({ error: "Permission is required before sending your concern to AI." }, 400);
  if (concern.length < 3 || concern.length > 1000) {
    return json({ error: "Please describe what you're dealing with in 3–1000 characters." }, 400);
  }
  if (!Array.isArray(body.catalog) || body.catalog.length === 0 || body.catalog.length > 200) {
    return json({ error: "Invalid catalog" }, 400);
  }
  const catalog: Item[] = body.catalog
    .filter((c: any) => c && Number.isInteger(c.id) && typeof c.name === "string")
    .map((c: any) => ({
      id: c.id,
      name: String(c.name).slice(0, 200),
      type: String(c.type ?? "").slice(0, 40),
      description: String(c.description ?? "").slice(0, 400),
      tags: Array.isArray(c.tags) ? c.tags.slice(0, 10).map((t: unknown) => String(t).slice(0, 30)) : [],
    }));

  const apiKey = Deno.env.get("LOVABLE_API_KEY");
  if (!apiKey) return json({ error: "AI is not configured." }, 500);

  const runIdFetch = createLovableAiGatewayRunIdFetch(getLovableAiGatewayRunId(req));
  const provider = createOpenAI({
    baseURL: "https://ai.gateway.lovable.dev/v1",
    apiKey,
    headers: { "Lovable-API-Key": apiKey, "X-Lovable-AIG-SDK": "vercel-ai-sdk" },
    fetch: runIdFetch.fetch,
  });

  const system = `You help college students find helpful mental health resources from a fixed library.
Pick 3 to 6 items from the catalog that best fit the student's situation, mixing types (books, articles, podcasts) when sensible.
Only use ids from the catalog. For each, write one warm, specific sentence (max 30 words) explaining why it fits.
Also write a short supportive intro (max 40 words). Do not diagnose. If the text suggests danger to self or others, set "crisis": true.
Respond with ONLY JSON: {"intro": string, "crisis": boolean, "picks": [{"id": number, "reason": string}]}`;

  try {
    const result = streamText({
      model: provider.responses("openai/gpt-6-astra"),
      system,
      messages: [
        { role: "user", content: `Catalog:\n${JSON.stringify(catalog)}\n\nStudent says:\n"""${concern}"""` },
      ],
      abortSignal: req.signal,
      providerOptions: {
        openai: {
          forceReasoning: true,
          reasoningEffort: "low",
          reasoningSummary: "auto",
          store: false,
          include: ["reasoning.encrypted_content"],
        },
      },
    });
    const text = await result.text;
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) return json({ error: "The AI didn't return recommendations. Please try again." }, 502);
    const parsed = JSON.parse(match[0]);
    const ids = new Set(catalog.map((c) => c.id));
    const picks = (Array.isArray(parsed.picks) ? parsed.picks : [])
      .filter((p: any) => ids.has(p?.id))
      .slice(0, 6)
      .map((p: any) => ({ id: p.id, reason: String(p.reason ?? "").slice(0, 300) }));
    return json({ intro: String(parsed.intro ?? "").slice(0, 400), crisis: parsed.crisis === true, picks });
  } catch (e: any) {
    const status = e?.statusCode ?? e?.lastError?.statusCode;
    if (status === 429) return json({ error: "Lots of requests right now — please wait a moment and try again." }, 429);
    if (status === 402) return json({ error: "AI credits have run out for this app. Please try again later." }, 402);
    if (status === 403) return json({ error: "AI access is currently unavailable for this app." }, 403);
    if (req.signal.aborted) return json({ error: "Cancelled" }, 499);
    console.error("recommend-resources failed", { status: typeof status === "number" ? status : 500 });
    return json({ error: "Something went wrong getting recommendations. Please try again." }, 500);
  }
});

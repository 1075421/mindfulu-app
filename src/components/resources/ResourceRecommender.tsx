import { useMemo, useState } from "react";
import { Sparkles, ExternalLink, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { resourceCategories, type Resource } from "./resourceData";
import { canSendConcern } from "@/lib/ai-consent";
import { Link } from "react-router-dom";
import { Checkbox } from "@/components/ui/checkbox";

const TYPES: Record<string, string> = { Books: "Book", "Articles & Guides": "Article", Podcasts: "Podcast" };

type Pick = { id: number; reason: string };

export function ResourceRecommender() {
  const catalog = useMemo(() => {
    const items: (Resource & { id: number; type: string })[] = [];
    resourceCategories.forEach((c) => {
      const type = TYPES[c.title];
      if (!type) return;
      c.resources.forEach((r) => items.push({ ...r, id: items.length, type }));
    });
    return items;
  }, []);

  const [concern, setConcern] = useState("");
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ intro: string; crisis: boolean; picks: Pick[] } | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSendConcern(consent, concern, loading)) return;
    setLoading(true);
    setError(null);
    setResult(null);
    const { data, error: fnError } = await supabase.functions.invoke("recommend-resources", {
      body: {
        consent: true,
        concern: concern.trim(),
        catalog: catalog.map(({ id, name, type, description, tags }) => ({ id, name, type, description, tags })),
      },
    });
    setLoading(false);
    setConsent(false);
    if (fnError || data?.error) {
      let msg = data?.error as string | undefined;
      try {
        msg ??= (await (fnError as any)?.context?.json())?.error;
      } catch { /* ignore */ }
      setError(msg ?? "Something went wrong. Please try again.");
      return;
    }
    setResult(data);
  };

  return (
    <section aria-labelledby="recommender-heading" className="container mx-auto px-4 py-10">
      <div className="max-w-2xl mx-auto rounded-2xl border border-border bg-card p-6 shadow-sm">
        <div className="flex items-center gap-2 text-primary mb-2">
          <Sparkles className="h-5 w-5" aria-hidden="true" />
          <span className="text-sm font-medium">AI-powered</span>
        </div>
        <h2 id="recommender-heading" className="text-2xl font-heading font-semibold mb-1">
          Find what fits you
        </h2>
        <p className="text-muted-foreground mb-4">
          Describe what you're dealing with, and we'll suggest books, articles, and podcasts from our library. AI is optional; you can browse without sharing anything.
        </p>
        <form onSubmit={submit} className="space-y-3">
          <label htmlFor="concern" className="sr-only">What are you dealing with?</label>
          <Textarea
            id="concern"
            value={concern}
            onChange={(e) => setConcern(e.target.value.slice(0, 1000))}
            placeholder="e.g. I can't sleep before exams and my mind keeps racing…"
            rows={4}
          />
          <div className="flex items-start gap-3 rounded-lg border border-border p-3">
            <Checkbox id="ai-sharing-permission" checked={consent} onCheckedChange={(v) => setConsent(v === true)} className="mt-1" />
            <label htmlFor="ai-sharing-permission" className="text-sm text-muted-foreground">I agree to send this concern and the resource catalog through Lovable's AI Gateway to OpenAI for recommendations. My journal and check-ins aren't sent. Provider retention is not fully verified; I'll avoid identifying details. <Link to="/privacy" className="text-primary underline">Privacy</Link></label>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">{concern.length}/1000</span>
            <Button type="submit" disabled={!canSendConcern(consent, concern, loading)}>
              {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Finding…</> : "Get recommendations"}
            </Button>
          </div>
        </form>

        {error && <p role="alert" className="mt-4 text-sm text-destructive">{error}</p>}

        {result && (
          <div className="mt-6 space-y-4" aria-live="polite">
            {result.crisis && (
              <div className="rounded-lg border border-destructive/40 bg-destructive/10 p-4 text-sm">
                If you're in crisis or thinking about harming yourself, please call or text <strong>988</strong> (Suicide & Crisis Lifeline) or text <strong>HOME</strong> to <strong>741741</strong> right now.
              </div>
            )}
            {result.intro && <p className="text-foreground">{result.intro}</p>}
            <ul className="space-y-3">
              {result.picks.map((p) => {
                const r = catalog[p.id];
                if (!r) return null;
                return (
                  <li key={p.id} className="rounded-lg border border-border p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-xs uppercase tracking-wide text-muted-foreground">{r.type}</span>
                        <h3 className="font-semibold">{r.name}</h3>
                      </div>
                      <a
                        href={r.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-primary hover:underline shrink-0"
                        aria-label={`Open ${r.name} in a new tab`}
                      >
                        Open <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{p.reason}</p>
                  </li>
                );
              })}
            </ul>
            <p className="text-xs text-muted-foreground">Suggestions are not medical advice.</p>
          </div>
        )}
      </div>
    </section>
  );
}

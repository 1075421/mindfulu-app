import { useState } from "react";
import { Sparkles, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { canRecommend, recommendResources } from "@/lib/resource-recommendations";
import { Link } from "react-router-dom";
import { StudentSafetyNotice } from "@/components/StudentSafetyNotice";

export function ResourceRecommender() {
  const [concern, setConcern] = useState("");
  const [result, setResult] = useState<ReturnType<typeof recommendResources> | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canRecommend(concern)) return;
    setResult(recommendResources(concern));
  };

  return (
    <section aria-labelledby="recommender-heading" className="container mx-auto px-4 py-10">
      <div className="max-w-2xl mx-auto rounded-2xl border border-border bg-card p-6 shadow-sm">
        <div className="flex items-center gap-2 text-primary mb-2">
          <Sparkles className="h-5 w-5" aria-hidden="true" />
          <span className="text-sm font-medium">For you</span>
        </div>
        <h2 id="recommender-heading" className="text-2xl font-heading font-semibold mb-1">
          Find what fits you
        </h2>
        <p className="text-muted-foreground mb-4">
          Describe what you're dealing with to find books, articles, and podcasts from our library.
        </p>
        <form onSubmit={submit} className="space-y-3">
          <label htmlFor="concern" className="sr-only">What are you dealing with?</label>
          <Textarea
            id="concern"
            value={concern}
            onChange={(e) => { setConcern(e.target.value.slice(0, 1000)); setResult(null); }}
            placeholder="e.g. I can't sleep before exams and my mind keeps racing…"
            rows={4}
          />
          <p className="text-sm text-muted-foreground">Your words stay on this device and aren't saved or sent online. <Link to="/privacy" className="text-primary underline">Privacy</Link></p>
          <div className="flex flex-wrap gap-3 items-center justify-between">
            <span className="text-xs text-muted-foreground">{concern.length}/1000</span>
            <Button type="submit" disabled={!canRecommend(concern)}>
              Get recommendations
            </Button>
          </div>
        </form>

        {result && (
          <div className="mt-6 space-y-4" aria-live="polite">
            {result.crisis && (
              <div className="rounded-lg border border-destructive/40 bg-destructive/10 p-4 text-sm">
                Some words matched a fixed English phrase list, so we're showing a support reminder. This does not mean MindfulU has assessed your mental health or whether you are in danger. The list can flag negated or quoted phrases and miss indirect wording or other languages. You can use the support links below whether or not this reminder appears.
              </div>
            )}
            <p role="status" className="text-foreground">{result.matched ? "Here are some resources related to what you shared." : "We couldn't find a close topic match. These general wellness resources may be a starting point, or try another description."}</p>
            <ul className="space-y-3">
              {result.picks.map((p) => {
                const r = p.resource;
                return (
                  <li key={r.url} className="rounded-lg border border-border p-4">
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
            <p className="text-xs text-muted-foreground">Suggestions are educational, not medical advice or a substitute for professional care. For urgent help, visit <Link to="/support" className="text-primary underline">Support</Link>.</p>
          </div>
        )}
        <StudentSafetyNotice />
      </div>
    </section>
  );
}

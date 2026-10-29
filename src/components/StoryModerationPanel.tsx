import { useCallback, useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useSession } from "@/hooks/use-session";

type Pending = { id: string; body: string; topic: string; created_at: string };

/** Owner-only review queue for anonymous peer stories. Hidden when signed out. */
export function StoryModerationPanel() {
  const { session } = useSession();
  const [stories, setStories] = useState<Pending[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [published, setPublished] = useState(false);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error: e } = await supabase.functions.invoke("moderate-stories", { body: { action: published ? "list-approved" : "list" } });
    setLoading(false);
    if (e || data?.error) setError("Couldn't load stories waiting for review.");
    else { setError(null); setStories(data.stories ?? []); }
  }, [published]);

  useEffect(() => { if (session) load(); }, [session, load]);

  if (!session) return null;

  const act = async (id: string, action: "approve" | "reject" | "remove") => {
    setBusy(id);
    const { data, error: e } = await supabase.functions.invoke("moderate-stories", { body: { action, id } });
    setBusy(null);
    if (e || data?.error) return setError("That didn't save. Please try again.");
    setStories((s) => s.filter((x) => x.id !== id));
  };

  return (
    <Card className="p-6 bg-card border-border mb-12">
      <h3 className="text-lg font-serif font-semibold text-foreground mb-1">Peer stories waiting for review</h3>
      <p className="text-sm text-muted-foreground mb-4">Approved stories appear on the Peer Support page.</p>
      <div className="flex gap-2 mb-4"><Button variant={!published ? "default" : "outline"} size="sm" onClick={() => setPublished(false)}>Waiting for review</Button><Button variant={published ? "default" : "outline"} size="sm" onClick={() => setPublished(true)}>Published stories</Button></div>
      {loading && <p role="status" className="text-sm text-muted-foreground">Loading stories…</p>}
      {error && <p role="alert" className="text-sm text-destructive mb-3">{error}</p>}
      {stories.length === 0 && !error ? (
        <p className="text-sm text-muted-foreground">Nothing to review right now.</p>
      ) : (
        <ul className="space-y-4">
          {stories.map((s) => (
            <li key={s.id} className="border-l-2 border-primary/30 pl-4">
              <p className="text-xs text-muted-foreground mb-1">{s.topic} · {new Date(s.created_at).toLocaleString()}</p>
              <p className="text-sm whitespace-pre-line mb-2">{s.body}</p>
              <div className="flex gap-2">
                {published ? <Button size="sm" variant="destructive" disabled={busy === s.id} onClick={() => act(s.id, "remove")}>Remove from Peer Support</Button> : <><Button size="sm" disabled={busy === s.id} onClick={() => act(s.id, "approve")}>Approve</Button><Button size="sm" variant="outline" disabled={busy === s.id} onClick={() => act(s.id, "reject")}>Reject</Button></>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

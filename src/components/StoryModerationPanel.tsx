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

  const load = useCallback(async () => {
    const { data, error: e } = await supabase.functions.invoke("moderate-stories", { body: { action: "list" } });
    if (e || data?.error) setError("Couldn't load stories waiting for review.");
    else { setError(null); setStories(data.stories ?? []); }
  }, []);

  useEffect(() => { if (session) load(); }, [session, load]);

  if (!session) return null;

  const act = async (id: string, action: "approve" | "reject") => {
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
                <Button size="sm" disabled={busy === s.id} onClick={() => act(s.id, "approve")}>Approve</Button>
                <Button size="sm" variant="outline" disabled={busy === s.id} onClick={() => act(s.id, "reject")}>Reject</Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

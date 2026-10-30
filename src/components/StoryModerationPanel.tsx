import { useCallback, useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useSession } from "@/hooks/use-session";
import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel } from "@/components/ui/alert-dialog";

type Pending = { id: string; body: string; topic: string; created_at: string; report_ref?: string; requested_action?: "unpublish" | "delete" };

/** Owner-only review queue for anonymous peer stories. Hidden when signed out. */
export function StoryModerationPanel() {
  const { session } = useSession();
  const [stories, setStories] = useState<Pending[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [view, setView] = useState<"pending" | "approved" | "rejected" | "requests">("pending");
  const [cursor, setCursor] = useState<{ time: string; id: string } | null>(null);
  const generation = useRef(0);
  const [deleteTarget, setDeleteTarget] = useState<Pending | null>(null);
  const [deleteConfirmed, setDeleteConfirmed] = useState(false);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async (after?: { time: string; id: string }) => {
    const request = ++generation.current;
    setLoading(true);
    try {
      const { data, error: e } = await supabase.functions.invoke("moderate-stories", { body: { action: view === "approved" ? "list-approved" : view === "rejected" ? "list-rejected" : view === "requests" ? "list-requests" : "list", ...(after ? { cursor: after } : {}) } });
      if (request !== generation.current) return;
      if (e || data?.error) setError("Couldn't load stories. Only approved owners can access this queue.");
      else { setError(null); setStories(previous => after ? [...previous, ...(data.stories ?? []).filter((s: Pending) => !previous.some(p => p.id === s.id))] : data.stories ?? []); setCursor(data.nextCursor ?? null); }
    } catch { if (request === generation.current) setError("Couldn't load stories. Please retry."); }
    finally { if (request === generation.current) setLoading(false); }
  }, [view]);

  useEffect(() => { if (session) void load(); return () => { generation.current++; }; }, [session, load]);

  if (!session) return null;

  const act = async (id: string, action: "approve" | "reject" | "unpublish" | "delete") => {
    setBusy(id);
    setError(null);
    const { data, error: e } = await supabase.functions.invoke("moderate-stories", { body: { action, id, ...(action === "delete" ? { confirmDelete: true } : {}) } });
    setBusy(null);
    if (e || data?.error) return setError("That didn't save. Please try again.");
    setStories((s) => s.filter((x) => x.id !== id));
    if (action === "delete") { setDeleteTarget(null); setDeleteConfirmed(false); }
    void load();
  };

  return (
    <Card className="p-6 bg-card border-border mb-12">
      <h3 className="text-lg font-serif font-semibold text-foreground mb-1">Peer story review</h3>
      <p className="text-sm text-muted-foreground mb-4">Owner-managed retention: no automatic expiry for pending, rejected or approved stories. Unpublishing keeps text privately; permanent deletion removes the active record.</p>
      <p className="text-sm text-muted-foreground mb-4">Before approving, read the whole story for identifying details, harassment, graphic content, encouragement of harm, or claims to diagnose or treat. Do not publish those submissions; reject them or keep them pending while seeking appropriate guidance. Approval is not a clinical assessment. This queue is not an emergency service, and there is no automatic alert, guaranteed review time or emergency escalation.</p>
      <div className="flex flex-wrap gap-2 mb-4">{([ ["pending", "Waiting for review"], ["approved", "Published stories"], ["rejected", "Rejected / unpublished"], ["requests", "Author removal requests"] ] as const).map(([key, label]) => <Button key={key} variant={view === key ? "default" : "outline"} size="sm" aria-pressed={view === key} disabled={busy !== null} onClick={() => { generation.current++; setStories([]); setCursor(null); setView(key); }}>{label}</Button>)}<Button variant="ghost" size="sm" disabled={loading || busy !== null} onClick={() => void load()}>Refresh queue</Button></div>
      {loading && <p role="status" className="text-sm text-muted-foreground">Loading stories…</p>}
      {error && <p role="alert" className="text-sm text-destructive mb-3">{error}</p>}
      {stories.length === 0 && !error && !loading ? (
        <p className="text-sm text-muted-foreground">Nothing to review right now.</p>
      ) : (
        <ul className="space-y-4">
          {stories.map((s) => (
            <li key={s.id} className="border-l-2 border-primary/30 pl-4">
              <p className="text-xs text-muted-foreground mb-1">{s.topic} · {new Date(s.created_at).toLocaleString()}</p>
              <p className="text-sm whitespace-pre-line mb-2">{s.body}</p>
              <p className="text-xs text-muted-foreground mb-2">Story ID: {s.id}</p>
              <p className="text-xs text-muted-foreground mb-2 break-all">Public reporting reference: {s.report_ref}</p>
              {s.requested_action && <p className="text-sm font-medium mb-2">Receipt-verified request: {s.requested_action === "delete" ? "Permanently delete" : "Unpublish"}. Possession verifies the receipt, not a person's identity.</p>}
              <div className="flex flex-wrap gap-2">
                {view === "approved" || view === "requests" ? <Button size="sm" variant="outline" disabled={busy !== null} onClick={() => act(s.id, "unpublish")}>Unpublish</Button> : <><Button size="sm" disabled={busy !== null} onClick={() => act(s.id, "approve")}>Approve</Button>{view === "pending" && <Button size="sm" variant="outline" disabled={busy !== null} onClick={() => act(s.id, "reject")}>Reject</Button>}</>}
                <Button size="sm" variant="destructive" disabled={busy !== null} onClick={() => { setDeleteTarget(s); setDeleteConfirmed(false); }}>Permanently delete</Button>
              </div>
            </li>
          ))}
        </ul>
      )}
      {cursor && <Button className="mt-4" variant="outline" disabled={loading || busy !== null} onClick={() => void load(cursor)}>{loading ? "Loading…" : "Load more stories"}</Button>}
      <AlertDialog open={deleteTarget !== null} onOpenChange={(open) => { if (!open && busy === null) { setDeleteTarget(null); setDeleteConfirmed(false); } }}>
        <AlertDialogContent><AlertDialogHeader><AlertDialogTitle>Permanently delete this story?</AlertDialogTitle><AlertDialogDescription>This removes the story text and record from the active database, including owner review lists. It cannot be undone in the app. Backups, provider logs and copies others made are not immediately erased. Story ID: {deleteTarget?.id}</AlertDialogDescription></AlertDialogHeader>
          <label className="flex items-start gap-3 text-sm"><input type="checkbox" checked={deleteConfirmed} onChange={(e) => setDeleteConfirmed(e.target.checked)} disabled={busy !== null} />I have reviewed the request and authorize permanent deletion of this story.</label>
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          <AlertDialogFooter><AlertDialogCancel disabled={busy !== null}>Cancel</AlertDialogCancel><Button variant="destructive" disabled={!deleteConfirmed || busy !== null} onClick={() => { if (deleteTarget) void act(deleteTarget.id, "delete"); }}>{busy ? "Deleting…" : "Confirm permanent deletion"}</Button></AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
}

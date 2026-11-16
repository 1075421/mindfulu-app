import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Loader2, MessageCircleHeart, ShieldCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { PageLayout } from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { STORY_MAX, STORY_TOPICS, validateStory } from "@/lib/peer-stories";
import { storyReportUrl } from "@/lib/story-safety";
import { safeGet } from "@/lib/safe-storage";
import { writeRecords } from "@/lib/wellness-storage";
import { StudentSafetyNotice } from "@/components/StudentSafetyNotice";
import { StoryAuthorControls, StoryReceipt } from "@/components/StoryAuthorControls";

type Story = { report_ref: string; body: string; topic: string; created_at: string };

const PeerSupport = () => {
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>("All");
  const [text, setText] = useState("");
  const [topic, setTopic] = useState<string>("General");
  const [sending, setSending] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [receipt, setReceipt] = useState("");
  const [retryReceipt, setRetryReceipt] = useState("");
  const [hidden, setHidden] = useState<string[]>(() => {
    try { const ids = JSON.parse(safeGet("mindfulu-hidden-stories") ?? "[]"); return Array.isArray(ids) ? ids.filter((id): id is string => typeof id === "string") : []; }
    catch { return []; }
  });
  const [storyPermission, setStoryPermission] = useState(false);

  useEffect(() => {
    supabase
      .from("peer_stories")
      .select("report_ref, body, topic, created_at")
      .eq("status", "approved")
      .order("created_at", { ascending: false })
      .limit(100)
      .then(({ data, error }) => {
        if (error) setLoadError("Stories couldn't load right now. Please try again later.");
        else setStories(data ?? []);
        setLoading(false);
      });
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!storyPermission) return setFormError("Please agree to online storage and review before sharing.");
    const err = validateStory(text);
    if (err) return setFormError(err);
    setSending(true);
    setFormError(null);
    try {
      const code = retryReceipt || Array.from(crypto.getRandomValues(new Uint8Array(32)), b => b.toString(16).padStart(2, "0")).join("");
      setRetryReceipt(code);
      const { data, error } = await supabase.functions.invoke("submit-story", { body: { body: text.trim(), topic, consent: storyPermission, receipt: code } });
      if (error || data?.error) { setFormError("Your story couldn't be confirmed. Retry without changing it, or save the recovery code below for a removal request."); setReceipt(code); return; }
      setReceipt(code); setRetryReceipt(""); setText(""); setSent(true);
    } catch { setFormError("Your story couldn't be sent. Please try again."); }
    finally { setSending(false); }
  };

  const shown = stories.filter((s) => !hidden.includes(s.report_ref) && (filter === "All" || s.topic === filter));

  return (
    <PageLayout
      title="Peer Support — Anonymous Stories from Real People | MindfulU"
      description="Read anonymous stories from other people and share your own. Every story is reviewed before it's posted."
      path="/peer-support"
      eyebrow="Peer Support"
      heading="You're not the only one"
      intro="Share what you're going through, no name attached, and read what other people have been through."
    >
      <div className="container mx-auto px-4 py-8 max-w-3xl space-y-10">
        <Card className="p-4 border-border bg-card text-sm text-muted-foreground flex gap-3">
          <ShieldCheck className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
          <p>
            Stories are personal experiences, not professional advice or proof that a coping idea is safe for everyone. Owners review submissions before publication, but review is not a clinical assessment or real-time emergency monitoring. Approval does not guarantee accuracy or safety. For urgent help, use the links below or visit{" "}
            <Link to="/support" className="text-primary underline">Support</Link>.
          </p>
        </Card>
        <StudentSafetyNotice />
        <section aria-labelledby="community-rules"><h2 id="community-rules" className="text-lg font-semibold mb-2">Community care</h2><p className="text-sm text-muted-foreground">Share your own experience, not advice that diagnoses or treats others. No harassment, identifying details, graphic descriptions, or encouragement of self-harm. Submissions stay pending until an owner approves them; review timing is not guaranteed. Reports go to the owner's email, not an emergency response team. You can also hide a story on this device. Hiding does not block an anonymous author.</p><p className="mt-2 text-sm"><Link to="/privacy" className="text-primary underline">Story privacy and removal requests</Link></p></section>
        <section aria-labelledby="story-retention"><h2 id="story-retention" className="text-lg font-semibold mb-2">Story retention and deletion</h2><p className="text-sm text-muted-foreground">Pending, rejected/unpublished and approved stories have no automatic expiry. Owners review requests and manage retention. Unpublishing hides a story from public view but keeps its text privately. Authorized permanent deletion removes the active record and text, not necessarily backups, provider logs or copies others made. Hiding on your device only changes what you see. New submissions receive a private removal code; public reporting references do not verify authorship.</p></section>
        <StoryAuthorControls />

        <section aria-labelledby="share-heading">
          <h2 id="share-heading" className="text-2xl font-heading font-semibold mb-3">Share your story</h2>
          {sent ? (
            <div role="status" className="rounded-lg border border-border bg-card p-4">
              <p className="font-medium">Thank you for sharing. 💚</p>
              <p className="text-sm text-muted-foreground mt-1">Your story is waiting for owner review and will appear only if approved. There is no guaranteed response time. Do not wait for review if you need help now.</p>
              <StoryReceipt code={receipt} />
              <Button variant="outline" className="mt-3" onClick={() => { setSent(false); setReceipt(""); }}>Share another</Button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-3">
              <p className="text-sm text-muted-foreground">Story sharing is only for people 13 and older. If you are under 13, please don't submit a story — talk to a trusted adult instead. MindfulU does not verify ages.</p>
              <label htmlFor="story-topic" className="block text-sm font-medium">Topic</label>
              <select
                id="story-topic"
                value={topic}
                onChange={(e) => { setTopic(e.target.value); setRetryReceipt(""); setReceipt(""); }}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                {STORY_TOPICS.map((t) => <option key={t}>{t}</option>)}
              </select>
              <label htmlFor="story-text" className="block text-sm font-medium">Your story</label>
              <Textarea
                id="story-text"
                aria-describedby="story-safety-notice"
                rows={6}
                value={text}
                onChange={(e) => { setText(e.target.value.slice(0, STORY_MAX)); setRetryReceipt(""); setReceipt(""); }}
                placeholder="What have you been dealing with? What has helped, even a little?"
              />
              <p id="story-safety-notice" className="text-sm text-muted-foreground">This form is not monitored for emergencies. If you need help now, contact a trusted adult, qualified professional or crisis service rather than waiting for story review.</p>
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-muted-foreground">No names, emails or phone numbers. {text.length}/{STORY_MAX}</span>
                <Button type="submit" disabled={sending}>
                  {sending ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</> : "Share anonymously"}
                </Button>
              </div>
              <label className="flex items-start gap-3 text-sm text-muted-foreground"><input type="checkbox" checked={storyPermission} onChange={(e) => setStoryPermission(e.target.checked)} className="mt-1" />I am 13 or older. I understand this story is stored online and may be published after review. I haven't included identifying details.</label>
              {formError && <p role="alert" className="text-sm text-destructive">{formError}</p>}
              {!sent && receipt && <StoryReceipt code={receipt} />}
            </form>
          )}
        </section>

        <section aria-labelledby="stories-heading">
          <h2 id="stories-heading" className="text-2xl font-heading font-semibold mb-3">Stories from the community</h2>
          <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label="Filter by topic">
            {["All", ...STORY_TOPICS].map((t) => (
              <Button key={t} size="sm" variant={filter === t ? "default" : "outline"} aria-pressed={filter === t} onClick={() => setFilter(t)}>
                {t}
              </Button>
            ))}
          </div>
          {loading ? (
            <p className="text-muted-foreground text-sm">Loading stories…</p>
          ) : loadError ? (
            <p role="alert" className="text-sm text-destructive">{loadError}</p>
          ) : shown.length === 0 ? (
            <p className="text-muted-foreground text-sm">No stories here yet. Yours could be the first.</p>
          ) : (
            <ul className="space-y-4">
              {shown.map((s) => (
                <li key={s.report_ref}>
                  <Card className="p-5 border-border bg-card">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                      <MessageCircleHeart className="h-4 w-4 text-primary" aria-hidden="true" />
                      <span>{s.topic}</span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={s.created_at}>{new Date(s.created_at).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</time>
                    </div>
                    <p className="whitespace-pre-line text-foreground">{s.body}</p>
                    <div className="flex flex-wrap gap-3 mt-4">
                      <Button variant="outline" size="sm" asChild><a href={storyReportUrl(s.report_ref)}>Report story</a></Button>
                      <Button variant="ghost" size="sm" onClick={() => {
                        const next = [...hidden, s.report_ref];
                        if (writeRecords("mindfulu-hidden-stories", next)) setHidden(next);
                        else setLoadError("This device couldn't remember hidden stories. Please try again.");
                      }}>Hide on this device</Button>
                    </div>
                    <p className="mt-2 text-xs text-muted-foreground break-all">Public reporting reference: {s.report_ref}</p>
                  </Card>
                </li>
              ))}
            </ul>
          )}
        </section>
        {hidden.length > 0 && <Button variant="outline" onClick={() => { if (writeRecords("mindfulu-hidden-stories", [])) setHidden([]); }}>Show hidden stories</Button>}
      </div>
    </PageLayout>
  );
};

export default PeerSupport;

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Loader2, MessageCircleHeart, ShieldCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { PageLayout } from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { STORY_MAX, STORY_TOPICS, validateStory } from "@/lib/peer-stories";

type Story = { id: string; body: string; topic: string; created_at: string };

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

  useEffect(() => {
    supabase
      .from("peer_stories")
      .select("id, body, topic, created_at")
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
    const err = validateStory(text);
    if (err) return setFormError(err);
    setSending(true);
    setFormError(null);
    const { error } = await supabase.from("peer_stories").insert({ body: text.trim(), topic });
    setSending(false);
    if (error) return setFormError("Your story couldn't be sent. Please try again.");
    setText("");
    setSent(true);
  };

  const shown = filter === "All" ? stories : stories.filter((s) => s.topic === filter);

  return (
    <PageLayout
      title="Peer Support — Anonymous Student Stories | MindfulU"
      description="Read anonymous stories from other students and share your own. Every story is reviewed before it's posted."
      path="/peer-support"
      eyebrow="Peer Support"
      heading="You're not the only one"
      intro="Share what you're going through, no name attached, and read what other students have been through."
    >
      <div className="container mx-auto px-4 py-8 max-w-3xl space-y-10">
        <Card className="p-4 border-border bg-card text-sm text-muted-foreground flex gap-3">
          <ShieldCheck className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
          <p>
            Stories are anonymous and reviewed by the MindfulU team before they appear. This isn't a crisis service.
            If you're in danger or thinking about hurting yourself, call or text <strong>988</strong> now, or visit{" "}
            <Link to="/support" className="text-primary underline">Support</Link>.
          </p>
        </Card>

        <section aria-labelledby="share-heading">
          <h2 id="share-heading" className="text-2xl font-heading font-semibold mb-3">Share your story</h2>
          {sent ? (
            <div role="status" className="rounded-lg border border-border bg-card p-4">
              <p className="font-medium">Thank you for sharing. 💚</p>
              <p className="text-sm text-muted-foreground mt-1">Your story will appear once it's been reviewed.</p>
              <Button variant="outline" className="mt-3" onClick={() => setSent(false)}>Share another</Button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-3">
              <label htmlFor="story-topic" className="block text-sm font-medium">Topic</label>
              <select
                id="story-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                {STORY_TOPICS.map((t) => <option key={t}>{t}</option>)}
              </select>
              <label htmlFor="story-text" className="block text-sm font-medium">Your story</label>
              <Textarea
                id="story-text"
                rows={6}
                value={text}
                onChange={(e) => setText(e.target.value.slice(0, STORY_MAX))}
                placeholder="What have you been dealing with? What has helped, even a little?"
              />
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-muted-foreground">No names, emails or phone numbers. {text.length}/{STORY_MAX}</span>
                <Button type="submit" disabled={sending}>
                  {sending ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</> : "Share anonymously"}
                </Button>
              </div>
              {formError && <p role="alert" className="text-sm text-destructive">{formError}</p>}
            </form>
          )}
        </section>

        <section aria-labelledby="stories-heading">
          <h2 id="stories-heading" className="text-2xl font-heading font-semibold mb-3">Stories from students</h2>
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
                <li key={s.id}>
                  <Card className="p-5 border-border bg-card">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                      <MessageCircleHeart className="h-4 w-4 text-primary" aria-hidden="true" />
                      <span>{s.topic}</span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={s.created_at}>{new Date(s.created_at).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</time>
                    </div>
                    <p className="whitespace-pre-line text-foreground">{s.body}</p>
                  </Card>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </PageLayout>
  );
};

export default PeerSupport;

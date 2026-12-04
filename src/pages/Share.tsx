import { useState } from "react";
import { Copy, Check, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageLayout } from "@/components/layout/PageLayout";

export const SHARE_URL = "https://mindfuljourneys.app/?utm_source=friend&utm_medium=referral";
const SHARE_TEXT = "I found MindfulU — free breathing exercises and mental health resources for students (13+).";

const Share = () => {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);
  const canShare = typeof navigator !== "undefined" && typeof navigator.share === "function";

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SHARE_URL);
      setCopied(true);
      setError(false);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setError(true);
    }
  };

  const share = async () => {
    try {
      await navigator.share({ title: "MindfulU", text: SHARE_TEXT, url: SHARE_URL });
    } catch {
      /* user cancelled */
    }
  };

  return (
    <PageLayout
      title="Share MindfulU with a Friend | MindfulU"
      description="Share MindfulU's free breathing exercises and mental health resources with friends aged 13+."
      path="/share"
      eyebrow="Share"
      heading="Know someone who could use a calm minute?"
      intro="Send a friend MindfulU's free exercises and resources. Only share with people aged 13 or older."
    >
      <div className="container mx-auto px-4 pb-16">
        <div className="max-w-xl mx-auto rounded-2xl border border-border bg-card p-6 sm:p-8">
          <label htmlFor="share-link" className="text-sm font-medium">Your share link</label>
          <input
            id="share-link"
            readOnly
            value={SHARE_URL}
            className="mt-2 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm break-all"
            onFocus={(e) => e.currentTarget.select()}
          />
          <div className="mt-4 flex flex-col sm:flex-row gap-3">
            <Button onClick={copy} className="flex-1">
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? "Copied" : "Copy link"}
            </Button>
            {canShare && (
              <Button variant="outline" onClick={share} className="flex-1">
                <Share2 className="w-4 h-4" /> Share
              </Button>
            )}
          </div>
          {error && (
            <p role="alert" className="mt-3 text-sm text-destructive">
              Couldn't copy automatically — select the link above and copy it.
            </p>
          )}
          <p className="mt-6 text-sm text-muted-foreground">
            MindfulU has no accounts, so we don't track who you share with. We only see an overall count
            of visits that arrive through this link — never names, emails or who sent it.
          </p>
        </div>
      </div>
    </PageLayout>
  );
};

export default Share;

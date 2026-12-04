import { useEffect, useState } from "react";
import { countBrowserOpening } from "@/lib/browser-openings";

export function BrowserOpeningCounter() {
  const [count, setCount] = useState<number | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setCount(countBrowserOpening());
    setReady(true);
  }, []);

  return (
    <div className="mt-6 border-t border-border pt-6 text-center">
      <p className="text-sm font-semibold text-foreground">
        Openings in this browser: {count === null ? (ready ? "Unavailable" : "…") : count.toLocaleString()}
      </p>
      <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
        This counter saves only a number in this browser, not names or device identifiers.
        It counts openings and reloads since the counter was added—not people or visits across the site.
        Moving between pages doesn't add to it. Clearing this site's browser data resets it.
      </p>
      {ready && count === null && (
        <p className="mt-2 text-sm text-muted-foreground">The opening count couldn't be saved in this browser.</p>
      )}
    </div>
  );
}
import { useState } from "react";
import { Phone, X } from "lucide-react";

export const CrisisBanner = () => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] bg-destructive text-destructive-foreground">
      <div className="container mx-auto px-4 flex items-center justify-center gap-3 py-2 text-sm">
        <Phone className="w-4 h-4 flex-shrink-0" />
        <span>
          <strong>In crisis?</strong> Call or text{" "}
          <a href="tel:988" className="underline font-bold hover:opacity-80 transition-opacity">
            988
          </a>{" "}
          (Suicide &amp; Crisis Lifeline) — free, confidential, 24/7.
        </span>
        <button
          onClick={() => setDismissed(true)}
          className="ml-2 p-1 rounded hover:bg-destructive-foreground/20 transition-colors flex-shrink-0"
          aria-label="Dismiss crisis banner"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

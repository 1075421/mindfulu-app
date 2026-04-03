import { useState } from "react";
import { Phone, X } from "lucide-react";

export const CrisisBanner = () => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] bg-destructive text-destructive-foreground">
      <div className="container mx-auto px-3 sm:px-4 flex items-center justify-center gap-2 sm:gap-3 py-1.5 sm:py-2 text-xs sm:text-sm">
        <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
        <span className="text-center">
          <strong>In crisis?</strong> Call/text{" "}
          <a href="tel:988" className="underline font-bold hover:opacity-80 transition-opacity">
            988
          </a>{" "}
          <span className="hidden xs:inline">(Suicide &amp; Crisis Lifeline) — </span>
          free, 24/7.
        </span>
        <button
          onClick={() => setDismissed(true)}
          className="ml-1 sm:ml-2 p-1 rounded hover:bg-destructive-foreground/20 transition-colors flex-shrink-0"
          aria-label="Dismiss crisis banner"
        >
          <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>
      </div>
    </div>
  );
};

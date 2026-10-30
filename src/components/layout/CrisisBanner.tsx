import { useState, useEffect, useRef } from "react";
import { Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export const CrisisBanner = () => {
  const [dismissed, setDismissed] = useState(false);
  const banner = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = banner.current;
    const update = () => document.documentElement.style.setProperty("--crisis-height", `${el ? el.getBoundingClientRect().height - (parseFloat(getComputedStyle(el).paddingTop) || 0) : 0}px`);
    update();
    if (!el) return;
    const observer = new ResizeObserver(update); observer.observe(el);
    return () => { observer.disconnect(); document.documentElement.style.setProperty("--crisis-height", "0px"); };
  }, [dismissed]);

  if (dismissed) return null;

  return (
    <div ref={banner} className="crisis-banner fixed top-0 left-0 right-0 z-[60] bg-destructive text-destructive-foreground">
      <div className="container mx-auto px-3 sm:px-4 flex items-center justify-center gap-2 sm:gap-3 py-1.5 sm:py-2 text-xs sm:text-sm">
        <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
        <span className="text-center">
          <strong>US crisis support:</strong> Call{" "}
          <a href="tel:988" className="underline font-bold hover:opacity-80 transition-opacity">
            988
          </a> or <a href="sms:988" className="underline font-bold">text 988</a>{" "}
          <span className="hidden xs:inline">(Suicide &amp; Crisis Lifeline) — </span>
          free, 24/7.
        </span>
        <Button variant="ghost" size="icon"
          onClick={() => setDismissed(true)}
          className="ml-1 sm:ml-2 p-1 rounded hover:bg-destructive-foreground/20 transition-colors flex-shrink-0"
          aria-label="Dismiss crisis banner"
        >
          <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </Button>
      </div>
    </div>
  );
};

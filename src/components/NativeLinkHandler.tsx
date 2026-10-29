import { useEffect } from "react";
import { isNative, openPublicResource } from "@/lib/native";
import { toast } from "@/hooks/use-toast";

/** Preserve normal internal routes; hand external HTTPS resources to the native browser. */
export function NativeLinkHandler() {
  useEffect(() => {
    if (!isNative()) return;
    const click = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      const target = event.target;
      const anchor = target instanceof Element ? target.closest("a[href]") : null;
      if (!(anchor instanceof HTMLAnchorElement) || anchor.hasAttribute("download")) return;
      const url = new URL(anchor.href);
      if (!["https:", "http:"].includes(url.protocol) || url.origin === window.location.origin) return;
      event.preventDefault();
      void openPublicResource(url.href).catch(() => toast({ title: "Couldn't open resource", description: "Please try again.", variant: "destructive" }));
    };
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, []);
  return null;
}
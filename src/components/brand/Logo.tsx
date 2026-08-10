import { cn } from "@/lib/utils";

/**
 * MindfulU brand mark — "ripple of calm".
 * Three rising arcs over a grounded dot: a breath expanding outward,
 * growth and steady support. Reads clearly down to 16px.
 */
export const LogoMark = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 32 32"
    className={cn("w-8 h-8", className)}
    role="img"
    aria-label="MindfulU"
    fill="none"
  >
    <circle cx="16" cy="16" r="16" className="fill-sage" />
    <g
      stroke="hsl(var(--primary-foreground))"
      strokeWidth="2"
      strokeLinecap="round"
      fill="none"
    >
      <path d="M8.5 22a7.5 7.5 0 0 1 15 0" />
      <path d="M13 22a3 3 0 0 1 6 0" opacity="0.85" />
      <path d="M4.5 22a11.5 11.5 0 0 1 4-8.7" opacity="0.55" />
      <path d="M27.5 22a11.5 11.5 0 0 0-4-8.7" opacity="0.55" />
    </g>
    <circle cx="16" cy="24.5" r="1.9" fill="hsl(var(--primary-foreground))" />
  </svg>
);

interface LogoProps {
  className?: string;
  markClassName?: string;
  textClassName?: string;
}

export const Logo = ({ className, markClassName, textClassName }: LogoProps) => (
  <span className={cn("inline-flex items-center gap-2.5", className)}>
    <LogoMark className={cn("w-8 h-8 shrink-0", markClassName)} />
    <span
      className={cn(
        "font-serif text-lg font-semibold tracking-tight text-foreground",
        textClassName
      )}
    >
      Mindful<span className="text-sage">U</span>
    </span>
  </span>
);

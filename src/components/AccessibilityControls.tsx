import { useAccessibility, type TextSize } from "@/hooks/use-accessibility";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Switch } from "@/components/ui/switch";
import { Moon, Type, BookOpen, Zap, RotateCcw } from "lucide-react";

const sizes: { value: TextSize; label: string }[] = [
  { value: "sm", label: "Small" },
  { value: "base", label: "Default" },
  { value: "lg", label: "Large" },
  { value: "xl", label: "X-Large" },
];

export const AccessibilityControls = () => {
  const {
    textSize,
    readableFont,
    reducedMotion,
    setTextSize,
    setReadableFont,
    setReducedMotion,
    reset,
  } = useAccessibility();

  return (
    <div className="card-elevated p-6 space-y-6">
      {/* Dark mode */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-sage/15 flex items-center justify-center flex-shrink-0">
            <Moon className="w-4 h-4 text-sage-dark" />
          </div>
          <div>
            <p className="font-semibold text-foreground">Dark mode</p>
            <p className="text-sm text-muted-foreground">
              Easier on the eyes in low-light settings.
            </p>
          </div>
        </div>
        <ThemeToggle />
      </div>

      {/* Text size */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-sage/15 flex items-center justify-center flex-shrink-0">
            <Type className="w-4 h-4 text-sage-dark" />
          </div>
          <div>
            <p className="font-semibold text-foreground">Text size</p>
            <p className="text-sm text-muted-foreground">
              Make body text larger across the whole app.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Text size">
          {sizes.map((s) => {
            const active = textSize === s.value;
            return (
              <button
                key={s.value}
                role="radio"
                aria-checked={active}
                onClick={() => setTextSize(s.value)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                  active
                    ? "bg-sage text-primary-foreground border-sage"
                    : "bg-background text-muted-foreground border-border hover:text-foreground"
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Readable font */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-sage/15 flex items-center justify-center flex-shrink-0">
            <BookOpen className="w-4 h-4 text-sage-dark" />
          </div>
          <div>
            <p className="font-semibold text-foreground">Readable font</p>
            <p className="text-sm text-muted-foreground">
              Switches to Atkinson Hyperlegible with extra spacing — helpful for dyslexia.
            </p>
          </div>
        </div>
        <Switch
          checked={readableFont}
          onCheckedChange={setReadableFont}
          aria-label="Toggle readable font"
        />
      </div>

      {/* Reduced motion */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-sage/15 flex items-center justify-center flex-shrink-0">
            <Zap className="w-4 h-4 text-sage-dark" />
          </div>
          <div>
            <p className="font-semibold text-foreground">Reduce motion</p>
            <p className="text-sm text-muted-foreground">
              Minimizes animations and transitions throughout the app.
            </p>
          </div>
        </div>
        <Switch
          checked={reducedMotion}
          onCheckedChange={setReducedMotion}
          aria-label="Toggle reduced motion"
        />
      </div>

      <div className="pt-2 border-t border-border/50">
        <button
          onClick={reset}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset to defaults
        </button>
      </div>
    </div>
  );
};

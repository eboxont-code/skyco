import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import {
  THEME_MODES,
  applyTheme,
  readStoredTheme,
  writeStoredTheme,
  type ThemeMode,
} from "@/lib/theme";
import { cn } from "@/lib/utils";

const labels: Record<ThemeMode, string> = {
  system: "System",
  light: "Light",
  dark: "Dark",
};

function systemIsDark() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function browserStorage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

/** System, Light and Dark. The choice is optional browser storage under `skyco.theme`. */
export function ThemeSwitch({ className }: { className?: string }) {
  const labelId = useId();
  const [mode, setMode] = useState<ThemeMode>("system");
  const [note, setNote] = useState("");
  const modeRef = useRef(mode);
  modeRef.current = mode;

  useEffect(() => {
    const stored = readStoredTheme(browserStorage());
    setMode(stored);
    applyTheme(stored, systemIsDark());
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (modeRef.current === "system") applyTheme("system", query.matches);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  function choose(next: ThemeMode) {
    setMode(next);
    applyTheme(next, systemIsDark());
    const saved = writeStoredTheme(browserStorage(), next);
    setNote(
      saved
        ? `Colour theme set to ${labels[next]}.`
        : `Colour theme set to ${labels[next]} for this visit. This browser did not keep the choice.`,
    );
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const index = THEME_MODES.indexOf(mode);
    const nextIndex =
      event.key === "ArrowRight" || event.key === "ArrowDown"
        ? (index + 1) % THEME_MODES.length
        : event.key === "ArrowLeft" || event.key === "ArrowUp"
          ? (index - 1 + THEME_MODES.length) % THEME_MODES.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? THEME_MODES.length - 1
              : -1;
    if (nextIndex < 0) return;
    event.preventDefault();
    const next = THEME_MODES[nextIndex];
    choose(next);
    event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]')[nextIndex]?.focus();
  }

  return (
    <div className={cn("max-w-full", className)}>
      <div
        id="skyco-theme"
        role="radiogroup"
        aria-labelledby={labelId}
        onKeyDown={onKeyDown}
        className="inline-flex max-w-full items-center gap-0.5 rounded-full border border-border bg-card/80 p-1 shadow-[var(--shadow-elevate)] backdrop-blur"
      >
        <span id={labelId} className="sr-only">
          Colour theme
        </span>
        {THEME_MODES.map((option) => {
          const selected = mode === option;
          const Icon = option === "system" ? Monitor : option === "light" ? Sun : Moon;
          return (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={labels[option]}
              tabIndex={selected ? 0 : -1}
              onClick={() => choose(option)}
              className={cn(
                "inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                selected
                  ? "bg-sky-deep text-primary-foreground"
                  : "text-foreground hover:bg-section-tint",
              )}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </button>
          );
        })}
      </div>
      <p role="status" aria-live="polite" className="sr-only">
        {note}
      </p>
    </div>
  );
}

"use client";

import { Moon, Sun } from "lucide-react";
import { setTheme, useTheme } from "@/components/providers/theme";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useTheme();
  const next = theme === "light" ? "dark" : "light";

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={theme ? `Switch to ${next} theme` : "Toggle color theme"}
      title={theme ? `Switch to ${next} theme` : "Toggle color theme"}
      className={`group relative grid size-10 place-items-center overflow-hidden rounded-full border border-line bg-bg-elevated/60 text-fg-muted transition-colors hover:border-line-strong hover:text-fg ${className}`}
    >
      {/* Both icons render; CSS picks one from data-theme so there is no flash or mismatch. */}
      <Sun
        aria-hidden
        className="size-[18px] transition-transform duration-500 dark:-translate-y-8 dark:rotate-90"
      />
      <Moon
        aria-hidden
        className="absolute size-[18px] translate-y-8 -rotate-90 transition-transform duration-500 dark:translate-y-0 dark:rotate-0"
      />
    </button>
  );
}

"use client";

import { Moon, Sun } from "lucide-react";
import { cn } from "@/utils/clsx";
import { useTheme } from "@/context/ThemeProvider";

export function ThemeToggle({ className }: { className?: string }) {
  const { toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle light and dark mode"
      title="Toggle light and dark mode"
      className={cn(
        "inline-flex size-10 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-colors duration-200 hover:bg-secondary hover:text-foreground",
        className,
      )}
    >
      {/* Icons swap via CSS so SSR and client markup always match */}
      <Sun className="hidden size-4 dark:block" aria-hidden />
      <Moon className="size-4 dark:hidden" aria-hidden />
    </button>
  );
}
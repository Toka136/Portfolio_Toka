import { cn } from "@/utils/clsx";
import type { ReactNode } from "react";

export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-2.5 font-mono text-xs font-medium tracking-[0.16em] text-primary uppercase",
        className,
      )}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-lime" />
      {children}
    </p>
  );
}
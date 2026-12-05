import { cn } from "@/utils/clsx";
import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "outline";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-primary-foreground hover:brightness-110 border border-primary",
  outline:
    "border border-border bg-background text-foreground hover:bg-secondary",
};

interface ButtonLinkProps extends ComponentProps<typeof Link> {
  variant?: Variant;
  size?: "md" | "lg";
}

export function ButtonLink({
  variant = "primary",
  size = "lg",
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      {...props}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors duration-200",
        size === "lg" ? "h-12 px-5" : "h-10 px-4",
        variants[variant],
        className,
      )}
    />
  );
}
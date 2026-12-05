"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/Site";
import { cn } from "@/utils/clsx";
import { ThemeToggle } from "./ThemeToggle";
import { ButtonLink } from "./ButtonLink";

/** Returns the id of the section that is crossing the middle of the viewport. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join("|");

  useEffect(() => {
    const elements = key
      .split("|")
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
          else setActive((cur) => (cur === entry.target.id ? null : cur));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [key]);

  return active;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(
    siteConfig.nav.map((item) => item.href.replace("#", "")),
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-[73px] w-full max-w-[1160px] items-center justify-between px-6">
        <Link
          href="/"
          aria-label={`${siteConfig.name} – home`}
          className="relative font-heading text-xl font-semibold tracking-tight text-foreground"
        >
          {siteConfig.initials}
          <span
            aria-hidden
            className="absolute -bottom-2 left-0 size-1 rounded-full bg-primary"
          />
        </Link>

        <nav aria-label="Primary" className="hidden h-full md:block">
          <ul className="flex h-full items-center gap-9">
            {siteConfig.nav.map((item) => {
              const isActive = active === item.href.replace("#", "");
              return (
                <li key={item.href} className="h-full">
                  <Link
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative flex h-full items-center text-sm transition-colors duration-200 hover:text-foreground",
                      isActive ? "text-foreground" : "text-muted-foreground",
                    )}
                  >
                    {item.label}
                    {/* active underline */}
                    <span
                      aria-hidden
                      className={cn(
                        "absolute inset-x-0 bottom-0 h-0.5 origin-left bg-primary transition-transform duration-300 ease-out",
                        isActive ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <ButtonLink
            href={siteConfig.cta.href}
            variant="outline"
            size="md"
            className="hidden sm:inline-flex"
          >
            {siteConfig.cta.label}
            <ArrowUpRight className="size-4" aria-hidden />
          </ButtonLink>

          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-md border border-border text-foreground md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!open}
        className="border-t border-border bg-background md:hidden"
      >
        <ul className="mx-auto flex max-w-[1160px] flex-col px-6 py-3">
          {siteConfig.nav.map((item) => {
            const isActive = active === item.href.replace("#", "");
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "block border-l-2 py-3 pl-3 text-base transition-colors hover:text-foreground",
                    isActive
                      ? "border-primary text-foreground"
                      : "border-transparent text-muted-foreground",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
          <li className="pt-2 pb-3 sm:hidden">
            <ButtonLink
              href={siteConfig.cta.href}
              variant="outline"
              onClick={() => setOpen(false)}
              className="w-full"
            >
              {siteConfig.cta.label}
              <ArrowUpRight className="size-4" aria-hidden />
            </ButtonLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
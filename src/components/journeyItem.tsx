import { Briefcase, GraduationCap } from "lucide-react";
import { cn } from "@/utils/clsx";
import type { JourneyEntry } from "@/data/journey";
import { appear } from "@/utils/Appear";

interface JourneyItemProps {
  entry: JourneyEntry;
  /** The scroll line has reached this entry – its dot lights up */
  active: boolean;
  /** The entry has been reached – its text plays in (and stays) */
  revealed: boolean;
}

const BULLET_START = 320;
const BULLET_STEP = 90;
const TAG_STEP = 50;

export function JourneyItem({ entry, active, revealed }: JourneyItemProps) {
  const bulletCount = entry.bullets?.length ?? 0;
  const tagsAt = BULLET_START + bulletCount * BULLET_STEP + 80;

  return (
    <>
      {/* Timeline dot */}
      <span
        aria-hidden
        className={cn(
          "absolute top-0 left-0 z-10 flex size-[18px] items-center justify-center rounded-full border bg-background transition-[border-color,color,scale,box-shadow] duration-500 ease-out",
          active
            ? "scale-100 border-primary text-primary shadow-[0_0_0_4px_var(--soft-glow)]"
            : "scale-90 border-border text-muted-foreground",
        )}
      >
        {entry.kind === "focus" && (
          <span
            className={cn(
              "size-1.5 rounded-full transition-colors duration-500",
              active ? "bg-lime" : "bg-muted-foreground/50",
            )}
          />
        )}
        {entry.kind === "work" && <Briefcase className="size-[9px]" />}
        {entry.kind === "education" && <GraduationCap className="size-[10px]" />}
      </span>

      <div className="pl-[52px]">
        <p
          {...appear(
            revealed,
            0,
            "font-mono text-[10px] tracking-[0.1em] text-primary uppercase",
          )}
        >
          {entry.label}
        </p>

        <h3
          {...appear(
            revealed,
            100,
            "mt-2 text-xl font-medium tracking-normal sm:text-[1.375rem]",
          )}
        >
          {entry.title}
        </h3>

        <p {...appear(revealed, 200, "mt-1.5 text-sm text-foreground")}>
          {entry.subtitle}
          {entry.period && (
            <span className="text-muted-foreground"> · {entry.period}</span>
          )}
        </p>

        {entry.description && (
          <p
            {...appear(
              revealed,
              BULLET_START,
              "mt-4 max-w-[34rem] text-sm leading-[1.7] text-muted-foreground",
            )}
          >
            {entry.description}
          </p>
        )}

        {entry.bullets && (
          <ul className="mt-4 max-w-[34rem] space-y-2.5">
            {entry.bullets.map((bullet, i) => (
              <li
                key={bullet}
                {...appear(
                  revealed,
                  BULLET_START + i * BULLET_STEP,
                  "flex gap-3 text-sm leading-[1.7] text-muted-foreground",
                )}
              >
                <span
                  aria-hidden
                  className="mt-[11px] h-px w-3 shrink-0 bg-primary/60"
                />
                {bullet}
              </li>
            ))}
          </ul>
        )}

        {entry.tags && (
          <ul
            aria-label={`${entry.title} highlights`}
            className="mt-4 flex flex-wrap gap-2"
          >
            {entry.tags.map((tag, j) => (
              <li key={tag} {...appear(revealed, tagsAt + j * TAG_STEP)}>
                <span className="block rounded-sm border border-border px-2 py-1 font-mono text-[10px] leading-none text-lime">
                  {tag}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
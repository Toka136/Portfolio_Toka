"use client";

import Image from "next/image";
import { ArrowUpRight, Lock } from "lucide-react";
import { FaGithubSquare } from "react-icons/fa";
import { useInView } from "./useInView";
import { cn } from "@/utils/clsx";
import type { Project } from "@/data/projects";

/** Fades + lifts an element in once `active`, after `delay` ms. */
function appear(active: boolean, delay: number, extra?: string) {
  return {
    style: active ? { transitionDelay: `${delay}ms` } : undefined,
    className: cn(
      "transition-[opacity,translate] duration-500 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none",
      active ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
      extra,
    ),
  };
}

/* Text sequence, in ms after the card starts to land */
const TEXT_START = 350;
const TEXT_STEP = 130;
const CHIP_STEP = 50;

interface ProjectCardProps {
  project: Project;
  index: number;
  previewClassName?: string;
  className?: string;
}

export function ProjectCard({
  project,
  index,
  previewClassName,
  className,
}: ProjectCardProps) {
  const [ref, inView] = useInView<HTMLLIElement>(0.15);
  const delay = (index % 2) * 150;
  const titleId = `project-${project.id}`;

  // category → title → description → chips (one by one) → footer
  const categoryAt = delay + TEXT_START;
  const titleAt = categoryAt + TEXT_STEP;
  const descriptionAt = titleAt + TEXT_STEP;
  const chipsAt = descriptionAt + TEXT_STEP;
  const footerAt = chipsAt + project.stack.length * CHIP_STEP + TEXT_STEP;

  return (
    <li
      ref={ref}
      style={inView ? { transitionDelay: `${delay}ms` } : undefined}
      className={cn(
        "transition-[opacity,translate] duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none",
        inView ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0",
        className,
      )}
    >
      <article
        aria-labelledby={titleId}
        className="group flex h-full flex-col rounded-md border border-border bg-card p-1.5 transition-colors duration-200 hover:border-primary/60"
      >
        {/* Screenshot */}
        <div
          className={cn(
            "relative overflow-hidden rounded-sm border border-border bg-surface-deep",
            previewClassName,
          )}
        >
          <div
            style={inView ? { transitionDelay: `${delay}ms` } : undefined}
            className={cn(
              "absolute inset-0 transition-transform duration-[1200ms] ease-out motion-reduce:scale-100 motion-reduce:transition-none",
              inView ? "scale-100" : "scale-105",
            )}
          >
            {project.image ? (
              <Image
                src={project.image.src}
                alt={project.image.alt}
                fill
                sizes="(min-width: 1024px) 700px, 100vw"
                className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            ) : (
              <div
                aria-hidden
                className="flex h-full items-center justify-center font-heading text-5xl font-semibold text-muted-foreground/30"
              >
                {project.title.charAt(0)}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-1 flex-col px-4 pt-4 pb-3">
          <div
            {...appear(
              inView,
              categoryAt,
              "flex items-center justify-between font-mono text-[10px] tracking-[0.1em] text-muted-foreground uppercase",
            )}
          >
            <span>{project.category}</span>
            <span aria-hidden>{String(index + 1).padStart(2, "0")}</span>
          </div>

          <h3
            id={titleId}
            {...appear(
              inView,
              titleAt,
              "mt-4 text-[1.375rem] font-semibold tracking-normal",
            )}
          >
            {project.title}
          </h3>

          <p
            {...appear(
              inView,
              descriptionAt,
              "mt-2 text-sm leading-relaxed text-muted-foreground",
            )}
          >
            {project.description}
          </p>

          <ul
            aria-label={`${project.title} tech stack`}
            className="mt-4 flex flex-wrap gap-2"
          >
            {project.stack.map((tech, j) => (
              <li
                key={tech}
                {...appear(inView, chipsAt + j * CHIP_STEP)}
              >
                <span className="block rounded-sm border border-border px-2 py-1 font-mono text-[10px] leading-none text-muted-foreground transition-colors duration-200 hover:border-primary/40 hover:text-foreground">
                  {tech}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-6">
            <div
              {...appear(
                inView,
                footerAt,
                "flex items-center gap-5 border-t border-border pt-4",
              )}
            >
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} – live demo (opens in a new tab)`}
                className="inline-flex h-8 items-center gap-1.5 rounded-sm border border-border px-3 font-mono text-[11px] text-foreground transition-colors duration-200 hover:border-primary/60 hover:text-primary"
              >
                Live demo
                <ArrowUpRight className="size-3" aria-hidden />
              </a>

              {project.sourceUrl ? (
                <a
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} – source code on GitHub (opens in a new tab)`}
                  className="inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors duration-200 hover:text-foreground"
                >
                  <FaGithubSquare className="size-3.5" aria-hidden />
                  Source
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Lock className="size-3.5" aria-hidden />
                  Client project
                </span>
              )}
            </div>
          </div>
        </div>
      </article>
    </li>
  );
}
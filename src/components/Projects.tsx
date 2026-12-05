"use client";

import { cn } from "@/utils/clsx";
import { useInView } from "./useInView";
import { Eyebrow } from "./eyeBrow";
import { projects } from "@/data/projects";
import { ProjectCard } from "./projectCard";



/** Per-card layout on the 12-column desktop grid (2 on top, 1 centred below). */
const layouts = [
  { span: "lg:col-span-7", preview: "h-60 lg:h-[290px]" },
  { span: "lg:col-span-5", preview: "h-60 lg:h-[290px]" },
  { span: "lg:col-span-8 lg:col-start-3", preview: "h-60 lg:h-[340px]" },
];

export function Projects() {
  const [headRef, headIn] = useInView<HTMLDivElement>(0.3);

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="border-b border-border"
    >
      <div className="mx-auto w-full max-w-[1160px] px-6 py-20 lg:py-28">
        <div
          ref={headRef}
          className={cn(
            "flex items-end justify-between gap-8 transition-[opacity,translate] duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none",
            headIn ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
          )}
        >
          <div>
            <Eyebrow>Selected work</Eyebrow>
            <h2
              id="projects-title"
              className="mt-5 text-[2rem] leading-[1.2] font-semibold tracking-tight sm:text-[2.5rem]"
            >
              A few things taking shape.
            </h2>
            <p className="mt-4 max-w-[34rem] text-base text-muted-foreground">
              Full-stack applications built end to end — from REST APIs and
              databases to polished, responsive interfaces.
            </p>
          </div>

          <div className="hidden shrink-0 items-center gap-3 sm:flex" aria-hidden>
            <span className="font-heading text-5xl font-medium text-primary">
              {String(projects.length).padStart(2, "0")}
            </span>
            <span className="font-mono text-[10px] leading-snug tracking-[0.12em] text-muted-foreground uppercase">
              Selected
              <br />
              projects
            </span>
          </div>
        </div>

        <ul className="mt-12 grid gap-4 lg:grid-cols-12">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              className={layouts[i]?.span ?? "lg:col-span-6"}
              previewClassName={layouts[i]?.preview ?? "h-60"}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
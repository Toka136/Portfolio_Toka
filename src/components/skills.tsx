"use client";

import { CodeXml, Database, Server } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useInView } from "./useInView";
import { Eyebrow } from "./eyeBrow";
import { cn } from "@/utils/clsx";


interface SkillGroup {
  title: string;
  Icon: LucideIcon;
  skills: ReadonlyArray<string>;
}

const groups: ReadonlyArray<SkillGroup> = [
  {
    title: "Frontend",
    Icon: CodeXml,
    skills: [
      "JavaScript (ES6+)",
      "TypeScript",
      "React.js",
      "Next.js",
      "HTML5 & CSS3",
      "Tailwind CSS",
      "Redux Toolkit",
      "TanStack Query",
    ],
  },
  {
    title: "Backend",
    Icon: Server,
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Authentication",
      "Prisma ORM",
    ],
  },
  {
    title: "Data & tools",
    Icon: Database,
    skills: [
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Docker",
      "Git & GitHub",
      "Postman",
      "Cloudinary",
    ],
  },
];

/* Animation timing (ms) */
const CARD_STAGGER = 180; // gap between cards
const CHIPS_START = 550; // chips begin once their card has mostly landed
const CHIP_STAGGER = 55; // gap between chips

export function Skills() {
  const [gridRef, inView] = useInView<HTMLUListElement>(0.2);

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="border-b border-border"
    >
      <div className="mx-auto w-full max-w-[1160px] px-6 py-20 lg:py-28">
        <Eyebrow>Tools of the trade</Eyebrow>

        <h2
          id="skills-title"
          className="mt-5 text-[2rem] leading-[1.2] font-semibold tracking-tight sm:text-[2.5rem]"
        >
          A toolkit for the whole stack.
        </h2>

        <p className="mt-4 max-w-[34rem] text-base text-muted-foreground">
          From first render to production-ready service, here are the tools I
          reach for.
        </p>

        <ul ref={gridRef} className="mt-12 grid gap-4 md:grid-cols-3">
          {groups.map(({ title, Icon, skills }, i) => {
            // Cards arrive from the right, so the right-most card lands first.
            const cardDelay = (groups.length - 1 - i) * CARD_STAGGER;

            return (
              <li
                key={title}
                style={inView ? { transitionDelay: `${cardDelay}ms` } : undefined}
                className={cn(
                  "transition-[opacity,translate] duration-700 ease-out motion-reduce:translate-x-0 motion-reduce:opacity-100 motion-reduce:transition-none",
                  inView ? "translate-x-0 opacity-100" : "translate-x-16 opacity-0",
                )}
              >
                <article className="h-full rounded-md border border-border bg-card p-6 transition-colors duration-200 hover:border-primary/60">
                  <div className="flex items-start justify-between">
                    <span className="flex size-[37px] items-center justify-center rounded-md border border-primary/40 bg-primary/10 text-primary">
                      <Icon className="size-4" strokeWidth={1.5} aria-hidden />
                    </span>
                    <span
                      aria-hidden
                      className="mt-3 font-mono text-[10px] text-muted-foreground"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-semibold tracking-normal">
                    {title}
                  </h3>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {skills.map((skill, j) => (
                      <li
                        key={skill}
                        style={
                          inView
                            ? {
                                transitionDelay: `${
                                  cardDelay + CHIPS_START + j * CHIP_STAGGER
                                }ms`,
                              }
                            : undefined
                        }
                        className={cn(
                          "transition-[opacity,translate] duration-500 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none",
                          inView
                            ? "translate-y-0 opacity-100"
                            : "translate-y-2 opacity-0",
                        )}
                      >
                        <span className="block rounded-sm border border-border px-2.5 py-1 text-[11px] leading-4 text-muted-foreground transition-colors duration-200 hover:border-primary/40 hover:text-foreground">
                          {skill}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            );
          })}
        </ul>

        <p className="mt-6 flex items-center gap-2.5 font-mono text-[11px] text-muted-foreground">
          <span aria-hidden className="size-1.5 rounded-full bg-lime" />
          Constantly learning. Always building.
        </p>
      </div>
    </section>
  );
}
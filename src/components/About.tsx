import Link from "next/link";
import { ArrowRight, Braces, Database, Globe, Server } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Eyebrow } from "./eyeBrow";

interface Highlight {
  title: string;
  description: string;
  Icon: LucideIcon;
}

const highlights: ReadonlyArray<Highlight> = [
  {
    title: "Interfaces with intent",
    description:
      "Responsive, user-friendly experiences that feel natural to use.",
    Icon: Globe,
  },
  {
    title: "Systems that hold up",
    description:
      "RESTful APIs, backend services, and secure authentication flows.",
    Icon: Server,
  },
  {
    title: "Data with structure",
    description:
      "Thoughtful database design shaped around real application needs.",
    Icon: Database,
  },
  {
    title: "Code built to grow",
    description:
      "Maintainable foundations, open-minded learning, and steady improvement.",
    Icon: Braces,
  },
];

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="border-y border-border bg-surface-deep"
    >
      <div className="mx-auto grid w-full md:w-[90%] items-center gap-14 px-6 py-20 lg:grid-cols-[minmax(0,1fr)_607px] lg:gap-16 lg:py-28">
        <div>
          <Eyebrow>A little about me</Eyebrow>

          <h2
            id="about-title"
            className="mt-5 text-[2rem] leading-[1.2] font-semibold tracking-tight sm:text-[2.5rem]"
          >
            Thoughtful in approach.
            <br />
            Purposeful in execution.
          </h2>

          <p className="mt-8 max-w-md text-base leading-[1.8] text-muted-foreground">
           I’m a Computer and Information Science graduate and Full-Stack Developer who enjoys turning ideas into functional, well-crafted web applications. From building intuitive user interfaces to designing reliable APIs and deploying production-ready applications, I care about writing clean code, solving problems, and creating software that works as well as it feels.
          </p>

          <Link
            href="#journey"
            className="group mt-8 inline-flex items-center gap-2.5 text-sm text-primary"
          >
            <span className="underline-offset-4 group-hover:underline">
              More about my journey
            </span>
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </div>

        <ol className="divide-y divide-border border-y border-border">
          {highlights.map(({ title, description, Icon }, i) => (
            <li
              key={title}
              className="group grid grid-cols-[3.3rem_minmax(0,1fr)_auto] items-center gap-x-0 py-[22px]"
            >
              <span
                aria-hidden
                className="self-start pt-[5px] font-mono text-[10px] text-primary"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-base font-medium tracking-normal text-foreground">
                  {title}
                </h3>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  {description}
                </p>
              </div>
              <Icon
                className="ml-4 size-[18px] text-muted-foreground transition-colors duration-200 group-hover:text-primary"
                strokeWidth={1.5}
                aria-hidden
              />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
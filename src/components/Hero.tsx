import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, GitBranchPlus, LinkInterlockedIcon } from "lucide-react";
import { siteConfig } from "@/Site";
import { ButtonLink } from "./ButtonLink";
import { CodeCard } from "./CodeCard";
import { FaLinkedin, FaSquareGithub } from "react-icons/fa6";

const socials = [
  { label: "GitHub", href: siteConfig.socials.github, Icon: <FaSquareGithub /> },
  { label: "LinkedIn", href: siteConfig.socials.linkedin, Icon: <FaLinkedin/> },
];

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-[calc(100svh-73px)] flex-col overflow-hidden"
    >
      {/* faint grid backdrop using the existing --hero-grid token */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60 bg-[linear-gradient(var(--hero-grid)_1px,transparent_1px),linear-gradient(90deg,var(--hero-grid)_1px,transparent_1px)]"
      />

      <div className="relative mx-auto grid w-full md:w-[90%] flex-1 content-center items-center gap-16 px-6 py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:gap-12 lg:py-8">
        <div>
          <p className="mb-6 flex items-center gap-2.5 font-mono text-xs font-medium tracking-[0.16em] text-primary uppercase">
            <span aria-hidden className="size-1.5 rounded-full bg-lime" />
            Hello, I’m Toka Karam
          </p>

          <h1
            id="hero-title"
            className="max-w-150 text-[2.75rem] leading-[1.05] font-semibold tracking-tight sm:text-6xl lg:text-[4rem]"
          >
            Building modern web experiences{" "}
            <span className="text-primary">&amp; scalable applications.</span>
          </h1>

          <p className="mt-8 max-w-136 text-base leading-[1.7] text-muted-foreground sm:text-lg">
            A Full-Stack Developer passionate about building responsive user
            interfaces and reliable backend applications using modern web
            technologies.
          </p>

          <ul
            aria-label="Core technologies"
            className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-foreground"
          >
            {siteConfig.techStack.map((tech, i) => (
              <li key={tech} className="flex items-center gap-3">
                {i > 0 && (
                  <span aria-hidden className="size-1 rounded-full bg-lime" />
                )}
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="#projects" variant="primary">
              View my work
              <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
            <ButtonLink href="#contact" variant="outline">
              Contact me
              <ArrowUpRight className="size-4" aria-hidden />
            </ButtonLink>
          </div>

          <ul className="mt-9 flex items-center gap-6">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors duration-200 hover:text-foreground"
                >
                  {Icon }
                  {label}
                  <ArrowUpRight
                    className="size-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="pb-10 lg:pb-0">
          <CodeCard />
        </div>
      </div>

      <div className="relative mx-auto flex w-full max-w-290 items-center justify-between px-6 pb-8 font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
        <Link
          href="#about"
          className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
        >
          Scroll to explore
          <ArrowDown className="size-3.5 text-primary" aria-hidden />
        </Link>
        <span aria-hidden className="hidden sm:inline">
          01 / 05
        </span>
      </div>
    </section>
  );
}
import { siteConfig } from "@/Site";
import { ArrowUpRight, GitBranch, Link, Mail } from "lucide-react";
import { Eyebrow } from "./eyeBrow";
import { ContactForm } from "./contactForm";
import { FaLinkedin, FaSquareGithub } from "react-icons/fa6";
const CONTACT_EMAIL = "tokakaram212@gmail.com";

const socials = [
  { label: "GitHub", href: siteConfig.socials.github, Icon: <FaSquareGithub /> },
  { label: "LinkedIn", href: siteConfig.socials.linkedin, Icon:<FaLinkedin /> },
];

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-surface-deep"
    >
      <div className="mx-auto grid w-full max-w-[1160px] items-center gap-14 px-6 py-20 lg:grid-cols-[minmax(0,1fr)_442px] lg:gap-16 lg:py-28">
        <div>
          <Eyebrow>What’s next?</Eyebrow>

          <h2
            id="contact-title"
            className="mt-5 text-4xl leading-[1.2] font-semibold tracking-tight sm:text-5xl"
          >
            Let’s build something <span className="text-primary">together.</span>
          </h2>

          <p className="mt-6 max-w-[27rem] text-base leading-[1.7] text-muted-foreground">
            Open to junior full-stack opportunities, collaborations, and
            interesting projects. Have an idea? I’d love to hear about it.
          </p>

          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="group mt-8 flex w-full max-w-[218px] items-center justify-between gap-3 border-b border-border py-3 font-mono text-xs text-foreground transition-colors duration-200 hover:border-primary"
          >
            <span className="flex items-center gap-3">
              <Mail className="size-4" strokeWidth={1.5} aria-hidden />
              {CONTACT_EMAIL}
            </span>
            <ArrowUpRight
              className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden
            />
          </a>

          <ul className="mt-6 flex items-center gap-6">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors duration-200 hover:text-foreground"
                >
                 {Icon}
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

        <ContactForm email={CONTACT_EMAIL} />
      </div>
    </section>
  );
}
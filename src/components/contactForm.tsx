"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowUpRight, MessageSquareText } from "lucide-react";

const fieldClass =
  "w-full rounded-sm border border-input bg-background px-3.5 text-sm text-foreground transition-colors duration-200 placeholder:text-muted-foreground/70 hover:border-muted-foreground/40 focus-visible:border-ring focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring";

const labelClass = "mb-2 block text-xs font-medium text-foreground";

export function ContactForm({ email }: { email: string }) {
  const id = useId();
  const [values, setValues] = useState({ name: "", email: "", message: "" });

  const update =
    (key: keyof typeof values) =>
    (e: { target: { value: string } }) =>
      setValues((v) => ({ ...v, [key]: e.target.value }));

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const subject = `Hello from ${values.name.trim()}`;
    const body = `${values.message.trim()}\n\n— ${values.name.trim()}\n${values.email.trim()}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-labelledby={`${id}-title`}
      className="rounded-md border border-border bg-card p-6"
    >
      <div className="mb-7 flex items-center justify-between">
        <h3
          id={`${id}-title`}
          className="font-mono text-[10px] font-normal tracking-[0.14em] text-primary uppercase"
        >
          01 / Say hello
        </h3>
        <MessageSquareText
          className="size-[18px] text-primary"
          strokeWidth={1.5}
          aria-hidden
        />
      </div>

      <div className="space-y-4">
        <div>
          <label htmlFor={`${id}-name`} className={labelClass}>
            Your name
          </label>
          <input
            id={`${id}-name`}
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Jane Smith"
            value={values.name}
            onChange={update("name")}
            className={`${fieldClass} h-[41px]`}
          />
        </div>

        <div>
          <label htmlFor={`${id}-email`} className={labelClass}>
            Email address
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="jane@example.com"
            value={values.email}
            onChange={update("email")}
            className={`${fieldClass} h-[41px]`}
          />
        </div>

        <div>
          <label htmlFor={`${id}-message`} className={labelClass}>
            What’s on your mind?
          </label>
          <textarea
            id={`${id}-message`}
            name="message"
            required
            placeholder="A little about your project or opportunity…"
            value={values.message}
            onChange={update("message")}
            className={`${fieldClass} min-h-[105px] resize-y py-3`}
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 flex h-[43px] w-full items-center justify-between rounded-sm bg-primary px-5 text-base font-medium text-primary-foreground transition-[filter] duration-200 hover:brightness-110"
      >
        Prepare email
        <ArrowUpRight className="size-4" aria-hidden />
      </button>

      <p className="mt-8 text-[10px] text-muted-foreground">
        Submitting opens a draft in your email app.
      </p>
    </form>
  );
}
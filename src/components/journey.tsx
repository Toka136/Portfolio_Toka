"use client";

import { useEffect, useRef, useState } from "react";
import { GraduationCap } from "lucide-react";
import { journey } from "@/data/journey";
import { useInView } from "./useInView";
import { JourneyItem } from "./journeyItem";
import { appear } from "@/utils/Appear";
import { Eyebrow } from "./eyeBrow";

/** Where the "reading line" sits in the viewport (0 = top, 1 = bottom). */
const READ_LINE = 0.6;

export function Journey() {
  const [introRef, introIn] = useInView<HTMLDivElement>(0.3);

  const listRef = useRef<HTMLOListElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLLIElement | null>>([]);

  const [activeCount, setActiveCount] = useState(0); // dots currently lit
  const [revealedCount, setRevealedCount] = useState(0); // entries shown (sticky)

  useEffect(() => {
    const list = listRef.current;
    const fill = fillRef.current;
    if (!list || !fill) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = list.getBoundingClientRect();
      const lineY = window.innerHeight * READ_LINE - rect.top;
      const fillPx = Math.min(Math.max(lineY, 0), rect.height);
      fill.style.height = `${fillPx}px`;

      let count = 0;
      itemRefs.current.forEach((el, i) => {
        // dot centre sits ~9px below the item's top edge
        if (el && el.offsetTop + 9 <= lineY) count = i + 1;
      });

      setActiveCount(count);
      setRevealedCount((prev) => Math.max(prev, count));
    };

    if (reduceMotion) {
      fill.style.height = "100%";
      setActiveCount(journey.length);
      setRevealedCount(journey.length);
      return;
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      id="journey"
      aria-labelledby="journey-title"
      className="border-b border-border"
    >
      <div className="mx-auto grid w-full max-w-[1160px] gap-14 px-6 py-20 lg:grid-cols-[minmax(0,1fr)_580px] lg:gap-16 lg:py-28">
        {/* Intro (sticks while the timeline scrolls) */}
        <div className="lg:self-start">
          <div ref={introRef} className="lg:sticky lg:top-32">
            <div {...appear(introIn, 0)}>
              <Eyebrow>The journey so far</Eyebrow>
            </div>

            <h2
              id="journey-title"
              {...appear(
                introIn,
                120,
                "mt-5 text-[2rem] leading-[1.2] font-semibold tracking-tight sm:text-[2.5rem]",
              )}
            >
              Grounded in learning.
              <br />
              Moving forward.
            </h2>

            <p
              {...appear(
                introIn,
                240,
                "mt-5 max-w-[30rem] text-base leading-[1.7] text-muted-foreground",
              )}
            >
              A foundation in computer science, with room to keep building.
            </p>

            <div
              {...appear(
                introIn,
                360,
                "mt-10 max-w-[355px] border-t border-border pt-7",
              )}
            >
              <div className="flex gap-3">
                <GraduationCap
                  className="mt-0.5 size-[18px] shrink-0 text-lime"
                  strokeWidth={1.5}
                  aria-hidden
                />
                <p className="max-w-[19rem] text-sm leading-relaxed text-muted-foreground">
                  Good work starts with strong fundamentals — and keeps getting
                  better with practice.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <ol ref={listRef} className="relative">
          <div
            aria-hidden
            className="absolute top-0 bottom-0 left-[8.5px] w-px bg-border"
          />
          <div
            ref={fillRef}
            aria-hidden
            className="absolute top-0 left-[8.5px] w-px bg-primary shadow-[0_0_8px_var(--soft-glow)]"
            style={{ height: 0 }}
          />

          {journey.map((entry, i) => (
            <li
              key={entry.id}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              className="relative pb-14 last:pb-0"
            >
              <JourneyItem
                entry={entry}
                active={i < activeCount}
                revealed={i < revealedCount}
              />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
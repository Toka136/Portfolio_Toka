import { CodeXml, Ellipsis, Sparkles } from "lucide-react";

type TokenType = "kw" | "str" | "txt" | "cmt";
type Line = ReadonlyArray<readonly [TokenType, string]>;

const tone: Record<TokenType, string> = {
  kw: "text-primary",
  str: "text-lime",
  txt: "text-foreground",
  cmt: "text-muted-foreground",
};

const lines: ReadonlyArray<Line> = [
  [["kw", "const"], ["txt", " developer = {"]],
  [["txt", "  name: "], ["str", '"Toka Karam"'], ["txt", ","]],
  [["txt", "  focus: "], ["str", '"full-stack"'], ["txt", ","]],
  [["txt", "  frontend: ["]],
  [["txt", "    "], ["str", '"React"'], ["txt", ", "], ["str", '"Next.js"']],
  [["txt", "  ],"]],
  [["txt", "  backend: ["], ["str", '"Node.js"'], ["txt", ", "], ["str", '"Express"'], ["txt", "],"]],
  [["txt", "  principle: "], ["str", '"ship with care"']],
  [["txt", "};"]],
  [["cmt", "// Good systems feel simple."]],
];

export function CodeCard() {
  return (
    <div className="relative mx-auto w-full max-w-130 lg:max-w-none">
      <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
        <span>Selected stack</span>
        <span>01 — 04</span>
      </div>

      <div className="relative">
        {/* tilted outline frame behind the card */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-3 -right-1 -bottom-6 -left-4 border border-primary/50 transform-[skewX(-4deg)_skewY(1deg)] sm:-left-10"
        />

       <figure
  aria-label="Code snippet describing Toka Karam’s stack"
  className="relative overflow-hidden rounded-md border border-border bg-surface-deep shadow-lg transition-transform duration-400 ease-in-out    hover:transform-[perspective(1000px)_rotateY(10deg)] hover:border-primary/50"
>
          <div className="relative flex h-12.5 items-center justify-between border-b border-border bg-surface-raised px-4">
            <div className="flex gap-1.5" aria-hidden>
              <span className="size-2 rounded-full bg-destructive" />
              <span className="size-2 rounded-full bg-[oklch(0.82_0.15_85)]" />
              <span className="size-2 rounded-full bg-lime" />
            </div>
            <figcaption className="absolute inset-x-0 flex items-center justify-center gap-2 font-mono text-[11px] text-muted-foreground">
              <CodeXml className="size-3.5 text-primary" aria-hidden />
              toka.config.ts
            </figcaption>
            <Ellipsis className="relative size-4 text-muted-foreground" aria-hidden />
          </div>

          <pre className="overflow-x-auto px-5 py-5 font-mono text-[11px] leading-[26.5px] sm:text-xs">
            <code className="block">
              {lines.map((line, i) => (
                <span
                  key={i}
                  className={`grid grid-cols-[2rem_1fr] ${i === 9 ? "mt-2" : ""}`}
                >
                  <span aria-hidden className="text-muted-foreground/70 select-none">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="whitespace-pre">
                    {line.map(([type, text], j) => (
                      <span key={j} className={tone[type]}>
                        {text}
                      </span>
                    ))}
                  </span>
                </span>
              ))}
            </code>
          </pre>

          <div className="flex items-center gap-2 border-t border-border px-4 py-2.5 font-mono text-[10px] text-muted-foreground">
            <span aria-hidden className="size-1.5 rounded-full bg-lime" />
            All systems ready
          </div>
        </figure>

        <aside className="absolute -right-2 -bottom-9 flex items-center gap-3 rounded-md border border-border bg-card px-4 py-3 shadow-md sm:-right-6 sm:-bottom-11">
          <Sparkles className="size-4 shrink-0 text-lime" aria-hidden />
          <p className="text-xs leading-snug text-muted-foreground">
            Built with curiosity
            <br />
            and a little caffeine.
          </p>
        </aside>
      </div>
    </div>
  );
}
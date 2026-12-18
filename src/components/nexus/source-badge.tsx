import { cn } from "@/lib/utils";

export type SourceKind = "canon" | "summary" | "fan";

const labels: Record<SourceKind, string> = {
  canon: "Official canon",
  summary: "Fan-written summary",
  fan: "Fan-made",
};

const descriptions: Record<SourceKind, string> = {
  canon: "Facts from the manga, the anime or official character profiles.",
  summary: "Written by this site to describe what the story shows.",
  fan: "Made up by this site, such as demo ratings and groupings. Not official.",
};

/** Says whether a block of information is official canon or made by fans. */
export function SourceBadge({ kind, className }: { kind: SourceKind; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wider whitespace-nowrap uppercase",
        kind === "canon" && "border-primary-glow/50 bg-primary/15 text-primary-glow",
        kind === "summary" && "border-border bg-secondary text-muted-foreground",
        kind === "fan" && "border-accent/40 bg-accent/10 text-accent",
        className,
      )}
    >
      {labels[kind]}
    </span>
  );
}

export function SourceLegend() {
  return (
    <ul className="grid gap-3 text-sm text-muted-foreground sm:grid-cols-3">
      {(Object.keys(labels) as SourceKind[]).map((kind) => (
        <li key={kind} className="rounded-lg border border-border bg-card/60 p-3">
          <SourceBadge kind={kind} />
          <p className="mt-2">{descriptions[kind]}</p>
        </li>
      ))}
    </ul>
  );
}

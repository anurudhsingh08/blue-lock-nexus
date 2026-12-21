import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { SourceBadge, type SourceKind } from "../source-badge";

/** Shown wherever a fact has not been checked against an official source yet. */
export function Unknown() {
  return <span className="text-muted-foreground/70 italic">Unknown</span>;
}

/** A numbered chapter of the profile with a glowing divider line. */
export function ProfileSection({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-36 pt-12 sm:pt-16">
      <div className="nexus-reveal grid grid-cols-[auto_auto_minmax(0,1fr)] items-center gap-3 sm:gap-4">
        <span className="font-display text-sm font-semibold text-accent tabular-nums">{index}</span>
        <h2
          id={`${id}-title`}
          className="text-xl font-bold tracking-wide uppercase sm:text-2xl"
        >
          {title}
        </h2>
        <span className="h-px bg-linear-to-r from-accent/70 to-transparent" aria-hidden="true" />
      </div>
      <div className="mt-5 grid gap-4 sm:mt-6 sm:grid-cols-2">{children}</div>
    </section>
  );
}

export function InfoCard({
  title,
  source,
  wide = false,
  children,
}: {
  title: string;
  source: SourceKind;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "nexus-reveal bg-gradient-card shadow-soft min-w-0 rounded-2xl border border-border p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-glow sm:p-6",
        wide && "sm:col-span-2",
      )}
    >
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
        <h3 className="font-display truncate text-sm font-semibold tracking-[0.18em] uppercase">
          {title}
        </h3>
        <SourceBadge kind={source} />
      </div>
      <div className="mt-4 text-sm leading-relaxed text-foreground/90 sm:text-base">{children}</div>
    </div>
  );
}

export type Fact = { label: string; value: string | undefined; lang?: string };

export function FactGrid({ facts }: { facts: Fact[] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-3">
      {facts.map((f) => (
        <div key={f.label} className="min-w-0 border-l-2 border-accent/40 pl-3">
          <dt className="font-display text-[11px] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
            {f.label}
          </dt>
          <dd
            className="mt-1 font-medium break-words"
            {...(f.lang && f.value ? { lang: f.lang } : {})}
          >
            {f.value ?? <Unknown />}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function ChipList({ items }: { items: string[] | undefined }) {
  if (!items?.length) return <Unknown />;
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-sm font-semibold text-accent"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export function BulletList({ items }: { items: string[] | undefined }) {
  if (!items?.length) return <Unknown />;
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
          <span className="mt-2 size-1.5 rounded-full bg-accent" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function StatTile({
  label,
  value,
  note,
  source,
}: {
  label: string;
  value: ReactNode;
  note?: string;
  source: SourceKind;
}) {
  return (
    <div className="bg-gradient-card shadow-soft min-w-0 rounded-xl border border-border p-4 transition-all duration-300 hover:border-accent/50 hover:shadow-glow">
      <p className="font-display text-[11px] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
        {label}
      </p>
      <p className="font-display mt-1 text-2xl font-bold tabular-nums sm:text-3xl">{value}</p>
      {note ? <p className="mt-1 text-xs text-muted-foreground">{note}</p> : null}
      <SourceBadge kind={source} className="mt-3" />
    </div>
  );
}

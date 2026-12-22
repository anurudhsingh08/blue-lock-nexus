import { Link } from "@tanstack/react-router";
import { Menu, Search, X } from "lucide-react";
import { useEffect, useState } from "react";

import { navItems } from "@/lib/nexus-data";

import { NavItemLink } from "./nav-link";

export function Wordmark() {
  return (
    <span className="flex items-center gap-2 font-display text-base font-bold tracking-[0.18em] uppercase">
      <svg viewBox="0 0 24 24" className="size-6 text-accent" aria-hidden="true">
        <polygon
          points="12,2 22,9.5 18.2,21 5.8,21 2,9.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="12.5" r="2.6" fill="currentColor" />
      </svg>
      <span>
        Blue Lock <span className="text-gradient-nexus">Nexus</span>
      </span>
    </span>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" hash="home" aria-label="Blue Lock Nexus home" className="shrink-0">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.label}>
                <NavItemLink
                  item={item}
                  className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden aria-[current=page]:text-accent"
                />
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <Link
            to="/characters"
            aria-label="Search the character database"
            onClick={() => setOpen(false)}
            className="inline-flex size-11 items-center justify-center rounded-md border border-border bg-secondary text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
          >
            <Search className="size-5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-11 items-center justify-center rounded-md border border-border bg-secondary text-foreground transition-colors hover:border-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <button
          type="button"
          aria-label="Close menu"
          tabIndex={-1}
          onClick={() => setOpen(false)}
          className="fixed inset-x-0 top-16 bottom-0 -z-10 bg-background/70 backdrop-blur-sm lg:hidden"
        />
      ) : null}

      {open ? (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="nexus-rise max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background px-4 pt-3 pb-5 lg:hidden"
        >
          <ul className="grid grid-cols-2 gap-2">
            {navItems.map((item, i) => (
              <li key={item.label}>
                <NavItemLink
                  item={item}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-lg border border-border bg-card px-3 py-3.5 text-sm font-semibold tracking-wide uppercase transition-colors hover:border-accent active:bg-secondary aria-[current=page]:border-accent aria-[current=page]:text-accent"
                >
                  <span className="font-display text-xs text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {item.label}
                </NavItemLink>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

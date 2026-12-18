import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { navItems } from "@/lib/nexus-data";

import { NavItemLink } from "./nav-link";
import { Wordmark } from "./site-header";

const infoPages = [
  {
    label: "About",
    body: [
      "Blue Lock Nexus is a fan-made encyclopedia for readers and viewers of Blue Lock: characters, teams, rankings, flashcards, story guides and more.",
      "The homepage and the character database are open. The other sections are being built in phases.",
    ],
  },
  {
    label: "Contact",
    body: [
      "A contact form will be added in a later phase so you can send corrections and suggestions.",
    ],
  },
  {
    label: "Privacy Policy",
    body: [
      "This site currently has no accounts and no forms, and it does not ask you for any personal information.",
      "This policy will be updated before any feature that stores your data is added.",
    ],
  },
  {
    label: "Disclaimer",
    body: [
      "Blue Lock Nexus is an unofficial fan project. It is not affiliated with, endorsed by or sponsored by the creators, publishers or licensors of Blue Lock or of Blue Lock: Project World Champion.",
      "All artwork on this site is original or placeholder artwork. Ratings and statistics marked as demo data are fan-made samples, not official information.",
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface-deep px-4 pt-14 pb-8 sm:px-6">
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <Wordmark />
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Unlock your ego. Discover every striker. A fan-made encyclopedia, built by fans for
              fans.
            </p>
          </div>

          <nav aria-label="Footer sections">
            <p className="font-display text-xs font-semibold tracking-[0.2em] text-accent uppercase">
              Explore
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {navItems.map((item) => (
                <li key={item.label}>
                  <NavItemLink
                    item={item}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  />
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-display text-xs font-semibold tracking-[0.2em] text-accent uppercase">
              Information
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {infoPages.map((page) => (
                <li key={page.label}>
                  <Dialog>
                    <DialogTrigger className="text-muted-foreground transition-colors hover:text-foreground">
                      {page.label}
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle className="font-display tracking-wide uppercase">
                          {page.label}
                        </DialogTitle>
                        <DialogDescription className="sr-only">
                          {page.label} for Blue Lock Nexus
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-3 text-sm text-muted-foreground">
                        {page.body.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                    </DialogContent>
                  </Dialog>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-12 border-t border-border pt-6 text-xs text-muted-foreground">
          Blue Lock Nexus is an unofficial fan project and is not affiliated with the creators or
          publishers of Blue Lock. All names belong to their respective owners. Statistics marked
          as demo data are not official.
        </p>
      </div>
    </footer>
  );
}

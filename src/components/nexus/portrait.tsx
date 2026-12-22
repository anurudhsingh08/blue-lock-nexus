import { initials, type NexusCharacter } from "@/lib/nexus-data";
import { cn } from "@/lib/utils";

import { Crest } from "./crest";

/** Character picture when one has been supplied, otherwise an original emblem in the same square frame. */
export function Portrait({
  character,
  className,
  slotLabel = false,
  priority = false,
}: {
  character: NexusCharacter;
  className?: string;
  /** Show the team name under the emblem (large slots only). */
  slotLabel?: boolean;
  /** The first picture a visitor sees on the page: load it straight away. */
  priority?: boolean;
}) {
  return (
    <div className={cn("relative shrink-0 overflow-hidden", className)}>
      {character.image ? (
        <img
          src={character.image}
          alt={character.name}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          width={736}
          height={736}
          className="absolute inset-0 size-full object-cover object-top"
        />
      ) : (
        <>
          <Crest
            label={initials(character.name)}
            hue={character.hue}
            className="absolute inset-0 size-full"
          />
          {slotLabel ? (
            <span className="absolute inset-x-2 bottom-3 truncate text-center font-display text-[10px] font-semibold tracking-[0.2em] text-foreground/75 uppercase sm:text-xs">
              {character.team}
            </span>
          ) : null}
        </>
      )}
    </div>
  );
}

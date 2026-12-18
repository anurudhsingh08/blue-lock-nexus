import { initials, type NexusCharacter } from "@/lib/nexus-data";
import { cn } from "@/lib/utils";

import { Crest } from "./crest";

/** Character picture when one has been supplied, otherwise an emblem holding its place. */
export function Portrait({
  character,
  className,
  slotLabel = false,
  priority = false,
}: {
  character: NexusCharacter;
  className?: string;
  /** Show a "Picture coming soon" note on the empty slot (large slots only). */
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
            <span className="absolute inset-x-0 bottom-3 hidden text-center sm:block text-[10px] font-semibold tracking-[0.18em] text-foreground/60 uppercase sm:text-[11px]">
              Picture coming soon
            </span>
          ) : null}
        </>
      )}
    </div>
  );
}

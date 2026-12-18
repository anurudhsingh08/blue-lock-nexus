import { Heart } from "lucide-react";

import { useFavorites } from "@/hooks/use-favorites";
import { cn } from "@/lib/utils";

export function FavoriteButton({
  characterId,
  characterName,
  withLabel = false,
  className,
}: {
  characterId: string;
  characterName: string;
  withLabel?: boolean;
  className?: string;
}) {
  const { isFavorite, toggle } = useFavorites();
  const active = isFavorite(characterId);

  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={
        active ? `Remove ${characterName} from favourites` : `Add ${characterName} to favourites`
      }
      onClick={() => toggle(characterId)}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full border bg-background/80 text-sm font-semibold backdrop-blur-sm transition-all duration-200 hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden active:scale-95",
        withLabel ? "h-11 px-5" : "size-10",
        active
          ? "border-accent text-accent shadow-glow"
          : "border-border text-foreground/80 hover:border-accent hover:text-accent",
        className,
      )}
    >
      <Heart className={cn("size-4.5", active && "fill-current")} aria-hidden="true" />
      {withLabel ? <span>{active ? "In your favourites" : "Add to favourites"}</span> : null}
    </button>
  );
}

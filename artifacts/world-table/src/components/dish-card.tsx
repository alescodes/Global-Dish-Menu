import { Clock, Heart } from "lucide-react";
import type { Dish } from "@/data/dishes";
import { formatTime } from "@/data/dishes";

interface Props {
  dish: Dish;
  index: number;
  favorite: boolean;
  onOpen: () => void;
  onFavorite: () => void;
}

export function DishCard({ dish, index, favorite, onOpen, onFavorite }: Props) {
  return (
    <article
      className="dish-card group relative rise"
      style={{ animationDelay: `${(index % 12) * 45}ms` }}
      data-testid={`card-dish-${dish.id}`}
    >
      <button
        type="button"
        onClick={onOpen}
        className="block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 rounded-[1.4rem]"
        data-testid={`button-open-${dish.id}`}
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.4rem] bg-muted">
          <img src={`${import.meta.env.BASE_URL}images/${dish.image}.jpg`} alt={`Illustrative photo for ${dish.name}`} loading="lazy" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[hsl(150_30%_8%/0.55)] via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <span className="absolute left-3 top-3 rounded-full bg-background/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-foreground">
            {dish.country}
          </span>
          <span className="absolute bottom-3 left-3 translate-y-2 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            View recipe
          </span>
        </div>
        <div className="flex items-baseline justify-between gap-3 px-1 pt-3">
          <h3 className="font-display text-xl font-bold leading-tight text-primary">
            <span className="underline-orange">{dish.name}</span>
          </h3>
          <span className="flex shrink-0 items-center gap-1 font-mono text-xs text-muted-foreground">
            <Clock className="h-3 w-3" aria-hidden /> {formatTime(dish.minutes)}
          </span>
        </div>
      </button>
      <button
        type="button"
        onClick={onFavorite}
        aria-pressed={favorite}
        aria-label={favorite ? `Remove ${dish.name} from saved` : `Save ${dish.name}`}
        className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-background/90 transition-transform hover:scale-110 active:scale-95"
        data-testid={`button-favorite-${dish.id}`}
      >
        <Heart className={`h-4 w-4 transition-colors ${favorite ? "fill-accent text-accent" : "text-foreground"}`} />
      </button>
    </article>
  );
}

import { ChefHat, Clock, Heart, CookingPot } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { Dish } from "@/data/dishes";
import { formatTime, IMAGE_LABEL } from "@/data/dishes";
import { useState } from "react";

interface Props {
  dish: Dish | null;
  favorite: boolean;
  onClose: () => void;
  onFavorite: () => void;
  onHireChef: () => void;
}

export function DishDialog({ dish, favorite, onClose, onFavorite, onHireChef }: Props) {
  const [done, setDone] = useState<Record<string, boolean>>({});
  return (
    <Dialog open={!!dish} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-4xl overflow-y-auto rounded-[1.6rem] border-0 p-0 sm:rounded-[1.6rem]">
        {dish && (
          <div className="grid md:grid-cols-[1.05fr_1fr]">
            <figure className="relative md:sticky md:top-0 md:h-[92dvh] max-h-[92dvh]">
              <img src={`${import.meta.env.BASE_URL}images/${dish.image}.jpg`} alt={`Illustrative ${IMAGE_LABEL[dish.image].toLowerCase()} photo for ${dish.name}`} className="h-64 w-full object-cover md:h-full" data-testid="img-dish-detail" />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-background/90 px-3 py-1 font-mono text-[10px] uppercase tracking-widest">
                Illustrative image, not the exact dish
              </figcaption>
            </figure>
            <div className="p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{dish.country}</p>
              <DialogTitle className="mt-2 font-display text-4xl font-black leading-none text-primary" data-testid="text-dish-name">{dish.name}</DialogTitle>
              <DialogDescription className="mt-3 flex items-center gap-2 font-mono text-sm text-foreground">
                <Clock className="h-4 w-4 text-accent" aria-hidden />
                <span data-testid="text-dish-time">{formatTime(dish.minutes)}</span>
              </DialogDescription>

              <h3 className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Ingredients</h3>
              <ul className="mt-3 flex flex-wrap gap-2" data-testid="list-ingredients">
                {dish.ingredients.map((i) => (
                  <li key={i} className="rounded-full border px-3 py-1 text-sm">{i}</li>
                ))}
              </ul>

              <h3 className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Method</h3>
              <ol className="mt-3 space-y-2" data-testid="list-steps">
                {dish.steps.map((s, i) => {
                  const key = `${dish.id}-${i}`;
                  return (
                    <li key={key}>
                      <label className="flex cursor-pointer gap-3 rounded-xl p-2 transition-colors hover:bg-secondary">
                        <input type="checkbox" className="sr-only peer" checked={!!done[key]} onChange={() => setDone((d) => ({ ...d, [key]: !d[key] }))} data-testid={`checkbox-step-${i}`} />
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-primary font-mono text-xs text-primary transition-colors peer-checked:border-accent peer-checked:bg-accent peer-checked:text-accent-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring">{i + 1}</span>
                        <span className={`text-[15px] leading-relaxed transition-opacity ${done[key] ? "opacity-40 line-through" : ""}`}>{s}</span>
                      </label>
                    </li>
                  );
                })}
              </ol>

              <div className="mt-8 grid gap-2 sm:grid-cols-2">
                <button type="button" onClick={() => document.querySelector<HTMLElement>("[data-testid='list-steps'] input")?.focus()} className="flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5" data-testid="button-cook-yourself">
                  <CookingPot className="h-4 w-4" /> Cook it yourself
                </button>
                <button type="button" onClick={onHireChef} className="flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5" data-testid="button-hire-chef">
                  <ChefHat className="h-4 w-4" /> Hire a chef
                </button>
                <button type="button" onClick={onFavorite} aria-pressed={favorite} className="flex items-center justify-center gap-2 rounded-full border-2 border-foreground px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-foreground hover:text-background sm:col-span-2" data-testid="button-favorite-detail">
                  <Heart className={`h-4 w-4 ${favorite ? "fill-accent text-accent" : ""}`} /> {favorite ? "Saved" : "Save dish"}
                </button>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

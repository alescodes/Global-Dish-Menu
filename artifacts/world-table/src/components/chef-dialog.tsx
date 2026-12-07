import { useState, type FormEvent } from "react";
import { Check, Trash2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { Dish } from "@/data/dishes";
import { AREAS } from "@/data/locations";
import { useInquiries } from "@/hooks/use-local";

interface Props {
  dish: Dish | null;
  defaultArea: string;
  onClose: () => void;
}

const field = "mt-1 w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring";

export function ChefDialog({ dish, defaultArea, onClose }: Props) {
  const [inquiries, setInquiries] = useInquiries();
  const [savedId, setSavedId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!dish) return;
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const contact = String(f.get("contact") || "").trim();
    const date = String(f.get("date") || "");
    const guests = Number(f.get("guests") || 0);
    if (!name || !contact || !date || guests < 1) {
      setError("Add your name, a contact, a date and at least 1 guest.");
      return;
    }
    const id = `${Date.now()}`;
    setInquiries((cur) => [
      { id, dishId: dish.id, dishName: dish.name, name, contact, date, guests, area: String(f.get("area")), notes: String(f.get("notes") || ""), savedAt: new Date().toISOString() },
      ...cur,
    ]);
    setError("");
    setSavedId(id);
  };

  const close = () => { setSavedId(null); setError(""); onClose(); };
  const mine = inquiries.filter((i) => dish && i.dishId === dish.id);

  return (
    <Dialog open={!!dish} onOpenChange={(o) => !o && close()}>
      <DialogContent className="max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-lg overflow-y-auto rounded-[1.6rem] p-6 sm:p-8">
        <DialogTitle className="font-display text-3xl font-black text-primary">Chef inquiry</DialogTitle>
        <DialogDescription className="text-sm text-foreground">
          {dish?.name}. Saved on this device only. Not submitted, not booked, no chef is contacted.
        </DialogDescription>

        {savedId ? (
          <div className="mt-4 rounded-2xl bg-secondary p-5" role="status" data-testid="status-inquiry-saved">
            <p className="flex items-center gap-2 font-semibold text-primary"><Check className="h-5 w-5 text-accent" /> Saved on this device</p>
            <p className="mt-1 text-sm text-muted-foreground">Nothing was sent. Use it as your note when contacting a chef.</p>
            <button type="button" onClick={close} className="mt-4 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground" data-testid="button-inquiry-done">Done</button>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-2 grid gap-3 sm:grid-cols-2" noValidate>
            <label className="text-sm font-medium sm:col-span-2">Name<input name="name" className={field} autoComplete="name" data-testid="input-chef-name" /></label>
            <label className="text-sm font-medium sm:col-span-2">Phone or email<input name="contact" className={field} data-testid="input-chef-contact" /></label>
            <label className="text-sm font-medium">Date<input type="date" name="date" className={field} data-testid="input-chef-date" /></label>
            <label className="text-sm font-medium">Guests<input type="number" name="guests" min={1} defaultValue={4} className={field} data-testid="input-chef-guests" /></label>
            <label className="text-sm font-medium sm:col-span-2">Area
              <select name="area" defaultValue={defaultArea} className={field} data-testid="select-chef-area">
                {AREAS.map((a) => <option key={a.id} value={a.name}>{a.name}, {a.region}</option>)}
              </select>
            </label>
            <label className="text-sm font-medium sm:col-span-2">Notes<textarea name="notes" rows={3} placeholder="Allergies, spice level, kitchen setup" className={field} data-testid="input-chef-notes" /></label>
            {error && <p className="text-sm text-destructive sm:col-span-2" role="alert">{error}</p>}
            <button type="submit" className="rounded-full bg-accent px-5 py-3 font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5 sm:col-span-2" data-testid="button-save-inquiry">Save on this device</button>
          </form>
        )}

        {mine.length > 0 && (
          <div className="mt-4 border-t pt-4">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Saved here for this dish</p>
            <ul className="mt-2 space-y-2">
              {mine.map((i) => (
                <li key={i.id} className="flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-sm" data-testid={`row-inquiry-${i.id}`}>
                  <span>{i.date} · {i.guests} guests · {i.area}</span>
                  <button type="button" aria-label="Delete saved inquiry" onClick={() => setInquiries((c) => c.filter((x) => x.id !== i.id))} className="rounded-full p-1.5 hover:bg-secondary" data-testid={`button-delete-inquiry-${i.id}`}>
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

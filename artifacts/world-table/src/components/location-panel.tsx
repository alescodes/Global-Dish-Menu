import { MapPin } from "lucide-react";
import { AREAS, type Mode } from "@/data/locations";

interface Props {
  areaId: string;
  mode: Mode;
  onArea: (id: string) => void;
  onMode: (m: Mode) => void;
}

export function LocationPanel({ areaId, mode, onArea, onMode }: Props) {
  const area = AREAS.find((a) => a.id === areaId);
  const regions = Array.from(new Set(AREAS.map((a) => a.region)));
  return (
    <section id="where" aria-labelledby="where-title" className="rounded-[1.6rem] border-2 border-foreground p-5 sm:p-7">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 id="where-title" className="font-display text-3xl font-black text-primary">Where</h2>
        <p className="rounded-full bg-accent/10 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-accent" data-testid="text-sample-label">
          Sample coverage, not real providers
        </p>
      </div>
      <div className="mt-5 space-y-4">
        {regions.map((r) => (
          <div key={r}>
            <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">{r}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {AREAS.filter((a) => a.region === r).map((a) => {
                const on = a.id === areaId;
                return (
                  <button key={a.id} type="button" aria-pressed={on} onClick={() => onArea(on ? "" : a.id)}
                    className={`flex items-center gap-1.5 rounded-full border-2 px-3.5 py-1.5 text-sm font-semibold transition-all hover:-translate-y-0.5 ${on ? "border-accent bg-accent text-accent-foreground" : "border-border hover:border-primary text-primary"}`}
                    data-testid={`button-area-${a.id}`}>
                    <MapPin className="h-3.5 w-3.5" aria-hidden /> {a.name}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <div role="radiogroup" aria-label="Delivery or pickup" className="mt-6 inline-flex rounded-full bg-secondary p-1">
        {(["delivery", "pickup"] as Mode[]).map((m) => (
          <button key={m} type="button" role="radio" aria-checked={mode === m} onClick={() => onMode(m)}
            className={`rounded-full px-5 py-2 text-sm font-semibold capitalize transition-colors ${mode === m ? "bg-foreground text-background" : "text-foreground hover:text-accent"}`}
            data-testid={`button-mode-${m}`}>
            {m}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-muted-foreground" aria-live="polite" data-testid="text-coverage">
        {area
          ? `Sample ${mode} in ${area.name}: ${area[mode].join(", ")}. Menu filtered to match.`
          : "Pick an area to filter the menu by sample coverage."}
      </p>
    </section>
  );
}

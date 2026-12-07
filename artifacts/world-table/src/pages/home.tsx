import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Heart, Search, X } from "lucide-react";
import { COUNTRIES, DISHES, type Dish } from "@/data/dishes";
import { AREAS, type Mode } from "@/data/locations";
import { useFavorites, useLocalState } from "@/hooks/use-local";
import { DishCard } from "@/components/dish-card";
import { DishDialog } from "@/components/dish-dialog";
import { ChefDialog } from "@/components/chef-dialog";
import { LocationPanel } from "@/components/location-panel";

const PAGE = 12;
const img = (k: string) => `${import.meta.env.BASE_URL}images/${k}.jpg`;

export default function Home() {
  const reduce = useReducedMotion();
  const fav = useFavorites();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("");
  const [onlySaved, setOnlySaved] = useState(false);
  const [areaId, setAreaId] = useLocalState("world-table:area", "");
  const [mode, setMode] = useLocalState<Mode>("world-table:mode", "delivery");
  const [shown, setShown] = useState(PAGE);
  const [active, setActive] = useState<Dish | null>(null);
  const [chefFor, setChefFor] = useState<Dish | null>(null);

  const area = AREAS.find((a) => a.id === areaId);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DISHES.filter((d) =>
      (!country || d.country === country) &&
      (!onlySaved || fav.ids.includes(d.id)) &&
      (!area || area[mode].includes(d.country)) &&
      (!q || d.name.toLowerCase().includes(q) || d.country.toLowerCase().includes(q) || d.ingredients.some((i) => i.toLowerCase().includes(q))),
    );
  }, [query, country, onlySaved, fav.ids, area, mode]);

  const reset = (fn: () => void) => { fn(); setShown(PAGE); setOpen(true); };
  const clearAll = () => reset(() => { setQuery(""); setCountry(""); setOnlySaved(false); setAreaId(""); });
  const visible = filtered.slice(0, shown);

  return (
    <div className="grain min-h-[100dvh] bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
          <a href="#top" className="font-display text-2xl font-black text-primary" data-testid="link-home">World<span className="text-accent">.</span>Table</a>
          <nav className="flex items-center gap-1 text-sm font-semibold">
            <a href="#menu" className="rounded-full px-3 py-1.5 hover:text-accent" data-testid="link-menu">Menu</a>
            <a href="#where" className="rounded-full px-3 py-1.5 hover:text-accent" data-testid="link-where">Where</a>
            <button type="button" onClick={() => reset(() => setOnlySaved(true))} className="flex items-center gap-1.5 rounded-full px-3 py-1.5 hover:text-accent" data-testid="button-header-saved">
              <Heart className="h-4 w-4" /> <span className="font-mono">{fav.ids.length}</span>
            </button>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="mx-auto grid max-w-7xl gap-8 px-5 pb-10 pt-10 md:grid-cols-[1.1fr_1fr] md:items-center md:pt-16">
          <div>
            <p className="rise font-mono text-xs uppercase tracking-[0.3em] text-accent">Lagos · Madrid · Tokyo · and on</p>
            <h1 className="rise mt-4 font-display text-[clamp(3.2rem,10vw,7.5rem)] font-black leading-[0.88] tracking-tight text-primary" style={{ animationDelay: "80ms" }}>
              100 plates.<br /><span className="text-foreground">Pick one.</span>
            </h1>
            <button type="button" onClick={() => { setOpen(true); document.getElementById("menu")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); }}
              className="rise group mt-8 inline-flex items-center gap-3 rounded-full bg-foreground py-2 pl-6 pr-2 text-lg font-semibold text-background transition-transform hover:-translate-y-1"
              style={{ animationDelay: "160ms" }} data-testid="button-hero-menu">
              Open the menu
              <span className="grid h-10 w-10 place-items-center rounded-full bg-accent transition-transform duration-500 group-hover:rotate-180"><ChevronDown className="h-5 w-5" /></span>
            </button>
          </div>
          <div className="relative grid grid-cols-6 grid-rows-6 gap-3 h-[340px] sm:h-[460px]">
            {[["rice", "col-span-4 row-span-4"], ["grill", "col-span-2 row-span-3"], ["noodles", "col-span-2 row-span-3"], ["stew", "col-span-3 row-span-2"], ["sweet", "col-span-3 row-span-2"]].map(([k, cls], i) => (
              <div key={k} className={`rise overflow-hidden rounded-[1.4rem] ${cls}`} style={{ animationDelay: `${200 + i * 90}ms` }}>
                <img src={img(k)} alt="" className="h-full w-full object-cover transition-transform duration-700 hover:scale-110" />
              </div>
            ))}
            <span className="absolute -bottom-6 right-0 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Illustrative images</span>
          </div>
        </section>

        {/* Country marquee */}
        <div className="overflow-hidden border-y-2 border-foreground bg-primary py-3 text-primary-foreground" aria-hidden>
          <div className="marquee flex w-max gap-8 whitespace-nowrap font-display text-2xl font-bold">
            {[...COUNTRIES, ...COUNTRIES].map((c, i) => <span key={i} className="flex items-center gap-8">{c}<span className="h-2 w-2 rounded-full bg-accent" /></span>)}
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-5 py-12">
          <LocationPanel areaId={areaId} mode={mode} onArea={(id) => reset(() => setAreaId(id))} onMode={(m) => reset(() => setMode(m))} />
        </div>

        {/* Menu */}
        <section id="menu" aria-labelledby="menu-title" className="mx-auto max-w-7xl scroll-mt-20 px-5 pb-24">
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="menu-panel"
            className="group flex w-full items-center justify-between border-b-4 border-foreground pb-4 text-left" data-testid="button-toggle-menu">
            <h2 id="menu-title" className="font-display text-[clamp(2.6rem,7vw,5rem)] font-black leading-none text-primary">
              The Menu <span className="font-mono text-base align-top text-accent" data-testid="text-result-count">{filtered.length}</span>
            </h2>
            <span className={`grid h-14 w-14 place-items-center rounded-full border-2 border-foreground transition-all duration-500 group-hover:bg-accent group-hover:border-accent group-hover:text-accent-foreground ${open ? "rotate-180" : ""}`}>
              <ChevronDown className="h-6 w-6" />
            </span>
          </button>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div id="menu-panel" key="panel"
                initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                transition={{ duration: reduce ? 0 : 0.6, ease: [0.2, 0.7, 0.2, 1] }}
                className="overflow-hidden">
                <div className="flex flex-col gap-4 pt-6 lg:flex-row lg:items-center">
                  <label className="relative flex-1">
                    <span className="sr-only">Search dishes, countries or ingredients</span>
                    <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input type="search" value={query} onChange={(e) => { setQuery(e.target.value); setShown(PAGE); }} placeholder="Dish, country or ingredient"
                      className="w-full rounded-full border-2 border-border bg-background py-3 pl-11 pr-4 transition-colors focus:border-accent focus:outline-none" data-testid="input-search" />
                  </label>
                  <select value={country} onChange={(e) => { setCountry(e.target.value); setShown(PAGE); }} aria-label="Filter by cuisine"
                    className="rounded-full border-2 border-border bg-background px-4 py-3 font-semibold text-primary focus:border-accent focus:outline-none" data-testid="select-country">
                    <option value="">All cuisines</option>
                    {COUNTRIES.map((c) => <option key={c} value={c}>{c} ({DISHES.filter((d) => d.country === c).length})</option>)}
                  </select>
                  <button type="button" aria-pressed={onlySaved} onClick={() => { setOnlySaved((s) => !s); setShown(PAGE); }}
                    className={`flex items-center justify-center gap-2 rounded-full border-2 px-5 py-3 font-semibold transition-colors ${onlySaved ? "border-accent bg-accent text-accent-foreground" : "border-border hover:border-accent"}`} data-testid="button-saved-filter">
                    <Heart className="h-4 w-4" /> Saved
                  </button>
                </div>

                <div className="mt-4 flex flex-wrap gap-2" aria-label="Quick cuisines">
                  {["Nigeria", "Spain", "Japan", "Ghana", "Mexico", "India", "Thailand", "Korea"].map((c) => (
                    <button key={c} type="button" aria-pressed={country === c} onClick={() => { setCountry(country === c ? "" : c); setShown(PAGE); }}
                      className={`rounded-full px-3.5 py-1 text-sm font-semibold transition-all hover:-translate-y-0.5 ${country === c ? "bg-primary text-primary-foreground" : "bg-secondary text-primary hover:bg-accent hover:text-accent-foreground"}`}
                      data-testid={`chip-country-${c.toLowerCase()}`}>{c}</button>
                  ))}
                  {(query || country || onlySaved || areaId) && (
                    <button type="button" onClick={clearAll} className="flex items-center gap-1 rounded-full px-3 py-1 text-sm font-semibold text-accent hover:underline" data-testid="button-clear-filters">
                      <X className="h-3.5 w-3.5" /> Clear
                    </button>
                  )}
                </div>
                {area && <p className="mt-3 font-mono text-xs text-muted-foreground">Sample {mode} coverage · {area.name}</p>}

                {visible.length === 0 ? (
                  <div className="my-16 flex flex-col items-center text-center" data-testid="status-empty">
                    <img src={img("greens")} alt="" className="h-28 w-28 rounded-full object-cover opacity-80" />
                    <p className="mt-5 font-display text-3xl font-black text-primary">{onlySaved && !fav.ids.length ? "Nothing saved yet." : "No plates match."}</p>
                    <button type="button" onClick={clearAll} className="mt-4 rounded-full bg-accent px-5 py-2 font-semibold text-accent-foreground" data-testid="button-empty-reset">Show everything</button>
                  </div>
                ) : (
                  <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {visible.map((d, i) => (
                      <DishCard key={d.id} dish={d} index={i} favorite={fav.has(d.id)} onOpen={() => setActive(d)} onFavorite={() => fav.toggle(d.id)} />
                    ))}
                  </div>
                )}

                <div className="mt-12 flex flex-col items-center gap-3 pb-2">
                  <p className="font-mono text-xs text-muted-foreground" data-testid="text-showing">{Math.min(shown, filtered.length)} of {filtered.length}</p>
                  {shown < filtered.length && (
                    <button type="button" onClick={() => setShown((s) => s + PAGE)}
                      className="rounded-full border-2 border-foreground px-7 py-3 font-semibold transition-all hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-accent-foreground" data-testid="button-load-more">
                      More plates
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>

      <footer className="border-t-2 border-foreground bg-foreground px-5 py-10 text-background">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 md:flex-row md:items-end">
          <p className="font-display text-4xl font-black">World<span className="text-accent">.</span>Table</p>
          <p className="max-w-md text-sm opacity-70">Images are illustrative. Delivery and pickup areas are sample coverage only. Chef inquiries stay on this device.</p>
        </div>
      </footer>

      <DishDialog dish={active} favorite={!!active && fav.has(active.id)} onClose={() => setActive(null)}
        onFavorite={() => active && fav.toggle(active.id)} onHireChef={() => { setChefFor(active); setActive(null); }} />
      <ChefDialog dish={chefFor} defaultArea={area?.name ?? "Lekki"} onClose={() => setChefFor(null)} />
    </div>
  );
}

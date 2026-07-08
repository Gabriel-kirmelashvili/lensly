import { useMemo, useState } from "react";
import { CREATORS, STYLES, LOCATIONS } from "../data";
import { CreatorCard } from "../components/CreatorCard";
import { SearchIcon, SlidersIcon, StarIcon, VideoIcon, CheckIcon } from "../components/Icons";
import type { Filters, Role } from "../types";

const DEFAULT: Filters = {
  role: "All",
  min4K: false,
  minRating: 0,
  style: "All",
  location: "All",
  maxPrice: 9000,
};

export function Search() {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<Filters>(DEFAULT);
  const [open, setOpen] = useState(false);

  const results = useMemo(() => {
    return CREATORS.filter((c) => {
      if (query && !(`${c.name} ${c.handle} ${c.styles.join(" ")} ${c.location}`.toLowerCase().includes(query.toLowerCase())))
        return false;
      if (filters.role !== "All" && c.role !== filters.role) return false;
      if (filters.min4K && !c.supports4K) return false;
      if (c.rating < filters.minRating) return false;
      if (filters.style !== "All" && !c.styles.includes(filters.style)) return false;
      if (filters.location !== "All" && c.location !== filters.location) return false;
      if (c.startingPrice > filters.maxPrice) return false;
      return true;
    });
  }, [query, filters]);

  const activeCount =
    (filters.role !== "All" ? 1 : 0) +
    (filters.min4K ? 1 : 0) +
    (filters.minRating > 0 ? 1 : 0) +
    (filters.style !== "All" ? 1 : 0) +
    (filters.location !== "All" ? 1 : 0) +
    (filters.maxPrice < 9000 ? 1 : 0);

  return (
    <div className="animate-fade-up mx-auto w-full max-w-content space-y-5 px-4 pb-32 pt-4 md:px-8 md:pb-16 md:pt-10">
      <div>
        <p className="hidden text-xs uppercase tracking-widest2 text-white/40 md:block">
          Search
        </p>
        <h1 className="text-2xl font-semibold tracking-tight md:mt-2 md:text-4xl">Discover</h1>
      </div>

      {/* Search bar */}
      <div className="flex items-center gap-2 md:max-w-2xl">
        <div className="flex flex-1 items-center gap-2 rounded-full border border-white/12 px-4 py-3">
          <SearchIcon className="h-5 w-5 text-white/45" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search creators, styles, cities…"
            className="w-full bg-transparent text-sm outline-none placeholder:text-white/35"
          />
        </div>
        <button
          onClick={() => setOpen((o) => !o)}
          className={`active-press relative flex h-12 w-12 items-center justify-center rounded-full transition-colors ${
            open ? "bg-white text-ink" : "border border-white/12"
          }`}
        >
          <SlidersIcon className="h-5 w-5" />
          {activeCount > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-2xs font-bold text-ink">
              {activeCount}
            </span>
          )}
        </button>
      </div>

      {/* Filter panel */}
      {open && (
        <div className="glass-strong animate-fade-up rounded-4xl p-5 md:p-7">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <FilterBlock label="Role">
              <div className="flex gap-2">
                {(["All", "Photographer", "Videographer"] as (Role | "All")[]).map((r) => (
                  <Chip key={r} active={filters.role === r} onClick={() => setFilters((f) => ({ ...f, role: r }))}>
                    {r}
                  </Chip>
                ))}
              </div>
            </FilterBlock>

            <FilterBlock label="Quality">
              <Chip active={filters.min4K} onClick={() => setFilters((f) => ({ ...f, min4K: !f.min4K }))}>
                <VideoIcon className="h-4 w-4" /> 4K capable
              </Chip>
            </FilterBlock>

            <FilterBlock label="Minimum rating">
              <div className="flex gap-2">
                {[0, 4, 4.5, 5].map((r) => (
                  <Chip key={r} active={filters.minRating === r} onClick={() => setFilters((f) => ({ ...f, minRating: r }))}>
                    {r === 0 ? "Any" : (
                      <span className="flex items-center gap-1">
                        <StarIcon className="h-3.5 w-3.5 text-amber-300" /> {r}+
                      </span>
                    )}
                  </Chip>
                ))}
              </div>
            </FilterBlock>

            <FilterBlock label="Style">
              <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 md:flex-wrap">
                {["All", ...STYLES].map((s) => (
                  <Chip key={s} active={filters.style === s} onClick={() => setFilters((f) => ({ ...f, style: s }))}>
                    {s}
                  </Chip>
                ))}
              </div>
            </FilterBlock>

            <FilterBlock label="Location">
              <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 md:flex-wrap">
                {["All", ...LOCATIONS].map((l) => (
                  <Chip key={l} active={filters.location === l} onClick={() => setFilters((f) => ({ ...f, location: l }))}>
                    {l}
                  </Chip>
                ))}
              </div>
            </FilterBlock>

            <FilterBlock label={`Max starting price · $${filters.maxPrice.toLocaleString()}`}>
              <input
                type="range"
                min={500}
                max={9000}
                step={100}
                value={filters.maxPrice}
                onChange={(e) => setFilters((f) => ({ ...f, maxPrice: Number(e.target.value) }))}
                className="w-full accent-white"
              />
            </FilterBlock>
          </div>

          <div className="mt-6 flex gap-2 md:max-w-md">
            <button
              onClick={() => setFilters(DEFAULT)}
              className="active-press flex-1 rounded-full border border-white/15 py-3 text-sm font-medium text-white/80"
            >
              Reset
            </button>
            <button
              onClick={() => setOpen(false)}
              className="active-press flex flex-[2] items-center justify-center gap-1.5 rounded-full bg-white py-3 text-sm font-semibold text-ink"
            >
              <CheckIcon className="h-4 w-4" /> Show {results.length} results
            </button>
          </div>
        </div>
      )}

      <p className="text-sm text-white/45">
        {results.length} {results.length === 1 ? "creator" : "creators"} found
      </p>

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-5 lg:grid-cols-4">
        {results.map((c, i) => (
          <CreatorCard key={c.id} creator={c} index={i} />
        ))}
      </section>
      {results.length === 0 && (
        <p className="py-16 text-center text-sm text-white/50">
          No matches. Try widening your filters.
        </p>
      )}
    </div>
  );
}

function FilterBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-medium uppercase tracking-widest2 text-white/40">{label}</p>
      {children}
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`active-press flex flex-shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm transition-all ${
        active ? "bg-white text-ink" : "border border-white/15 text-white/75 hover:border-white/30"
      }`}
    >
      {children}
    </button>
  );
}

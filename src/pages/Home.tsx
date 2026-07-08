import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CREATORS, STYLES } from "../data";
import { CreatorCard } from "../components/CreatorCard";
import { StarRating } from "../components/StarRating";
import { SearchIcon, VerifiedIcon, PlayIcon } from "../components/Icons";

export function Home() {
  const navigate = useNavigate();
  const [active, setActive] = useState<string>("All");

  const featured = CREATORS[0];
  const list = useMemo(() => {
    const rest = CREATORS.slice(1);
    if (active === "All") return rest;
    return rest.filter((c) => c.styles.includes(active));
  }, [active]);

  return (
    <div className="animate-fade-up space-y-5 px-4 pb-32 pt-3">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-xs text-white/50">Discover talent near you</p>
          <h1 className="text-2xl font-bold tracking-tight">
            Lensly<span className="text-accent">.</span>
          </h1>
        </div>
        <button
          onClick={() => navigate("/search")}
          className="active-press glass flex h-11 w-11 items-center justify-center rounded-full"
        >
          <SearchIcon className="h-5 w-5" />
        </button>
      </header>

      {/* Stories / top creators row */}
      <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4">
        {CREATORS.map((c) => (
          <button
            key={c.id}
            onClick={() => navigate(`/creator/${c.id}`)}
            className="active-press flex w-16 flex-shrink-0 flex-col items-center gap-1"
          >
            <span className="rounded-full bg-gradient-to-tr from-accent to-teal p-[2px]">
              <img
                src={c.avatar}
                alt={c.name}
                className="h-14 w-14 rounded-full border-2 border-ink object-cover"
              />
            </span>
            <span className="w-full truncate text-center text-2xs text-white/70">
              {c.name.split(" ")[0]}
            </span>
          </button>
        ))}
      </div>

      {/* Featured hero */}
      <button
        onClick={() => navigate(`/creator/${featured.id}`)}
        className="active-press animate-fade-up relative block w-full overflow-hidden rounded-4xl text-left"
      >
        <div className="relative aspect-[16/11] w-full overflow-hidden rounded-4xl">
          <img src={featured.cover} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/20" />
          <span className="glass absolute left-4 top-4 rounded-full px-3 py-1 text-2xs font-semibold uppercase tracking-widest text-teal">
            ✦ Featured
          </span>
          <span className="glass absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full">
            <PlayIcon />
          </span>
          <div className="absolute inset-x-0 bottom-0 p-5">
            <h2 className="flex items-center gap-2 text-xl font-bold">
              {featured.name}
              {featured.verified && <VerifiedIcon className="h-5 w-5 text-teal" />}
            </h2>
            <p className="mb-2 max-w-xs text-sm text-white/75">{featured.bio}</p>
            <div className="flex items-center gap-3 text-sm">
              <span className="flex items-center gap-1">
                <StarRating value={featured.rating} />
                <span className="font-semibold">{featured.rating}</span>
              </span>
              <span className="text-white/50">·</span>
              <span className="text-white/80">
                from ${featured.startingPrice.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </button>

      {/* Style chips */}
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4">
        {["All", ...STYLES].map((s) => (
          <button
            key={s}
            onClick={() => setActive(s)}
            className={`active-press flex-shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all ${
              active === s
                ? "bg-white text-ink"
                : "glass text-white/80"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Feed grid */}
      <section className="grid grid-cols-2 gap-3">
        {list.map((c, i) => (
          <CreatorCard key={c.id} creator={c} index={i} />
        ))}
        {list.length === 0 && (
          <p className="col-span-2 py-10 text-center text-sm text-white/50">
            No creators for “{active}” yet.
          </p>
        )}
      </section>
    </div>
  );
}

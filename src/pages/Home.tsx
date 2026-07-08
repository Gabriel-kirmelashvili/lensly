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
    <div className="animate-fade-up mx-auto w-full max-w-content space-y-8 px-4 pb-32 pt-4 md:px-8 md:pb-16 md:pt-10">
      {/* Mobile header (desktop uses the top nav) */}
      <header className="flex items-center justify-between md:hidden">
        <div>
          <p className="text-xs uppercase tracking-widest2 text-white/40">
            Discover talent
          </p>
          <h1 className="text-2xl font-semibold tracking-tight">
            Lensly<span className="text-white/40">.</span>
          </h1>
        </div>
        <button
          onClick={() => navigate("/search")}
          className="active-press flex h-11 w-11 items-center justify-center rounded-full border border-white/12"
        >
          <SearchIcon className="h-5 w-5" />
        </button>
      </header>

      {/* Editorial title (desktop) */}
      <div className="hidden md:block">
        <p className="text-xs uppercase tracking-widest2 text-white/40">
          Curated creators
        </p>
        <h1 className="mt-2 max-w-2xl text-4xl font-semibold leading-tight tracking-tight">
          Find a photographer or videographer for your next moment.
        </h1>
      </div>

      {/* Stories / top creators row */}
      <div className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 md:mx-0 md:px-0">
        {CREATORS.map((c) => (
          <button
            key={c.id}
            onClick={() => navigate(`/creator/${c.id}`)}
            className="active-press flex w-16 flex-shrink-0 flex-col items-center gap-1.5"
          >
            <img
              src={c.avatar}
              alt={c.name}
              className="h-14 w-14 rounded-full border border-white/15 object-cover"
            />
            <span className="w-full truncate text-center text-2xs text-white/55">
              {c.name.split(" ")[0]}
            </span>
          </button>
        ))}
      </div>

      {/* Featured hero */}
      <button
        onClick={() => navigate(`/creator/${featured.id}`)}
        className="active-press group relative block w-full overflow-hidden rounded-4xl text-left"
      >
        <div className="relative aspect-[16/11] w-full overflow-hidden rounded-4xl md:aspect-[21/8]">
          <img
            src={featured.cover}
            alt=""
            className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
          <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-black/30 px-3 py-1 text-2xs font-medium uppercase tracking-widest2 text-white/90">
            Featured
          </span>
          <span className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/30">
            <PlayIcon />
          </span>
          <div className="absolute inset-x-0 bottom-0 p-5 md:p-8">
            <h2 className="flex items-center gap-2 text-2xl font-semibold tracking-tight md:text-3xl">
              {featured.name}
              {featured.verified && <VerifiedIcon className="h-5 w-5 text-white/70" />}
            </h2>
            <p className="mb-2 max-w-md text-sm text-white/70">{featured.bio}</p>
            <div className="flex items-center gap-3 text-sm">
              <span className="flex items-center gap-1">
                <StarRating value={featured.rating} />
                <span className="font-medium">{featured.rating}</span>
              </span>
              <span className="text-white/40">·</span>
              <span className="text-white/70">
                from ${featured.startingPrice.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </button>

      {/* Style filter row */}
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0">
        {["All", ...STYLES].map((s) => (
          <button
            key={s}
            onClick={() => setActive(s)}
            className={`active-press flex-shrink-0 rounded-full px-4 py-2 text-sm transition-all ${
              active === s
                ? "bg-white text-ink"
                : "border border-white/12 text-white/70 hover:border-white/25"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Feed grid */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-5 lg:grid-cols-4">
        {list.map((c, i) => (
          <CreatorCard key={c.id} creator={c} index={i} />
        ))}
        {list.length === 0 && (
          <p className="col-span-full py-10 text-center text-sm text-white/50">
            No creators for “{active}” yet.
          </p>
        )}
      </section>
    </div>
  );
}

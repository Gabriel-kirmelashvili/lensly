import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getCreator } from "../data";
import { StarRating } from "../components/StarRating";
import {
  ChevronLeft,
  VerifiedIcon,
  PinIcon,
  PlayIcon,
  HeartIcon,
  MessageIcon,
  ShareIcon,
} from "../components/Icons";

type Tab = "work" | "gear" | "reviews";

export function CreatorProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const creator = getCreator(id ?? "");
  const [tab, setTab] = useState<Tab>("work");
  const [saved, setSaved] = useState(false);

  if (!creator) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-3 px-6 text-center">
        <p className="text-white/70">Creator not found.</p>
        <button onClick={() => navigate("/")} className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-ink">
          Back home
        </button>
      </div>
    );
  }

  return (
    <div className="animate-fade-up mx-auto max-w-content pb-36 md:pb-16">
      {/* Cover */}
      <div className="relative h-60 w-full overflow-hidden md:h-80 md:rounded-b-4xl">
        <img src={creator.cover} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-black/20" />
        <button
          onClick={() => navigate(-1)}
          className="active-press absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/35 md:left-6 md:top-6"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="absolute right-4 top-4 flex gap-2 md:right-6 md:top-6">
          <button className="active-press flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/35">
            <ShareIcon />
          </button>
          <button
            onClick={() => setSaved((s) => !s)}
            className={`active-press flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/35 ${saved ? "text-rose-400" : ""}`}
          >
            <HeartIcon filled={saved} className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="px-4 md:px-8">
        <div className="md:flex md:items-start md:gap-10">
          {/* Identity / booking column */}
          <aside className="md:w-[340px] md:flex-shrink-0">
            <div className="-mt-14 flex items-end gap-3">
              <img
                src={creator.avatar}
                alt={creator.name}
                className="h-24 w-24 rounded-3xl border border-white/20 object-cover"
              />
              <div className="pb-1">
                <span className="rounded-full border border-white/15 px-2.5 py-1 text-2xs font-medium">{creator.role}</span>
              </div>
            </div>

            <div className="mt-4">
              <h1 className="flex items-center gap-1.5 text-2xl font-semibold tracking-tight">
                {creator.name}
                {creator.verified && <VerifiedIcon className="h-5 w-5 text-white/70" />}
              </h1>
              <p className="text-sm text-white/45">{creator.handle}</p>
              <p className="mt-1 flex items-center gap-1 text-sm text-white/65">
                <PinIcon className="h-4 w-4" /> {creator.location} · {creator.distanceKm} km away
              </p>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-white/75">{creator.bio}</p>

            <div className="mt-3 flex flex-wrap gap-2">
              {creator.styles.map((s) => (
                <span key={s} className="rounded-full border border-white/12 px-3 py-1 text-2xs text-white/70">
                  {s}
                </span>
              ))}
            </div>

            {/* Stats */}
            <div className="mt-5 grid grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 py-3 text-center">
              <Stat value={`${creator.rating}`} label={`${creator.reviewCount} reviews`} star />
              <Stat value={`${(creator.followers / 1000).toFixed(1)}k`} label="Followers" />
              <Stat value={`$${creator.startingPrice.toLocaleString()}`} label="Starting at" />
            </div>

            <button className="active-press mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-white/15 py-3 text-sm font-medium">
              <MessageIcon /> Message {creator.name.split(" ")[0]}
            </button>

            {/* Desktop booking box */}
            <div className="mt-3 hidden items-center justify-between rounded-2xl border border-white/10 p-4 md:flex">
              <div>
                <p className="text-2xs uppercase tracking-widest2 text-white/40">Starting at</p>
                <p className="text-lg font-semibold">${creator.startingPrice.toLocaleString()}</p>
              </div>
              <button
                onClick={() => navigate(`/book/${creator.id}`)}
                className="active-press rounded-full bg-white px-7 py-3 text-sm font-semibold text-ink"
              >
                Book now
              </button>
            </div>
          </aside>

          {/* Content column */}
          <div className="mt-6 min-w-0 flex-1 md:mt-0">
            {/* Tabs */}
            <div className="flex rounded-full border border-white/10 p-1">
              {([
                ["work", "Portfolio"],
                ["gear", "Equipment"],
                ["reviews", "Reviews"],
              ] as [Tab, string][]).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setTab(key)}
                  className={`active-press flex-1 rounded-full py-2 text-sm font-medium transition-all ${
                    tab === key ? "bg-white text-ink" : "text-white/55 hover:text-white/80"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="mt-5">
              {tab === "work" && (
                <div className="grid grid-cols-3 gap-1.5 md:gap-2 lg:grid-cols-4">
                  {creator.portfolio.map((p) => (
                    <div key={p.id} className="relative aspect-square overflow-hidden rounded-xl">
                      <img src={p.src} alt={p.caption} loading="lazy" className="h-full w-full object-cover" />
                      {p.type === "video" && (
                        <span className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-white/25 bg-black/35">
                          <PlayIcon className="h-3 w-3" />
                        </span>
                      )}
                      <span className="absolute bottom-1.5 left-1.5 flex items-center gap-0.5 text-2xs font-medium text-white/90">
                        <HeartIcon filled className="h-3 w-3 text-rose-400" />
                        {(p.likes / 1000).toFixed(1)}k
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {tab === "gear" && (
                <div className="grid gap-2 md:grid-cols-2">
                  {creator.equipment.map((e) => (
                    <div key={e.name} className="flex items-center justify-between rounded-2xl border border-white/10 px-4 py-3">
                      <div>
                        <p className="text-2xs uppercase tracking-widest2 text-white/40">{e.category}</p>
                        <p className="text-sm font-medium">{e.name}</p>
                      </div>
                      <span className="text-xs text-white/55">{e.spec}</span>
                    </div>
                  ))}
                </div>
              )}

              {tab === "reviews" && (
                <div className="grid gap-3 md:grid-cols-2">
                  {creator.reviews.map((r) => (
                    <div key={r.id} className="rounded-2xl border border-white/10 p-4">
                      <div className="flex items-center gap-2">
                        <img src={r.avatar} alt="" className="h-9 w-9 rounded-full object-cover" />
                        <div className="flex-1">
                          <p className="text-sm font-medium">{r.author}</p>
                          <p className="text-2xs text-white/45">{r.event} · {r.date}</p>
                        </div>
                        <StarRating value={r.rating} />
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-white/75">{r.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Sticky book bar (mobile only) */}
      <div className="fixed bottom-0 left-1/2 z-40 w-full max-w-md -translate-x-1/2 px-4 pb-4 md:hidden">
        <div className="glass-strong flex items-center gap-3 rounded-full p-2 pl-5">
          <div className="flex-1">
            <p className="text-2xs uppercase tracking-widest2 text-white/40">Starting at</p>
            <p className="text-base font-semibold leading-tight">
              ${creator.startingPrice.toLocaleString()}
            </p>
          </div>
          <button
            onClick={() => navigate(`/book/${creator.id}`)}
            className="active-press rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-ink"
          >
            Book now
          </button>
        </div>
      </div>
    </div>
  );
}

function Stat({ value, label, star }: { value: string; label: string; star?: boolean }) {
  return (
    <div className="flex flex-col items-center px-1">
      <span className="flex items-center gap-1 text-lg font-semibold">
        {star && <span className="text-amber-300">★</span>}
        {value}
      </span>
      <span className="text-2xs text-white/45">{label}</span>
    </div>
  );
}

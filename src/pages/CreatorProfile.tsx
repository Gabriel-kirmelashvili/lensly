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
    <div className="animate-fade-up pb-36">
      {/* Cover */}
      <div className="relative h-64 w-full overflow-hidden">
        <img src={creator.cover} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-black/30" />
        <button
          onClick={() => navigate(-1)}
          className="active-press glass absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="absolute right-4 top-4 flex gap-2">
          <button className="active-press glass flex h-10 w-10 items-center justify-center rounded-full">
            <ShareIcon />
          </button>
          <button
            onClick={() => setSaved((s) => !s)}
            className={`active-press glass flex h-10 w-10 items-center justify-center rounded-full ${saved ? "text-rose-400" : ""}`}
          >
            <HeartIcon filled={saved} className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Identity */}
      <div className="-mt-14 px-4">
        <div className="flex items-end gap-3">
          <img
            src={creator.avatar}
            alt={creator.name}
            className="h-24 w-24 rounded-3xl border-2 border-white/30 object-cover shadow-xl"
          />
          <div className="pb-1">
            <span className="glass rounded-full px-2.5 py-1 text-2xs font-semibold">{creator.role}</span>
          </div>
        </div>

        <div className="mt-3 flex items-start justify-between">
          <div>
            <h1 className="flex items-center gap-1.5 text-2xl font-bold">
              {creator.name}
              {creator.verified && <VerifiedIcon className="h-5 w-5 text-teal" />}
            </h1>
            <p className="text-sm text-white/50">{creator.handle}</p>
            <p className="mt-1 flex items-center gap-1 text-sm text-white/70">
              <PinIcon className="h-4 w-4" /> {creator.location} · {creator.distanceKm} km away
            </p>
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-white/80">{creator.bio}</p>

        <div className="mt-2 flex flex-wrap gap-2">
          {creator.styles.map((s) => (
            <span key={s} className="glass rounded-full px-3 py-1 text-2xs font-medium text-white/80">
              {s}
            </span>
          ))}
        </div>

        {/* Stats */}
        <div className="glass mt-4 grid grid-cols-3 divide-x divide-white/10 rounded-3xl py-3 text-center">
          <Stat value={`${creator.rating}`} label={`${creator.reviewCount} reviews`} star />
          <Stat value={`${(creator.followers / 1000).toFixed(1)}k`} label="Followers" />
          <Stat value={`$${creator.startingPrice.toLocaleString()}`} label="Starting at" />
        </div>

        {/* Message CTA */}
        <button className="active-press glass mt-3 flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold">
          <MessageIcon /> Message {creator.name.split(" ")[0]}
        </button>

        {/* Tabs */}
        <div className="glass mt-4 flex rounded-full p-1">
          {([
            ["work", "Portfolio"],
            ["gear", "Equipment"],
            ["reviews", "Reviews"],
          ] as [Tab, string][]).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`active-press flex-1 rounded-full py-2 text-sm font-semibold transition-all ${
                tab === key ? "bg-white text-ink" : "text-white/60"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <div className="mt-4 px-4">
        {tab === "work" && (
          <div className="grid grid-cols-3 gap-1.5">
            {creator.portfolio.map((p) => (
              <div key={p.id} className="relative aspect-square overflow-hidden rounded-xl">
                <img src={p.src} alt={p.caption} loading="lazy" className="h-full w-full object-cover" />
                {p.type === "video" && (
                  <span className="glass absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full">
                    <PlayIcon className="h-3 w-3" />
                  </span>
                )}
                <span className="absolute bottom-1.5 left-1.5 flex items-center gap-0.5 text-2xs font-semibold text-white/90">
                  <HeartIcon filled className="h-3 w-3 text-rose-400" />
                  {(p.likes / 1000).toFixed(1)}k
                </span>
              </div>
            ))}
          </div>
        )}

        {tab === "gear" && (
          <div className="space-y-2">
            {creator.equipment.map((e) => (
              <div key={e.name} className="glass flex items-center justify-between rounded-2xl px-4 py-3">
                <div>
                  <p className="text-2xs uppercase tracking-wider text-white/45">{e.category}</p>
                  <p className="text-sm font-semibold">{e.name}</p>
                </div>
                <span className="text-xs text-white/60">{e.spec}</span>
              </div>
            ))}
          </div>
        )}

        {tab === "reviews" && (
          <div className="space-y-3">
            {creator.reviews.map((r) => (
              <div key={r.id} className="glass rounded-2xl p-4">
                <div className="flex items-center gap-2">
                  <img src={r.avatar} alt="" className="h-9 w-9 rounded-full object-cover" />
                  <div className="flex-1">
                    <p className="text-sm font-semibold">{r.author}</p>
                    <p className="text-2xs text-white/50">{r.event} · {r.date}</p>
                  </div>
                  <StarRating value={r.rating} />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-white/80">{r.text}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Sticky book bar */}
      <div className="fixed bottom-0 left-1/2 z-40 w-full max-w-md -translate-x-1/2 px-4 pb-4">
        <div className="glass-strong flex items-center gap-3 rounded-full p-2 pl-5">
          <div className="flex-1">
            <p className="text-2xs text-white/50">Starting at</p>
            <p className="text-base font-bold leading-tight">
              ${creator.startingPrice.toLocaleString()}
            </p>
          </div>
          <button
            onClick={() => navigate(`/book/${creator.id}`)}
            className="active-press rounded-full bg-gradient-to-r from-accent to-teal px-8 py-3.5 text-sm font-bold text-white shadow-lg"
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
      <span className="flex items-center gap-1 text-lg font-bold">
        {star && <span className="text-amber-300">★</span>}
        {value}
      </span>
      <span className="text-2xs text-white/50">{label}</span>
    </div>
  );
}

import { useNavigate } from "react-router-dom";
import type { Creator } from "../types";
import { StarRating } from "./StarRating";
import { PinIcon, VerifiedIcon, PlayIcon, VideoIcon } from "./Icons";

export function CreatorCard({ creator, index = 0 }: { creator: Creator; index?: number }) {
  const navigate = useNavigate();
  const hero = creator.portfolio[0];

  return (
    <button
      onClick={() => navigate(`/creator/${creator.id}`)}
      style={{ animationDelay: `${index * 60}ms` }}
      className="active-press animate-fade-up group relative block w-full overflow-hidden rounded-4xl text-left"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-4xl">
        <img
          src={hero.src}
          alt={creator.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/30" />

        <div className="absolute left-3 top-3 flex gap-2">
          <span className="glass rounded-full px-2.5 py-1 text-2xs font-semibold tracking-wide">
            {creator.role}
          </span>
          {creator.supports4K && (
            <span className="glass flex items-center gap-1 rounded-full px-2.5 py-1 text-2xs font-semibold text-teal">
              <VideoIcon className="h-3 w-3" /> 4K
            </span>
          )}
        </div>

        {hero.type === "video" && (
          <span className="glass absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full">
            <PlayIcon className="h-4 w-4" />
          </span>
        )}

        <div className="absolute inset-x-0 bottom-0 p-4">
          <div className="mb-1 flex items-center gap-1.5">
            <img src={creator.avatar} alt="" className="h-8 w-8 rounded-full border border-white/40 object-cover" />
            <div className="min-w-0">
              <p className="flex items-center gap-1 truncate text-sm font-semibold leading-tight">
                {creator.name}
                {creator.verified && <VerifiedIcon className="h-3.5 w-3.5 text-teal" />}
              </p>
              <p className="flex items-center gap-1 text-2xs text-white/70">
                <PinIcon className="h-3 w-3" /> {creator.location}
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1 text-xs">
              <StarRating value={creator.rating} />
              <span className="font-semibold">{creator.rating}</span>
              <span className="text-white/50">({creator.reviewCount})</span>
            </span>
            <span className="text-xs font-semibold text-white/90">
              from ${creator.startingPrice.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}

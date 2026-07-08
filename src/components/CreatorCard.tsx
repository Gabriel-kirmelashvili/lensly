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
      style={{ animationDelay: `${index * 50}ms` }}
      className="active-press animate-fade-up group block w-full text-left"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl">
        <img
          src={hero.src}
          alt={creator.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

        <div className="absolute left-3 top-3 flex gap-2">
          <span className="rounded-full border border-white/25 bg-black/35 px-2.5 py-1 text-2xs font-medium tracking-wide">
            {creator.role}
          </span>
          {creator.supports4K && (
            <span className="flex items-center gap-1 rounded-full border border-white/25 bg-black/35 px-2.5 py-1 text-2xs font-medium">
              <VideoIcon className="h-3 w-3" /> 4K
            </span>
          )}
        </div>

        {hero.type === "video" && (
          <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/35">
            <PlayIcon className="h-4 w-4" />
          </span>
        )}

        <div className="absolute inset-x-0 bottom-0 p-3">
          <p className="flex items-center gap-1 truncate text-sm font-medium leading-tight">
            {creator.name}
            {creator.verified && <VerifiedIcon className="h-3.5 w-3.5 text-white/70" />}
          </p>
          <p className="flex items-center gap-1 text-2xs text-white/60">
            <PinIcon className="h-3 w-3" /> {creator.location}
          </p>
        </div>
      </div>

      {/* Meta row below the image — editorial, uncluttered */}
      <div className="mt-2.5 flex items-center justify-between px-0.5">
        <span className="flex items-center gap-1 text-xs text-white/70">
          <StarRating value={creator.rating} />
          <span className="font-medium text-white">{creator.rating}</span>
          <span className="text-white/40">({creator.reviewCount})</span>
        </span>
        <span className="text-xs text-white/70">
          from ${creator.startingPrice.toLocaleString()}
        </span>
      </div>
    </button>
  );
}

import { StarIcon } from "./Icons";

export function StarRating({
  value,
  size = "w-3.5 h-3.5",
}: {
  value: number;
  size?: string;
}) {
  return (
    <span className="inline-flex items-center gap-0.5 text-amber-300">
      {[1, 2, 3, 4, 5].map((i) => (
        <StarIcon key={i} className={size} filled={i <= Math.round(value)} />
      ))}
    </span>
  );
}

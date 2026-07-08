import { CREATORS } from "../data";
import { CreatorCard } from "../components/CreatorCard";
import { HeartIcon } from "../components/Icons";

// Demo: a curated shortlist the client has saved
const SAVED_IDS = ["ava-lin", "elena-frost", "noah-park", "hugo-mensah"];

export function Saved() {
  const saved = CREATORS.filter((c) => SAVED_IDS.includes(c.id));

  return (
    <div className="animate-fade-up space-y-4 px-4 pb-32 pt-5">
      <div className="flex items-center gap-2">
        <HeartIcon filled className="h-6 w-6 text-rose-400" />
        <h1 className="text-2xl font-bold tracking-tight">Saved</h1>
      </div>
      <p className="text-sm text-white/50">Your shortlist of creators to hire.</p>
      <section className="grid grid-cols-2 gap-3">
        {saved.map((c, i) => (
          <CreatorCard key={c.id} creator={c} index={i} />
        ))}
      </section>
    </div>
  );
}

import { CREATORS } from "../data";
import { CreatorCard } from "../components/CreatorCard";
import { HeartIcon } from "../components/Icons";

// Demo: a curated shortlist the client has saved
const SAVED_IDS = ["ava-lin", "elena-frost", "noah-park", "hugo-mensah"];

export function Saved() {
  const saved = CREATORS.filter((c) => SAVED_IDS.includes(c.id));

  return (
    <div className="animate-fade-up mx-auto w-full max-w-content space-y-5 px-4 pb-32 pt-5 md:px-8 md:pb-16 md:pt-10">
      <div>
        <div className="flex items-center gap-2">
          <HeartIcon filled className="h-6 w-6 text-rose-400" />
          <h1 className="text-2xl font-semibold tracking-tight md:text-4xl">Saved</h1>
        </div>
        <p className="mt-1 text-sm text-white/45">Your shortlist of creators to hire.</p>
      </div>
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-5 lg:grid-cols-4">
        {saved.map((c, i) => (
          <CreatorCard key={c.id} creator={c} index={i} />
        ))}
      </section>
    </div>
  );
}

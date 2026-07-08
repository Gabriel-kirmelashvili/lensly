import { useNavigate } from "react-router-dom";
import { CLIENT, getCreator } from "../data";
import { PinIcon, ChevronRight } from "../components/Icons";

export function Profile() {
  const navigate = useNavigate();

  return (
    <div className="animate-fade-up mx-auto w-full max-w-3xl space-y-6 px-4 pb-32 pt-5 md:px-8 md:pb-16 md:pt-10">
      {/* Header card */}
      <div className="flex items-center gap-4 rounded-4xl border border-white/10 p-5 md:p-6">
        <img src={CLIENT.avatar} alt="" className="h-20 w-20 rounded-3xl object-cover" />
        <div className="flex-1">
          <h1 className="text-xl font-semibold tracking-tight">{CLIENT.name}</h1>
          <p className="text-sm text-white/45">{CLIENT.handle}</p>
          <p className="mt-1 flex items-center gap-1 text-xs text-white/55">
            <PinIcon className="h-3.5 w-3.5" /> {CLIENT.location} · Client since {CLIENT.memberSince}
          </p>
        </div>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { v: CLIENT.bookings.length, l: "Bookings" },
          { v: CLIENT.savedCount, l: "Saved" },
          { v: 4, l: "Reviews" },
        ].map((s) => (
          <div key={s.l} className="flex flex-col items-center rounded-3xl border border-white/10 py-4">
            <span className="text-2xl font-semibold">{s.v}</span>
            <span className="text-2xs uppercase tracking-widest2 text-white/40">{s.l}</span>
          </div>
        ))}
      </div>

      {/* Bookings */}
      <section className="space-y-3">
        <h2 className="text-xs font-medium uppercase tracking-widest2 text-white/40">
          Your bookings
        </h2>
        {CLIENT.bookings.map((b) => {
          const c = getCreator(b.creatorId);
          if (!c) return null;
          return (
            <button
              key={b.id}
              onClick={() => navigate(`/creator/${c.id}`)}
              className="active-press flex w-full items-center gap-3 rounded-3xl border border-white/10 p-3 text-left"
            >
              <img src={c.avatar} alt="" className="h-14 w-14 rounded-2xl object-cover" />
              <div className="flex-1">
                <p className="font-medium">{c.name}</p>
                <p className="text-xs text-white/50">{b.event} · {b.date}</p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-2xs font-medium ${
                  b.status === "Confirmed"
                    ? "bg-white/90 text-ink"
                    : "border border-white/20 text-white/70"
                }`}
              >
                {b.status}
              </span>
              <ChevronRight className="h-4 w-4 text-white/35" />
            </button>
          );
        })}
      </section>

      {/* Settings list */}
      <section className="divide-y divide-white/10 overflow-hidden rounded-3xl border border-white/10">
        {["Payment methods", "Notifications", "Become a Creator", "Help & Support"].map((item) => (
          <button
            key={item}
            className="active-press flex w-full items-center justify-between px-5 py-4 text-left text-sm"
          >
            {item}
            <ChevronRight className="h-4 w-4 text-white/35" />
          </button>
        ))}
      </section>

      <p className="pt-2 text-center text-2xs text-white/30">
        Lensly · v1.0 · Made for creators & clients
      </p>
    </div>
  );
}

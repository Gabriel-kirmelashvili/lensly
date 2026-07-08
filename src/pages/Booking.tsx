import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getCreator, EVENT_TYPES } from "../data";
import { ChevronLeft, CheckIcon, StarIcon, PinIcon, VideoIcon } from "../components/Icons";
import type { Package } from "../types";

export function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const creator = getCreator(id ?? "");

  const [step, setStep] = useState(0);
  const [eventType, setEventType] = useState<string>("");
  const [date, setDate] = useState<string>("");
  const [location, setLocation] = useState<string>("");
  const [pkg, setPkg] = useState<Package | null>(null);
  const [done, setDone] = useState(false);

  if (!creator) {
    return (
      <div className="flex h-screen items-center justify-center">
        <button onClick={() => navigate("/")} className="rounded-full bg-white px-5 py-2 font-semibold text-ink">
          Back home
        </button>
      </div>
    );
  }

  const steps = ["Event", "Details", "Package", "Review"];
  const canNext =
    (step === 0 && eventType) ||
    (step === 1 && date && location) ||
    (step === 2 && pkg) ||
    step === 3;

  if (done) {
    return (
      <div className="animate-fade-up flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <div className="animate-pop mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-white/15 text-white">
          <CheckIcon className="h-10 w-10" />
        </div>
        <h1 className="text-2xl font-semibold tracking-tight">Request sent</h1>
        <p className="mt-2 max-w-xs text-sm text-white/65">
          {creator.name} has received your {eventType.toLowerCase()} request for{" "}
          <span className="font-medium text-white">{date}</span>. You'll get a confirmation shortly.
        </p>
        <div className="mt-6 w-full max-w-sm space-y-3 rounded-3xl border border-white/10 p-5 text-left">
          <Row label="Creator" value={creator.name} />
          <Row label="Event" value={eventType} />
          <Row label="Date" value={date} />
          <Row label="Location" value={location} />
          <Row label="Package" value={pkg?.name ?? ""} />
          <div className="my-1 border-t border-white/10" />
          <Row label="Total" value={`$${pkg?.price.toLocaleString()}`} bold />
        </div>
        <button
          onClick={() => navigate("/profile")}
          className="active-press mt-6 w-full max-w-sm rounded-full bg-white py-3.5 text-sm font-semibold text-ink"
        >
          View my bookings
        </button>
        <button onClick={() => navigate("/")} className="mt-3 text-sm text-white/50">
          Back to home
        </button>
      </div>
    );
  }

  const cta = (
    <button
      disabled={!canNext}
      onClick={() => (step === 3 ? setDone(true) : setStep((s) => s + 1))}
      className={`active-press w-full rounded-full py-4 text-sm font-semibold transition-all ${
        canNext ? "bg-white text-ink" : "cursor-not-allowed bg-white/10 text-white/40"
      }`}
    >
      {step === 3 ? "Confirm request" : "Continue"}
    </button>
  );

  return (
    <div className="animate-fade-up mx-auto min-h-screen max-w-2xl px-4 pb-32 pt-4 md:px-8 md:pb-16 md:pt-10">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => (step === 0 ? navigate(-1) : setStep((s) => s - 1))}
          className="active-press flex h-10 w-10 items-center justify-center rounded-full border border-white/12"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div>
          <p className="text-2xs uppercase tracking-widest2 text-white/40">Booking</p>
          <h1 className="text-lg font-semibold leading-tight">{creator.name}</h1>
        </div>
      </div>

      {/* Progress */}
      <div className="mt-5 flex gap-1.5">
        {steps.map((s, i) => (
          <div key={s} className="flex-1">
            <div className={`h-1 rounded-full transition-all ${i <= step ? "bg-white" : "bg-white/12"}`} />
            <p className={`mt-1 text-2xs ${i === step ? "text-white" : "text-white/35"}`}>{s}</p>
          </div>
        ))}
      </div>

      <div className="mt-8">
        {step === 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold tracking-tight">What's the occasion?</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {EVENT_TYPES.map((e) => (
                <button
                  key={e.id}
                  onClick={() => setEventType(e.label)}
                  className={`active-press flex flex-col items-start gap-2 rounded-3xl border p-4 text-left transition-all ${
                    eventType === e.label ? "border-white bg-white text-ink" : "border-white/10 hover:border-white/25"
                  }`}
                >
                  <span className="text-2xl">{e.icon}</span>
                  <span className="text-sm font-medium">{e.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-5">
            <h2 className="text-xl font-semibold tracking-tight">When & where?</h2>
            <div className="space-y-2">
              <label className="text-xs font-medium uppercase tracking-widest2 text-white/40">Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-2xl border border-white/12 bg-transparent px-4 py-3.5 text-sm outline-none [color-scheme:dark]"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium uppercase tracking-widest2 text-white/40">Location</label>
              <div className="flex items-center gap-2 rounded-2xl border border-white/12 px-4 py-3.5">
                <PinIcon className="h-5 w-5 text-white/45" />
                <input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Venue or address"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-white/35"
                />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold tracking-tight">Choose a package</h2>
            <div className="space-y-3">
              {creator.packages.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setPkg(p)}
                  className={`active-press block w-full rounded-3xl border p-4 text-left transition-all ${
                    pkg?.id === p.id ? "border-white bg-white text-ink" : "border-white/10 hover:border-white/25"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-base font-semibold">{p.name}</span>
                    <span className="text-lg font-semibold">${p.price.toLocaleString()}</span>
                  </div>
                  <p className={`text-xs ${pkg?.id === p.id ? "text-ink/60" : "text-white/50"}`}>{p.duration}</p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {p.includes.map((inc) => (
                      <li
                        key={inc}
                        className={`rounded-full px-2.5 py-1 text-2xs ${
                          pkg?.id === p.id ? "bg-ink/10 text-ink/80" : "border border-white/12 text-white/65"
                        }`}
                      >
                        {inc}
                      </li>
                    ))}
                  </ul>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold tracking-tight">Review request</h2>
            <div className="flex items-center gap-3 rounded-3xl border border-white/10 p-4">
              <img src={creator.avatar} alt="" className="h-14 w-14 rounded-2xl object-cover" />
              <div className="flex-1">
                <p className="font-medium">{creator.name}</p>
                <p className="flex items-center gap-1 text-xs text-white/55">
                  <StarIcon className="h-3.5 w-3.5 text-amber-300" /> {creator.rating} · {creator.role}
                </p>
              </div>
              {creator.supports4K && (
                <span className="flex items-center gap-1 rounded-full border border-white/15 px-2.5 py-1 text-2xs">
                  <VideoIcon className="h-3 w-3" /> 4K
                </span>
              )}
            </div>
            <div className="space-y-3 rounded-3xl border border-white/10 p-5">
              <Row label="Event" value={eventType} />
              <Row label="Date" value={date} />
              <Row label="Location" value={location} />
              <Row label="Package" value={pkg?.name ?? ""} />
              <div className="my-1 border-t border-white/10" />
              <Row label="Deposit (20%)" value={`$${Math.round((pkg?.price ?? 0) * 0.2).toLocaleString()}`} />
              <Row label="Total" value={`$${pkg?.price.toLocaleString()}`} bold />
            </div>
            <p className="text-2xs text-white/40">
              You won't be charged until {creator.name.split(" ")[0]} accepts. Free cancellation up to 48h.
            </p>
          </div>
        )}
      </div>

      {/* Inline CTA (desktop) */}
      <div className="mt-8 hidden md:block">{cta}</div>

      {/* Fixed CTA (mobile) */}
      <div className="fixed bottom-0 left-1/2 z-40 w-full max-w-md -translate-x-1/2 px-4 pb-4 md:hidden">
        {cta}
      </div>
    </div>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-white/55">{label}</span>
      <span className={`${bold ? "text-lg font-semibold" : "text-sm font-medium"}`}>{value}</span>
    </div>
  );
}

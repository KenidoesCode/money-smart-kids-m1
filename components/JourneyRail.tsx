"use client";

export default function JourneyRail({ current, count, titles, onJump }: {
  current: number; count: number; titles: Record<number, string>; onJump: (slide: number) => void;
}) {
  return (
    <div className="flex flex-1 items-center gap-1.5 overflow-x-auto px-1">
      {Array.from({ length: count }, (_, k) => k + 1).map((s) => {
        const state = s === current ? "active" : s < current ? "done" : "todo";
        return (
          <button key={s} onClick={() => onJump(s)} title={`Slide ${s}: ${titles[s] ?? ""}`}
            aria-label={`Go to slide ${s}: ${titles[s] ?? ""}`}
            className="group relative h-2.5 flex-1 min-w-[12px] rounded-full transition-all"
            style={{
              background: state === "active" ? "var(--gold)" : state === "done" ? "rgba(245,183,49,.55)" : "rgba(255,255,255,.16)",
              transform: state === "active" ? "scaleY(1.5)" : undefined,
            }}>
            <span className="pointer-events-none absolute left-1/2 top-5 z-30 hidden -translate-x-1/2 whitespace-nowrap rounded-lg bg-black/85 px-2.5 py-1 text-[11px] font-bold text-white group-hover:block">
              Slide {s}: {titles[s] ?? ""}
            </span>
          </button>
        );
      })}
    </div>
  );
}

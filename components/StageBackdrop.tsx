"use client";

/**
 * Persistent, cinematic ambience that lives BEHIND every scene.
 * It never re-mounts on scene change, so it reads as one continuous living stage:
 *  - a slow aurora wash (CSS on .stage-surface)
 *  - drifting, blurred bokeh orbs (parallax depth)
 *  - a twinkling starfield
 *  - two organic "money trees" whose branches draw themselves in and sway,
 *    with leaves that pop and breathe — the signature growth animation.
 * Pure CSS keyframes → GPU-cheap, and fully muted under prefers-reduced-motion.
 */

const BOKEH = [
  { left: "8%",  top: "22%", size: 190, color: "rgba(120,90,230,.30)", bx: "26px",  by: "-70px", dur: 17, delay: 0 },
  { left: "78%", top: "16%", size: 150, color: "rgba(30,143,143,.26)", bx: "-22px", by: "-64px", dur: 21, delay: 2 },
  { left: "60%", top: "62%", size: 220, color: "rgba(199,93,60,.20)",  bx: "18px",  by: "-58px", dur: 24, delay: 1 },
  { left: "20%", top: "70%", size: 160, color: "rgba(141,59,108,.24)", bx: "-16px", by: "-66px", dur: 19, delay: 3 },
  { left: "44%", top: "30%", size: 120, color: "rgba(245,183,49,.16)", bx: "20px",  by: "-72px", dur: 23, delay: 1.5 },
  { left: "88%", top: "55%", size: 140, color: "rgba(111,90,214,.22)", bx: "-24px", by: "-60px", dur: 18, delay: 2.5 },
  { left: "34%", top: "50%", size: 110, color: "rgba(63,157,84,.18)",  bx: "14px",  by: "-68px", dur: 22, delay: 0.8 },
  { left: "70%", top: "82%", size: 130, color: "rgba(30,143,143,.20)", bx: "-18px", by: "-56px", dur: 20, delay: 3.4 },
];

// deterministic pseudo-random star field (no Math.random → no hydration drift)
const STARS = Array.from({ length: 30 }).map((_, i) => ({
  left: `${(i * 37 + 11) % 100}%`,
  top: `${(i * 61 + 7) % 100}%`,
  size: 2 + (i % 3),
  dur: 2.4 + (i % 5) * 0.6,
  delay: (i % 7) * 0.45,
}));

function MoneyTree({ side }: { side: "left" | "right" }) {
  const flip = side === "right" ? -1 : 1;
  // leaf tips: [x, y, emoji, delay]
  const leaves: [number, number, string, number][] = [
    [40, 70, "🍃", 1.0], [96, 48, "🪙", 1.25], [150, 78, "🍃", 1.45],
    [120, 30, "🍃", 1.65], [70, 36, "🪙", 1.85], [176, 120, "🍃", 1.4],
    [24, 120, "🍃", 1.15],
  ];
  return (
    <div
      className="pointer-events-none absolute bottom-0"
      style={{
        [side]: "-10px", width: 240, height: 230,
        transform: `scaleX(${flip})`, transformOrigin: "bottom",
        opacity: 0.5,
      } as React.CSSProperties}
      aria-hidden
    >
      <div className="anim-branchsway absolute inset-0">
        <svg viewBox="0 0 220 230" width="240" height="230" style={{ overflow: "visible" }}>
          <defs>
            <linearGradient id={`bark-${side}`} x1="0" y1="1" x2="0" y2="0">
              <stop offset="0" stopColor="#5a3a2a" />
              <stop offset="1" stopColor="#8a5a3a" />
            </linearGradient>
          </defs>
          {/* trunk + limbs, each draws itself in */}
          <path d="M40 230 C42 180 44 150 60 120" fill="none" stroke={`url(#bark-${side})`} strokeWidth="9" strokeLinecap="round"
            className="grow-stroke" style={{ "--len": 140, animationDelay: "0.2s" } as React.CSSProperties} />
          <path d="M60 120 C70 96 90 78 96 50" fill="none" stroke={`url(#bark-${side})`} strokeWidth="6" strokeLinecap="round"
            className="grow-stroke" style={{ "--len": 120, animationDelay: "0.5s" } as React.CSSProperties} />
          <path d="M60 120 C52 100 38 92 24 80" fill="none" stroke={`url(#bark-${side})`} strokeWidth="5" strokeLinecap="round"
            className="grow-stroke" style={{ "--len": 100, animationDelay: "0.7s" } as React.CSSProperties} />
          <path d="M78 92 C100 84 130 86 150 80" fill="none" stroke={`url(#bark-${side})`} strokeWidth="4.5" strokeLinecap="round"
            className="grow-stroke" style={{ "--len": 110, animationDelay: "0.95s" } as React.CSSProperties} />
          <path d="M88 70 C100 52 112 42 120 28" fill="none" stroke={`url(#bark-${side})`} strokeWidth="4" strokeLinecap="round"
            className="grow-stroke" style={{ "--len": 90, animationDelay: "1.15s" } as React.CSSProperties} />
        </svg>
        {/* leaves / coins that pop at the branch tips */}
        {leaves.map(([x, y, e, d], i) => (
          <span
            key={i}
            style={{
              position: "absolute", left: x, top: y, fontSize: 20,
              animation: `leafPop .6s cubic-bezier(.34,1.56,.64,1) ${d}s both`,
            }}
          >
            <span className="anim-leafbreathe inline-block" style={{ animationDelay: `${i * 0.3}s` }}>{e}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function StageBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* starfield */}
      {STARS.map((s, i) => (
        <span
          key={`st-${i}`}
          style={{
            position: "absolute", left: s.left, top: s.top, width: s.size, height: s.size,
            borderRadius: 999, background: i % 4 === 0 ? "#ffe9a8" : "#cdbcff",
            boxShadow: "0 0 6px rgba(255,255,255,.6)",
            animation: `starTwinkle ${s.dur}s ease-in-out ${s.delay}s infinite`,
          }}
        />
      ))}

      {/* parallax bokeh orbs */}
      {BOKEH.map((b, i) => (
        <span
          key={`bk-${i}`}
          style={{
            position: "absolute", left: b.left, top: b.top,
            width: b.size, height: b.size, borderRadius: 999,
            background: `radial-gradient(circle at 35% 35%, ${b.color}, transparent 70%)`,
            filter: "blur(6px)",
            ["--bx" as string]: b.bx, ["--by" as string]: b.by,
            animation: `bokehDrift ${b.dur}s ease-in-out ${b.delay}s infinite`,
          } as React.CSSProperties}
        />
      ))}

      {/* growing money-trees in both lower corners */}
      <MoneyTree side="left" />
      <MoneyTree side="right" />
    </div>
  );
}

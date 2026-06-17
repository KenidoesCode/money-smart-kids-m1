"use client";

import { m } from "framer-motion";

const COLORS = ["#1e8f8f", "#c75d3c", "#8d3b6c", "#3f9d54", "#d99413", "#5a6fd0", "#b85c8a"];

function Tiny({ i, busy }: { i: number; busy?: boolean }) {
  return (
    <span
      className={busy ? "anim-march" : "anim-float"}
      style={{ display: "inline-block", animationDelay: `${(i % 7) * 0.15}s` }}
    >
      <svg width="16" height="22" viewBox="0 0 16 22">
        <circle cx="8" cy="5" r="4.2" fill="#f2c79b" />
        <rect x="3.5" y="9" width="9" height="10" rx="4" fill={COLORS[i % COLORS.length]} />
      </svg>
    </span>
  );
}

/** Renders `count` little people (capped visually) with a chaos level. */
export function Crowd({ count, max = 60, busy = false }: { count: number; max?: number; busy?: boolean }) {
  const n = Math.min(count, max);
  return (
    <m.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="flex flex-wrap items-end justify-center gap-[3px]"
      style={{ maxWidth: 220 }}
    >
      {Array.from({ length: n }).map((_, i) => (
        <Tiny key={i} i={i} busy={busy} />
      ))}
      {count > max && <span className="ml-1 self-center text-[12px] font-black text-white/80">+more</span>}
    </m.div>
  );
}

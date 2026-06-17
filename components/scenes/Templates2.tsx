"use client";

import { m, useReducedMotion, animate, useMotionValue, useTransform } from "framer-motion";
import { useEffect } from "react";
import type { ReactNode } from "react";

const TONE: Record<string, string> = { gold: "var(--gold)", clay: "var(--clay)", teal: "var(--teal)", berry: "var(--berry)", leaf: "var(--leaf)", indigo: "#4f63c4" };

/* ---- Era card: big emoji, title, year pill, bullet facts ---- */
export function EraCard({ emoji, title, years, points, tone = "gold", delay = 0 }: {
  emoji: string; title: ReactNode; years: ReactNode; points: ReactNode[]; tone?: string; delay?: number;
}) {
  return (
    <m.div
      initial={{ scale: 0.8, y: 16, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 360, damping: 16, delay }}
      whileHover={{ y: -6, rotateX: 5, rotateY: -3, scale: 1.02 }}
      className="sheen w-full max-w-md rounded-3xl bg-white p-4 text-left shadow-pop"
      style={{ borderTop: `7px solid ${TONE[tone] ?? "var(--gold)"}`, transformPerspective: 800 }}
    >
      <div className="flex items-center gap-3">
        <span className="anim-float text-[44px] leading-none drop-shadow-[0_4px_6px_rgba(0,0,0,.18)]">{emoji}</span>
        <div>
          <h3 className="font-display text-[20px] font-extrabold leading-tight text-[#2c1c14]">{title}</h3>
          <span className="anim-blinktag inline-block rounded-full bg-[#fbe7c4] px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wide text-[#8a5a13]">{years}</span>
        </div>
      </div>
      <ul className="mt-2 space-y-1">
        {points.map((p, i) => (
          <m.li key={i} initial={{ x: -14, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: delay + 0.2 + i * 0.12 }}
            className="flex gap-2 text-[13px] font-semibold leading-snug text-[#4d3a30]">
            <span className="text-[var(--clay)]">●</span><span>{p}</span>
          </m.li>
        ))}
      </ul>
    </m.div>
  );
}

/* ---- 8-era timeline strip — a growing vine that sprouts each era node ---- */
export function TimelineStrip({ items, upto }: { items: { e: string; t: ReactNode }[]; upto?: number }) {
  const active = (upto ?? -1) - 1;
  return (
    <div className="flex w-full max-w-4xl items-start justify-center gap-1">
      {items.map((it, i) => {
        const on = upto === undefined || i < upto;
        const isActive = i === active;
        return (
          <div key={i} className="flex items-center">
            <m.div
              initial={{ scale: 0, y: 14 }} animate={{ scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 460, damping: 13, delay: i * 0.12 }}
              className="relative flex w-[78px] flex-col items-center"
            >
              {isActive && (
                <span className="pointer-events-none absolute top-0 h-12 w-12 rounded-2xl" style={{ animation: "ringExpand 1.7s ease-out infinite", border: "2px solid rgba(245,183,49,.7)" }} />
              )}
              <div className={`sheen relative grid h-12 w-12 place-items-center rounded-2xl text-[24px] shadow-pop ${on ? "bg-white" : "bg-white/30"} ${isActive ? "anim-glow" : ""}`}>
                <span className={on ? "" : "opacity-50 grayscale"}>{it.e}</span>
              </div>
              <div className={`mt-1 text-center text-[10px] font-black leading-tight ${on ? "text-white" : "text-white/40"}`}>{it.t}</div>
            </m.div>
            {i < items.length - 1 && (
              <div className="mb-5 h-[3px] w-4 overflow-hidden rounded-full" style={{ background: "rgba(255,255,255,.18)" }}>
                <m.div className="h-full rounded-full"
                  style={{ originX: 0, background: "linear-gradient(90deg, var(--gold), var(--gold-deep))" }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: on && (upto === undefined || i + 1 < upto) ? 1 : 0 }}
                  transition={{ duration: 0.4, delay: i * 0.12 + 0.18, ease: "easeOut" }} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ---- fact → meaning rows ---- */
export function FactRows({ rows }: { rows: { fact: ReactNode; meaning: ReactNode }[] }) {
  return (
    <div className="w-full max-w-3xl space-y-2">
      {rows.map((r, i) => (
        <m.div key={i} initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 22, delay: i * 0.16 }}
          whileHover={{ x: 5, scale: 1.015 }}
          className="grid grid-cols-[1.1fr_1.4fr] items-stretch gap-2">
          <div className="sheen anim-glow rounded-xl bg-[var(--clay)] px-3 py-2 text-left text-[13px] font-black text-white" style={{ animationDelay: `${i * 0.2}s` }}>{r.fact}</div>
          <div className="rounded-xl bg-white px-3 py-2 text-left text-[12.5px] font-bold text-[#3a2a1f]">{r.meaning}</div>
        </m.div>
      ))}
    </div>
  );
}

/* ---- family case card ---- */
export function FamilyCard({ emoji, who, tag, tone, lines, delay = 0 }: {
  emoji: string; who: ReactNode; tag: ReactNode; tone?: string; lines: ReactNode; delay?: number;
}) {
  return (
    <m.div initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 340, damping: 18, delay }}
      whileHover={{ y: -6, rotateX: 5, rotateY: -3, scale: 1.02 }}
      className="sheen w-full max-w-md rounded-3xl bg-white p-4 text-left shadow-pop" style={{ borderTop: `7px solid ${TONE[tone ?? "teal"]}`, transformPerspective: 800 }}>
      <div className="flex items-center gap-2">
        <span className="anim-float text-[34px] drop-shadow-[0_4px_6px_rgba(0,0,0,.18)]">{emoji}</span>
        <div>
          <h3 className="font-display text-[17px] font-extrabold text-[#2c1c14]">{who}</h3>
          <span className="rounded-full px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-white" style={{ background: TONE[tone ?? "teal"] }}>{tag}</span>
        </div>
      </div>
      <p className="mt-2 text-[13px] font-semibold leading-snug text-[#4d3a30]">{lines}</p>
    </m.div>
  );
}

/* ---- big stat callouts with count-up ---- */
function CountUp({ to, display, prefix = "", suffix = "", delay = 0 }: { to: number; display?: string; prefix?: string; suffix?: string; delay?: number }) {
  const reduce = useReducedMotion();
  const mv = useMotionValue(0);
  const out = useTransform(mv, (v) => prefix + Math.round(v).toLocaleString("en-IN") + suffix);
  useEffect(() => {
    if (display) return;
    if (reduce) { mv.set(to); return; }
    const c = animate(mv, to, { duration: 1.1, delay, ease: "easeOut" });
    return c.stop;
  }, [to, display, reduce, mv, delay, prefix, suffix]);
  if (display) return <span>{display}</span>;
  return <m.span>{out}</m.span>;
}

export type Stat = { value: number; display?: string; prefix?: string; suffix?: string; label: ReactNode; sub: ReactNode; tone?: string };
export function StatRow({ stats }: { stats: Stat[] }) {
  return (
    <div className="grid w-full max-w-4xl grid-cols-3 gap-3">
      {stats.map((s, i) => (
        <m.div key={i} initial={{ scale: 0, opacity: 0, y: 16 }} animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 420, damping: 14, delay: i * 0.16 }}
          whileHover={{ y: -6, scale: 1.05, rotateX: 6 }}
          style={{ transformPerspective: 700 }}
          className="sheen rounded-2xl bg-white p-3 text-center shadow-pop">
          <div className="font-display text-[30px] font-black leading-none" style={{ color: TONE[s.tone ?? "clay"] }}>
            <CountUp to={s.value} display={s.display} prefix={s.prefix} suffix={s.suffix} delay={i * 0.16 + 0.3} />
          </div>
          <div className="mt-1 text-[13px] font-black text-[#2c1c14]">{s.label}</div>
          <div className="text-[11px] font-semibold leading-snug text-[#5a463a]">{s.sub}</div>
        </m.div>
      ))}
    </div>
  );
}

/* ---- mystery-trunk object on a pedestal with verdict ---- */
export function TrunkObject({ emoji, label, era, verdict }: {
  emoji: string; label: ReactNode; era: ReactNode; verdict: "works" | "gone" | "edge";
}) {
  const v = verdict === "works"
    ? { bg: "#2f9d57", txt: "Still works today ✓" }
    : verdict === "edge"
    ? { bg: "#d99413", txt: "An interesting edge case" }
    : { bg: "#c0392b", txt: "No longer valid ✗" };
  return (
    <m.div initial={{ scale: 0, y: 20 }} animate={{ scale: 1, y: 0 }} transition={{ type: "spring", stiffness: 380, damping: 13 }}
      className="flex flex-col items-center">
      <div className="anim-float sheen relative grid h-[120px] w-[120px] place-items-center rounded-3xl bg-white shadow-pop">
        <div className="anim-glow absolute h-[100px] w-[100px] rounded-full" style={{ background: "radial-gradient(circle, rgba(245,183,49,.5), transparent 70%)" }} />
        <span className="anim-twinkle pointer-events-none absolute -right-2 -top-2 text-[18px]">✨</span>
        <m.span className="relative text-[64px]" animate={{ rotate: [-3, 3, -3] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>{emoji}</m.span>
      </div>
      <div className="mt-1 h-3 w-[120px] rounded-b-xl bg-[#7a5a3a]" />
      <div className="mt-2 font-display text-[18px] font-extrabold text-white">{label}</div>
      <div className="text-[12px] font-bold text-[#ffd98a]">{era}</div>
      <div className="mt-2 rounded-full px-3 py-1 text-[12px] font-black text-white" style={{ background: v.bg }}>{v.txt}</div>
    </m.div>
  );
}

"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";
import { STILL } from "./still";

export type SetPreset = "village" | "market" | "dusk" | "night" | "modern" | "studio";

const SKY: Record<SetPreset, string> = {
  village: "linear-gradient(180deg,#8fd3ff 0%,#cdeeff 62%,#eaf8e8 100%)",
  market:  "linear-gradient(180deg,#9bd8ff 0%,#d6efff 60%,#f3ead0 100%)",
  dusk:    "linear-gradient(180deg,#ffb56b 0%,#e8795f 45%,#6a4a9c 100%)",
  night:   "linear-gradient(180deg,#181048 0%,#2a1a55 60%,#3a2466 100%)",
  modern:  "linear-gradient(180deg,#bfe6ff 0%,#e8f5ff 55%,#eef0f6 100%)",
  studio:  "radial-gradient(70% 60% at 50% 30%, #fff3d6 0%, #f6dca8 55%, #e8c089 100%)",
};

function Hut({ x, c1, c2, s = 1 }: { x: number; c1: string; c2: string; s?: number }) {
  return (
    <g transform={`translate(${x} 0) scale(${s})`}>
      <rect x="-26" y="0" width="52" height="40" rx="4" fill={c1} />
      <path d="M-34 0 L0 -28 L34 0 Z" fill={c2} />
      <rect x="-8" y="16" width="16" height="24" rx="3" fill="#5a3a22" />
    </g>
  );
}
function Tree({ x, s = 1 }: { x: number; s?: number }) {
  return (
    <g transform={`translate(${x} 0) scale(${s})`} className="grass-wave">
      <rect x="-4" y="-6" width="8" height="34" rx="3" fill="#6b4a2a" />
      <circle cx="0" cy="-18" r="20" fill="#3f9d54" />
      <circle cx="-14" cy="-8" r="13" fill="#46a85c" />
      <circle cx="14" cy="-8" r="13" fill="#379049" />
    </g>
  );
}
function Building({ x, w, h, c }: { x: number; w: number; h: number; c: string }) {
  const rows = Math.max(2, Math.floor(h / 22));
  return (
    <g transform={`translate(${x} 0)`}>
      <rect x={-w / 2} y={-h} width={w} height={h} rx="3" fill={c} />
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: 3 }).map((_, cc) => (
          <rect key={`${r}-${cc}`} x={-w / 2 + 8 + cc * (w / 3)} y={-h + 12 + r * 20} width="9" height="11" rx="1.5" fill="#fff8cc" opacity=".8" />
        ))
      )}
    </g>
  );
}

function Midground({ preset }: { preset: SetPreset }) {
  if (preset === "studio") return null;
  return (
    <svg viewBox="0 0 960 200" width="960" height="200" className="absolute bottom-[78px] left-0" preserveAspectRatio="xMidYMax meet">
      {/* far hills */}
      <g className="set-drift-a">
        <path d="M0 120 Q200 60 420 110 T960 96 L960 200 L0 200 Z" fill={preset === "night" ? "#241a4e" : preset === "dusk" ? "#7a4f86" : "#9bcf7e"} opacity=".9" />
        <path d="M0 150 Q260 96 560 140 T960 130 L960 200 L0 200 Z" fill={preset === "night" ? "#2e2160" : preset === "dusk" ? "#6a4274" : "#7cbb66"} />
      </g>
      {/* mid props */}
      <g transform="translate(0 96)" className="set-drift-b">
        {preset === "village" && (<><Hut x={170} c1="#e3b07a" c2="#b5552f" /><Tree x={300} s={1.05} /><Hut x={470} c1="#d99a63" c2="#a8472a" s={1.15} /><Tree x={640} /><Hut x={790} c1="#e3b07a" c2="#b5552f" s={0.92} /></>)}
        {preset === "market" && (<><Tree x={180} s={1.05} /><Hut x={360} c1="#e3b07a" c2="#b5552f" s={1.1} /><Tree x={560} /><Hut x={740} c1="#d99a63" c2="#a8472a" s={0.95} /><Tree x={860} s={0.85} /></>)}
        {preset === "modern" && (<><Building x={170} w={70} h={150} c="#7d8bb5" /><Building x={300} w={56} h={110} c="#94a0c4" /><Building x={470} w={84} h={170} c="#6f7da8" /><Building x={640} w={60} h={120} c="#8a97bd" /><Building x={800} w={74} h={140} c="#7d8bb5" /></>)}
        {(preset === "dusk" || preset === "night") && (<><Hut x={210} c1="#3a2c52" c2="#241a36" /><Tree x={420} s={1.1} /><Hut x={620} c1="#2e2444" c2="#1c1430" s={1.05} /><Tree x={800} /></>)}
      </g>
    </svg>
  );
}

/** The cinema frame: illustrated set + a floor children stand on. 960×500, scaled to fit by FitStage. */
export default function CinematicSet({ preset = "studio", children }: { preset?: SetPreset; children?: ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-[28px] border-2 border-black/20 shadow-[0_24px_60px_-20px_rgba(0,0,0,.7)]"
      style={{ width: 960, height: 500, background: SKY[preset] }}>
      {/* celestial */}
      {preset === "night" ? (
        <>
          <div className="sun-pulse absolute right-[12%] top-[12%] h-20 w-20 rounded-full" style={{ background: "radial-gradient(circle at 38% 34%,#fffbe6,#ffe9a8 60%,#e9c869)", boxShadow: "0 0 50px rgba(255,233,168,.6)" }} />
          {Array.from({ length: 22 }).map((_, i) => (
            <span key={i} className="absolute rounded-full bg-white" style={{ width: 2 + (i % 3), height: 2 + (i % 3), left: `${(i * 41 + 6) % 96}%`, top: `${(i * 23 + 4) % 46}%`, opacity: 0.8, animation: `starTwinkle ${2.4 + (i % 4) * 0.5}s ease-in-out ${(i % 5) * 0.4}s infinite` }} />
          ))}
        </>
      ) : (
        <div className="sun-pulse absolute h-24 w-24 rounded-full"
          style={{ right: preset === "dusk" ? "44%" : "12%", top: preset === "dusk" ? "30%" : "10%", background: preset === "dusk" ? "radial-gradient(circle,#fff1c2,#ff9d57 70%)" : "radial-gradient(circle at 38% 34%,#fffae0,#ffe27a 55%,#f5b731)", boxShadow: preset === "dusk" ? "0 0 80px rgba(255,140,70,.6)" : "0 0 60px rgba(245,183,49,.55)" }} />
      )}

      {/* drifting clouds (day presets) */}
      {(preset === "village" || preset === "market" || preset === "modern") && (
        <>
          <div className="cloud-go absolute left-[10%] top-[16%] opacity-90" style={{ filter: "drop-shadow(0 6px 8px rgba(0,0,0,.08))" }}>
            <svg width="120" height="46" viewBox="0 0 120 46"><g fill="#ffffff"><circle cx="30" cy="28" r="18" /><circle cx="54" cy="20" r="22" /><circle cx="82" cy="28" r="18" /><rect x="20" y="28" width="80" height="16" rx="8" /></g></svg>
          </div>
          <div className="cloud-go absolute left-[58%] top-[10%] opacity-80" style={{ animationDuration: "40s" }}>
            <svg width="90" height="36" viewBox="0 0 120 46"><g fill="#ffffff"><circle cx="30" cy="28" r="18" /><circle cx="54" cy="20" r="22" /><circle cx="82" cy="28" r="18" /><rect x="20" y="28" width="80" height="16" rx="8" /></g></svg>
          </div>
        </>
      )}

      <Midground preset={preset} />

      {/* ground */}
      <div className="absolute bottom-0 left-0 h-[90px] w-full"
        style={{ background: preset === "night" ? "linear-gradient(180deg,#3a2466,#241640)" : preset === "modern" ? "linear-gradient(180deg,#c9cee0,#aab0c8)" : preset === "studio" ? "linear-gradient(180deg,#e8c089,#d3a36a)" : "linear-gradient(180deg,#8ec96a,#5f9e44)" }}>
        <div className="absolute -top-2 left-0 flex w-full items-end justify-around opacity-80">
          {(preset === "village" || preset === "market") && Array.from({ length: 22 }).map((_, i) => (
            <span key={i} className="grass-wave inline-block" style={{ animationDelay: `${(i % 6) * 0.2}s` }}>
              <svg width="14" height="16" viewBox="0 0 14 16"><path d="M7 16 L3 2 M7 16 L7 0 M7 16 L11 3" stroke="#4f8c38" strokeWidth="2.4" strokeLinecap="round" fill="none" /></svg>
            </span>
          ))}
        </div>
      </div>
      {/* soft stage spotlight for studio */}
      {preset === "studio" && <div className="absolute inset-x-0 bottom-0 h-[260px]" style={{ background: "radial-gradient(60% 100% at 50% 100%, rgba(255,255,255,.5), transparent 70%)" }} />}

      {/* vignette + film grain for an animated-film feel */}
      <div className="pointer-events-none absolute inset-0" style={{ boxShadow: "inset 0 0 120px rgba(0,0,0,.35)" }} />
      <div className="pointer-events-none absolute inset-0 mix-blend-overlay" style={{ background: "repeating-conic-gradient(rgba(255,255,255,.05) 0deg 1deg, transparent 1deg 2deg)", animation: "filmGrain 1.2s steps(2) infinite" }} />

      {/* actor + caption layer */}
      <div className="absolute inset-0">{children}</div>
    </div>
  );
}

/* ---------- screenplay helpers ---------- */

/** Bottom-anchored row where actors stand on the floor. */
export function Floor({ children, gap = 26, bottom = 56 }: { children: ReactNode; gap?: number; bottom?: number }) {
  return (
    <div className="absolute left-1/2 flex -translate-x-1/2 items-end justify-center" style={{ bottom, gap }}>
      {children}
    </div>
  );
}

/** Small cinematic caption chip at the top — minimal text, never a "slide title". */
export function Caption({ children, kicker }: { children: ReactNode; kicker?: ReactNode }) {
  return (
    <m.div className="absolute left-1/2 top-4 z-20 w-[820px] text-center"
      style={{ x: "-50%" }}
      initial={STILL.on ? false : { y: -16, opacity: 0 }} animate={{ x: "-50%", y: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 300, damping: 22, delay: 0.1 }}>
      {kicker && <div className="anim-blinktag mx-auto mb-1 inline-block rounded-full bg-[var(--gold)] px-3 py-0.5 text-[11px] font-black uppercase tracking-[.1em] text-[#2c1c14] shadow-sm">{kicker}</div>}
      <div className="mx-auto inline-block max-w-[800px] rounded-[18px] border border-white/10 bg-black/45 px-4 py-1.5 text-[19px] font-black leading-tight tracking-tight text-white shadow-lg backdrop-blur-md">{children}</div>
    </m.div>
  );
}

/** Subtitle banner pinned just under the caption — always above the actors' heads. */
export function Punch({ children, color = "#ffd98a" }: { children: ReactNode; color?: string }) {
  return (
    <m.div className="absolute left-1/2 top-[96px] z-30 w-[760px] text-center"
      style={{ x: "-50%" }}
      initial={STILL.on ? false : { y: 12, opacity: 0 }} animate={{ x: "-50%", y: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 360, damping: 20, delay: 0.45 }}>
      <span className="inline-block rounded-full border border-white/15 bg-black/55 px-4 py-1.5 text-[15.5px] font-black leading-tight tracking-tight backdrop-blur-md" style={{ color, boxShadow: `0 6px 20px -8px rgba(0,0,0,.6)` }}>{children}</span>
    </m.div>
  );
}

/** Speech bubble anchored by absolute position (x from center %, y from top). */
export function Say({ children, x = 0, y = 90, tone = "white", tail = "down", delay = 0.5 }: {
  children: ReactNode; x?: number; y?: number; tone?: "white" | "gold"; tail?: "down" | "left" | "right"; delay?: number;
}) {
  const bg = tone === "gold" ? "bg-[var(--gold)] text-[#2c1c14]" : "bg-white text-[#33261d]";
  const tailPos = tail === "down" ? "left-7 -bottom-1.5" : tail === "left" ? "-left-1.5 top-6" : "-right-1.5 top-6";
  return (
    <m.div className="absolute z-20 w-[250px]" style={{ left: `calc(50% + ${x}px)`, top: y, x: "-50%" }}
      initial={STILL.on ? false : { scale: 0, opacity: 0, y: 8 }} animate={{ x: "-50%", scale: 1, opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 420, damping: 15, delay }}>
      <div className={`bubble-pulse relative rounded-3xl ${bg} px-3.5 py-2 text-[13.5px] font-bold leading-snug shadow-pop`}>
        {children}
        <span className={`absolute h-3.5 w-3.5 rotate-45 ${tone === "gold" ? "bg-[var(--gold)]" : "bg-white"} ${tailPos}`} />
      </div>
    </m.div>
  );
}

/** A reaction emoji that pops above a position (❗❓💡😤✨). */
export function Beat({ emoji, x = 0, y = 70, delay = 0.4 }: { emoji: string; x?: number; y?: number; delay?: number }) {
  return (
    <m.span className="absolute z-20 inline-block text-[30px]" style={{ left: `calc(50% + ${x}px)`, top: y, x: "-50%" }}
      initial={STILL.on ? false : { scale: 0, y: 8 }} animate={{ x: "-50%", scale: [0, 1.3, 1], y: 0 }} transition={{ duration: 0.5, delay, times: [0, 0.6, 1] }}>
      <span className="anim-hop inline-block drop-shadow-[0_2px_3px_rgba(0,0,0,.4)]">{emoji}</span>
    </m.span>
  );
}

/** A free-standing prop emoji sitting on the set. */
export function Prop({ emoji, x = 0, y = 320, size = 40, float = true }: { emoji: string; x?: number; y?: number; size?: number; float?: boolean }) {
  return (
    <m.span className={`absolute z-10 inline-block ${float ? "anim-float" : ""}`} style={{ left: `calc(50% + ${x}px)`, top: y, x: "-50%", fontSize: size, filter: "drop-shadow(0 6px 6px rgba(0,0,0,.25))" }}
      initial={STILL.on ? false : { scale: 0, y: 10 }} animate={{ x: "-50%", scale: 1, y: 0 }} transition={{ type: "spring", stiffness: 420, damping: 14, delay: 0.3 }}>
      {emoji}
    </m.span>
  );
}

/** An item that arcs from one x to another — a thrown/handed-over good. */
export function Toss({ emoji, fromX, toX, y = 250, arc = 70, delay = 0.6, dur = 1.5 }: {
  emoji: string; fromX: number; toX: number; y?: number; arc?: number; delay?: number; dur?: number;
}) {
  return (
    <m.span className="absolute z-20 text-[26px]" style={{ left: "50%", top: y }}
      initial={{ x: fromX, y: 0, opacity: 0, rotate: 0 }}
      animate={{ x: [fromX, (fromX + toX) / 2, toX], y: [0, -arc, 0], opacity: [0, 1, 1, 0], rotate: [0, 180, 360] }}
      transition={{ duration: dur, delay, repeat: Infinity, repeatDelay: 0.5, ease: "easeInOut", times: [0, 0.5, 1] }}>
      {emoji}
    </m.span>
  );
}

/** A compact bulleted checklist box, parked on one side of the frame. */
export function BulletCard({ items, title, side = "right", y = 150 }: {
  items: ReactNode[]; title?: ReactNode; side?: "left" | "right"; y?: number;
}) {
  return (
    <m.div className="absolute z-20 w-[220px]" style={{ [side]: 40, top: y } as React.CSSProperties}
      initial={STILL.on ? false : { scale: 0.85, opacity: 0, x: side === "right" ? 16 : -16 }} animate={{ scale: 1, opacity: 1, x: 0 }}
      transition={{ type: "spring", stiffness: 320, damping: 20, delay: 0.3 }}>
      <div className="rounded-2xl border border-white/15 bg-black/45 p-3 shadow-lg backdrop-blur-md">
        {title && <div className="mb-1.5 text-[12px] font-black uppercase tracking-[.08em] text-[var(--gold)]">{title}</div>}
        <ul className="space-y-1.5">
          {items.map((it, i) => (
            <m.li key={i} className="flex items-center gap-2 text-[15px] font-black text-white"
              initial={STILL.on ? false : { opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.12 }}>
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#2f9d57] text-[11px] text-white">✓</span>
              {it}
            </m.li>
          ))}
        </ul>
      </div>
    </m.div>
  );
}

/** A small wooden signboard for labels that must appear (e.g. a market name). */
export function Sign({ children, x = 0, y = 300 }: { children: ReactNode; x?: number; y?: number }) {
  return (
    <m.div className="absolute z-10" style={{ left: `calc(50% + ${x}px)`, top: y, x: "-50%" }}
      initial={STILL.on ? false : { scale: 0 }} animate={{ x: "-50%", scale: 1 }} transition={{ type: "spring", stiffness: 380, damping: 14, delay: 0.35 }}>
      <div className="rounded-lg border-2 border-[#7a5630] bg-[#caa06a] px-3 py-1 text-[12px] font-black text-[#3a2410] shadow-pop">{children}</div>
      <div className="mx-auto h-3 w-1.5 bg-[#7a5630]" />
    </m.div>
  );
}

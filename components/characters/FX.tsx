"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";

/** A radial particle burst — drop behind a mark/coin for a "pop" moment. */
export function Burst({ color = "#ffd98a", n = 8, size = 6, r = 26, delay = 0.1 }: {
  color?: string; n?: number; size?: number; r?: number; delay?: number;
}) {
  return (
    <div className="pointer-events-none absolute inset-0 grid place-items-center" aria-hidden>
      {Array.from({ length: n }).map((_, i) => {
        const a = (i / n) * Math.PI * 2;
        return (
          <m.span
            key={i}
            className="absolute block rounded-full"
            style={{ width: size, height: size, background: color }}
            initial={{ x: 0, y: 0, opacity: 0, scale: 0.4 }}
            animate={{ x: Math.cos(a) * r, y: Math.sin(a) * r, opacity: [0, 1, 0], scale: [0.4, 1, 0.2] }}
            transition={{ duration: 0.9, delay: delay + i * 0.02, repeat: Infinity, repeatDelay: 1.1, ease: "easeOut" }}
          />
        );
      })}
    </div>
  );
}

/** Ambient floating dots so the stage is never fully still. */
export function Motes({ n = 10 }: { n?: number }) {
  const dots = Array.from({ length: n });
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {dots.map((_, i) => (
        <span
          key={i}
          className={i % 2 ? "anim-float2" : "anim-float"}
          style={{
            position: "absolute",
            left: `${(i * 97) % 100}%`,
            top: `${(i * 53) % 100}%`,
            width: 6 + (i % 3) * 3,
            height: 6 + (i % 3) * 3,
            borderRadius: 999,
            background: ["#f5b731", "#1e8f8f", "#c75d3c", "#8d3b6c"][i % 4],
            boxShadow: `0 0 10px ${["#f5b731", "#1e8f8f", "#c75d3c", "#8d3b6c"][i % 4]}`,
            opacity: 0.4,
            animationDelay: `${(i % 5) * 0.4}s`,
          }}
        />
      ))}
    </div>
  );
}

/** A blinking pointing hand that draws the eye to the key thing. */
export function Pointer({ label, dir = "down" }: { label?: ReactNode; dir?: "down" | "up" | "left" | "right" }) {
  const emoji = dir === "down" ? "👇" : dir === "up" ? "👆" : dir === "left" ? "👈" : "👉";
  return (
    <div className="relative flex flex-col items-center">
      <span className="absolute -top-1 h-9 w-9 rounded-full" style={{ animation: "ringExpand 1.8s ease-out infinite", border: "2px solid rgba(245,183,49,.6)" }} />
      <span className="anim-hop relative text-[26px] drop-shadow-[0_3px_6px_rgba(0,0,0,.35)]">{emoji}</span>
      {label && (
        <span className="anim-blinktag rounded-full bg-[var(--gold)] px-3 py-1 text-[12px] font-black text-[#2c1c14]">
          {label}
        </span>
      )}
    </div>
  );
}

/** A pulsing/blinking eyebrow tag — always grabbing attention. */
export function BlinkTag({ children }: { children: ReactNode }) {
  return (
    <m.div
      initial={{ scale: 0, rotate: -6, y: -8 }}
      animate={{ scale: 1, rotate: 0, y: 0 }}
      transition={{ type: "spring", stiffness: 460, damping: 12 }}
      className="anim-blinktag sheen mb-2 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[12px] font-black uppercase tracking-[.12em] text-[#ffe6a6] backdrop-blur"
    >
      {children}
    </m.div>
  );
}

export function SpeechBubble({ children, delay = 0.4, tone = "white" }: { children: ReactNode; delay?: number; tone?: "white" | "gold" }) {
  const bg = tone === "gold" ? "bg-[var(--gold)] text-[#2c1c14]" : "bg-white text-[#3a2a1f]";
  return (
    <m.div
      initial={{ scale: 0, opacity: 0, y: 12, rotate: -3 }}
      animate={{ scale: 1, opacity: 1, y: 0, rotate: 0 }}
      transition={{ type: "spring", stiffness: 420, damping: 15, delay }}
      className={`anim-cardfloat relative max-w-xs rounded-3xl ${bg} px-4 py-3 text-left text-[14px] font-bold shadow-pop`}
    >
      <span className="anim-twinkle pointer-events-none absolute -right-1 -top-2 text-[14px]">✨</span>
      {children}
      <span className={`absolute -bottom-1.5 left-6 h-3.5 w-3.5 rotate-45 ${tone === "gold" ? "bg-[var(--gold)]" : "bg-white"}`} />
    </m.div>
  );
}

/** Animated ✗ that shakes red, with a soft impact ring. */
export function CrossMark({ label, delay = 0.3 }: { label?: ReactNode; delay?: number }) {
  return (
    <m.div
      className="relative flex flex-col items-center"
      initial={{ scale: 0, rotate: -40 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 480, damping: 12, delay }}
    >
      <span className="absolute top-0 h-8 w-8 rounded-full" style={{ animation: "ringExpand 1.6s ease-out infinite", border: "2px solid rgba(255,107,107,.6)" }} />
      <span className="anim-wiggle relative text-[30px] font-black text-[#ff6b6b] drop-shadow-[0_2px_5px_rgba(255,40,40,.4)]">✗</span>
      {label && <span className="anim-flash text-[12px] font-black text-[#ff9d80]">{label}</span>}
    </m.div>
  );
}

/** Animated ✓ that twinkles green with a particle burst. */
export function CheckMark({ label, delay = 0.3 }: { label?: ReactNode; delay?: number }) {
  return (
    <m.div
      className="relative flex flex-col items-center"
      initial={{ scale: 0, rotate: -20 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 480, damping: 11, delay }}
    >
      <Burst color="#7ee0a6" n={7} size={5} r={22} delay={delay} />
      <span className="anim-glow relative text-[30px] font-black text-[#7ee0a6] drop-shadow-[0_2px_6px_rgba(63,200,120,.5)]">✓</span>
      {label && <span className="text-[12px] font-black text-[#bff0d2]">{label}</span>}
      <span className="anim-twinkle pointer-events-none absolute -top-3 text-[13px]">✨</span>
    </m.div>
  );
}

/** A big blinking banner line for "STUCK!" style attention beats. */
export function Banner({ children, color = "#ff8d6b" }: { children: ReactNode; color?: string }) {
  return (
    <m.div
      initial={{ scale: 0, rotate: -3, y: 10 }}
      animate={{ scale: 1, rotate: 0, y: 0 }}
      transition={{ type: "spring", stiffness: 380, damping: 12, delay: 0.4 }}
      className="anim-glow sheen mt-3 inline-block rounded-2xl border border-white/10 px-5 py-2 font-display text-[20px] font-black backdrop-blur"
      style={{ background: "rgba(255,255,255,.08)", color, boxShadow: `0 8px 30px -10px ${color}66` }}
    >
      {children}
    </m.div>
  );
}

/** An item (emoji) that flies from one side to the other — used for swaps. */
export function FlyItem({ emoji, from = "left", delay = 0.6 }: { emoji: string; from?: "left" | "right"; delay?: number }) {
  const dx = from === "left" ? [-60, 60] : [60, -60];
  return (
    <m.div
      className="text-[28px]"
      initial={{ x: dx[0], y: -10, opacity: 0, scale: 0.6 }}
      animate={{ x: [dx[0], 0, dx[1]], y: [-10, -28, -10], opacity: [0, 1, 1], scale: [0.6, 1.2, 1] }}
      transition={{ duration: 1.6, delay, repeat: Infinity, repeatDelay: 0.4, ease: "easeInOut" }}
    >
      {emoji}
    </m.div>
  );
}

/** Two-way swap arrows with a label and a travelling spark. */
export function SwapArrows({ label }: { label?: ReactNode }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        <m.svg width="84" height="44" viewBox="0 0 84 44" animate={{ x: [0, 5, 0] }} transition={{ duration: 1.3, repeat: Infinity }}>
          <path d="M6 15 H66" stroke="#7ee0a6" strokeWidth="5" strokeLinecap="round" />
          <path d="M63 7 L78 15 L63 23 Z" fill="#7ee0a6" />
          <path d="M78 30 H18" stroke="#ffd98a" strokeWidth="5" strokeLinecap="round" />
          <path d="M21 38 L6 30 L21 22 Z" fill="#ffd98a" />
        </m.svg>
        <m.span className="absolute left-0 top-[11px] h-2 w-2 rounded-full bg-white"
          animate={{ x: [4, 60], opacity: [0, 1, 0] }} transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }} />
        <m.span className="absolute right-0 top-[26px] h-2 w-2 rounded-full bg-white"
          animate={{ x: [-4, -60], opacity: [0, 1, 0] }} transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut", delay: 0.55 }} />
      </div>
      {label && <span className="anim-boblabel text-[11px] font-black uppercase tracking-wide text-[#bff0d2]">{label}</span>}
    </div>
  );
}

/** Glowing spinning coin — the lesson's signature, with shine sweep + orbiting sparkles. */
export function Coin({ emoji = "🪙", size = 84 }: { emoji?: string; size?: number }) {
  return (
    <m.div
      className="anim-float relative grid place-items-center"
      style={{ width: size * 1.5, height: size * 1.5 }}
      initial={{ scale: 0, rotate: -30 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 360, damping: 12 }}
    >
      <div className="anim-glow absolute rounded-full" style={{ width: size * 1.45, height: size * 1.45, background: "radial-gradient(circle, rgba(245,183,49,.6) 0%, transparent 70%)" }} />
      <div
        className="anim-spinY sheen grid place-items-center rounded-full"
        style={{
          width: size, height: size, fontSize: size * 0.52,
          background: "radial-gradient(circle at 35% 30%, #ffe27a, #f5b731 55%, #d99413)",
          border: "4px solid #ffe9a8", boxShadow: "0 12px 30px -6px rgba(245,183,49,.7), inset 0 -6px 14px rgba(150,90,10,.4)",
        }}
      >
        {emoji}
      </div>
      {/* ground shadow */}
      <span className="anim-shadowbob absolute rounded-[50%] bg-black/40" style={{ width: size * 0.7, height: size * 0.16, bottom: size * 0.08, filter: "blur(3px)" }} />
      {[0, 1, 2].map((i) => (
        <m.span key={i} className="absolute text-[14px]"
          animate={{ rotate: 360 }} transition={{ duration: 6 + i, repeat: Infinity, ease: "linear" }}
          style={{ width: size * 1.5, height: size * 1.5, transformOrigin: "center" }}>
          <span className="anim-twinkle absolute" style={{ top: i === 1 ? "auto" : 0, bottom: i === 1 ? 0 : "auto", left: i === 2 ? 0 : "auto", right: i === 2 ? "auto" : 0, animationDelay: `${i * 0.5}s` }}>✨</span>
        </m.span>
      ))}
    </m.div>
  );
}

export function Title({ children, size = 30 }: { children: ReactNode; size?: number }) {
  return (
    <m.h2
      initial={{ y: 22, opacity: 0, scale: 0.96, filter: "blur(4px)" }}
      animate={{ y: 0, opacity: 1, scale: 1, filter: "blur(0px)" }}
      transition={{ type: "spring", stiffness: 280, damping: 20, delay: 0.12 }}
      className="font-display font-black leading-[1.08] text-white drop-shadow-[0_3px_0_rgba(0,0,0,.25)]"
      style={{ fontSize: size }}
    >
      {children}
    </m.h2>
  );
}

export function Note({ children, color = "#ffd98a" }: { children: ReactNode; color?: string }) {
  return (
    <m.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.55, type: "spring", stiffness: 260, damping: 22 }}
      className="mt-2 max-w-2xl text-[14px] font-extrabold"
      style={{ color }}
    >
      {children}
    </m.div>
  );
}

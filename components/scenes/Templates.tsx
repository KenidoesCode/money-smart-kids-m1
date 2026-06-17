"use client";

import { m, AnimatePresence, useReducedMotion, animate, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Crowd } from "@/components/characters/Crowd";
import { STILL } from "@/components/cinema/still";

const TONE: Record<string, string> = {
  gold: "var(--gold)", clay: "var(--clay)", teal: "var(--teal)", berry: "var(--berry)", leaf: "var(--leaf)",
};

export type MascotCard = { ic: string; h: ReactNode; p?: ReactNode; tone?: string; pill?: ReactNode };

/** A grid of cards, each with a bouncing emoji "mascot" and a blinking accent bar. */
export function MascotCards({ cols, cards }: { cols: 2 | 3 | 4; cards: MascotCard[] }) {
  const grid = cols === 2 ? "grid-cols-2" : cols === 3 ? "grid-cols-3" : "grid-cols-2 lg:grid-cols-4";
  return (
    <div className={`grid w-full max-w-4xl gap-2.5 ${grid}`}>
      {cards.map((c, i) => {
        const tone = TONE[c.tone ?? "gold"] ?? "var(--gold)";
        return (
          <m.div
            key={i}
            initial={{ scale: 0, rotate: -8, opacity: 0, y: 20 }}
            animate={{ scale: 1, rotate: 0, opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 440, damping: 13, delay: i * 0.1 }}
            whileHover={{ y: -7, scale: 1.05, rotateX: 6, rotateY: -4 }}
            style={{ borderTop: `6px solid ${tone}`, transformPerspective: 700, boxShadow: `0 14px 34px -16px ${tone}` }}
            className="sheen relative overflow-hidden rounded-2xl bg-white p-3 text-left shadow-pop"
          >
            <span className="anim-glow pointer-events-none absolute -right-6 -top-6 h-16 w-16 rounded-full" style={{ background: `radial-gradient(circle, ${tone}33, transparent 70%)` }} />
            {c.pill && (
              <span className="anim-blinktag mb-1 inline-block rounded-full bg-[#fbe7c4] px-2 py-0.5 text-[10px] font-black uppercase text-[#8a5a13]">
                {c.pill}
              </span>
            )}
            <div className="anim-float relative text-[34px] leading-none drop-shadow-[0_4px_6px_rgba(0,0,0,.18)]" style={{ animationDelay: `${i * 0.2}s` }}>{c.ic}</div>
            <h3 className="mt-1 font-display text-[16px] font-extrabold leading-tight text-[#2c1c14]">{c.h}</h3>
            {c.p && <p className="mt-0.5 text-[12px] font-semibold leading-snug text-[#5a463a]">{c.p}</p>}
          </m.div>
        );
      })}
    </div>
  );
}

export type NumCard = { n: string; h: ReactNode; p: ReactNode };
const NUM_TONES = ["var(--clay)", "var(--teal)", "var(--berry)", "var(--gold-deep)"];
export function NumCards({ cards }: { cards: NumCard[] }) {
  return (
    <div className="grid w-full max-w-4xl grid-cols-2 gap-2.5 lg:grid-cols-4">
      {cards.map((c, i) => (
        <m.div
          key={i}
          initial={{ scale: 0, opacity: 0, y: 18 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 440, damping: 13, delay: i * 0.1 }}
          whileHover={{ y: -7, scale: 1.05, rotateX: 6 }}
          style={{ transformPerspective: 700 }}
          className="sheen relative rounded-2xl bg-white p-3 pt-5 text-left shadow-pop"
        >
          <m.span
            className="absolute -top-3.5 left-3 grid h-9 w-9 place-items-center rounded-xl font-display text-[16px] font-black text-white shadow-md anim-glow"
            style={{ background: NUM_TONES[i % 4] }}
            initial={{ rotate: -30, scale: 0 }} animate={{ rotate: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 12, delay: i * 0.1 + 0.15 }}
          >
            {c.n}
          </m.span>
          <h3 className="font-display text-[15px] font-extrabold tracking-wide text-[#2c1c14]">{c.h}</h3>
          <p className="mt-0.5 text-[12px] font-semibold leading-snug text-[#5a463a]">{c.p}</p>
        </m.div>
      ))}
    </div>
  );
}

/* ----- scale boxes with live count-up + crowd ----- */
type Verdict = "ok" | "mid" | "bad";
const V: Record<Verdict, { bg: string; label: string }> = {
  ok: { bg: "#2f9d57", label: "Manageable" },
  mid: { bg: "#d99413", label: "Nearly impossible" },
  bad: { bg: "#c0392b", label: "Unworkable" },
};
function CountUp({ to, display, delay = 0 }: { to: number; display?: string; delay?: number }) {
  const reduce = useReducedMotion();
  const mv = useMotionValue(0);
  const out = useTransform(mv, (v) => Math.round(v).toLocaleString("en-IN"));
  useEffect(() => {
    if (display) return;
    if (reduce) { mv.set(to); return; }
    const c = animate(mv, to, { duration: 1.1, delay, ease: "easeOut" });
    return c.stop;
  }, [to, display, reduce, mv, delay]);
  if (display) return <span>{display}</span>;
  return <m.span>{out}</m.span>;
}

export type ScaleBox = { crowd: number; display?: string; value: number; cap: ReactNode; verdict: Verdict; busy?: boolean };
export function ScaleRow({ boxes }: { boxes: ScaleBox[] }) {
  return (
    <div className="grid w-full max-w-4xl grid-cols-3 gap-3">
      {boxes.map((b, i) => (
        <m.div
          key={i}
          initial={{ scale: 0, opacity: 0, y: 14 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 380, damping: 14, delay: i * 0.2 }}
          className="flex flex-col items-center rounded-2xl bg-white/95 p-3 shadow-pop"
        >
          <div className="grid h-[92px] w-full place-items-center overflow-hidden">
            <Crowd count={b.crowd} max={b.crowd > 40 ? 44 : b.crowd} busy={b.busy} />
          </div>
          <div className="mt-1 font-display text-[24px] font-black text-[#2c1c14]">
            <CountUp to={b.value} display={b.display} delay={i * 0.2 + 0.3} />
          </div>
          <div className="text-center text-[12px] font-bold text-[#5a463a]">{b.cap}</div>
          <div className="mt-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-black uppercase text-white" style={{ background: V[b.verdict].bg }}>
            {V[b.verdict].label}
          </div>
        </m.div>
      ))}
    </div>
  );
}

/* ----- compact round shell + interactive timer ----- */
export function Round({ no, title, have, need, rule, children }: {
  no: ReactNode; title: ReactNode;
  have?: { e: string; t: ReactNode }; need?: { e: string; t: ReactNode }; rule?: ReactNode; children?: ReactNode;
}) {
  return (
    <m.div
      initial={STILL.on ? false : { scale: 0.85, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 320, damping: 20 }}
      className="sheen w-full max-w-xl rounded-2xl bg-[var(--paper)] p-4 text-[#2c1c14] shadow-pop"
    >
      <div className="flex items-center gap-2.5">
        <span className="anim-glow grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[var(--clay)] font-display text-[17px] font-black text-white">{no}</span>
        <h3 className="font-display text-[17px] font-extrabold leading-tight">{title}</h3>
      </div>
      {(have || need) && (
        <div className="mt-3 grid grid-cols-2 gap-2">
          {have && <div className="flex items-center gap-1.5 rounded-xl border border-[#bfe0c8] bg-[#e7f3ea] px-3 py-2 text-[13px] font-black text-[#236b43]"><span className="text-[18px]">{have.e}</span> HAVE: {have.t}</div>}
          {need && <div className="flex items-center gap-1.5 rounded-xl border border-[#f1cdbb] bg-[#fbe9e1] px-3 py-2 text-[13px] font-black text-[#a8472a]"><span className="text-[18px]">{need.e}</span> NEED: {need.t}</div>}
        </div>
      )}
      {rule && <div className="mt-2 rounded-xl border border-dashed border-[#e3c79b] bg-[#fdf6e6] px-3 py-2 text-[12.5px] font-bold text-[#8a5a13]">{rule}</div>}
      {children}
    </m.div>
  );
}

export function Timer({ seconds = 180 }: { seconds?: number }) {
  const [secs, setSecs] = useState(seconds);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const ref = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => () => { if (ref.current) clearInterval(ref.current); }, []);
  const toggle = () => {
    if (done) return;
    if (running) { if (ref.current) clearInterval(ref.current); ref.current = null; setRunning(false); return; }
    setRunning(true);
    ref.current = setInterval(() => setSecs((s) => {
      if (s <= 1) { if (ref.current) clearInterval(ref.current); ref.current = null; setRunning(false); setDone(true); return 0; }
      return s - 1;
    }), 1000);
  };
  const mm = Math.floor(secs / 60), ss = String(secs % 60).padStart(2, "0");
  const label = done ? "⏱ Time's up!" : running ? "⏸ Pause" : secs < seconds ? "▶ Resume" : "▶ Start 3:00";
  return (
    <div className="mt-3 flex items-center justify-center gap-4">
      <m.div
        className="font-display text-[40px] font-black tabular-nums"
        style={{ color: done ? "#c0392b" : "var(--clay-deep)" }}
        animate={running ? { scale: [1, 1.07, 1] } : {}}
        transition={{ duration: 1, repeat: running ? Infinity : 0 }}
      >
        {mm}:{ss}
      </m.div>
      <m.button
        onClick={toggle} disabled={done} whileTap={{ scale: 0.92 }} whileHover={{ scale: 1.05 }}
        className={`rounded-full bg-[var(--teal)] px-5 py-2.5 text-[14px] font-black text-white shadow-pop disabled:opacity-70 ${running ? "" : "anim-blinktag"}`}
      >
        {label}
      </m.button>
    </div>
  );
}

/* ----- compact maths reveal ----- */
export type MLink = { e: string; t: ReactNode };
export function Maths({ title, q, links, joiner = "→", answer }: {
  title: ReactNode; q: ReactNode; links: MLink[]; joiner?: string; answer: ReactNode;
}) {
  const [shown, setShown] = useState(false);
  return (
    <m.div
      initial={STILL.on ? false : { scale: 0.85, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 320, damping: 20 }}
      className="sheen w-full max-w-xl rounded-2xl bg-[var(--paper)] p-4 text-left text-[#2c1c14] shadow-pop"
    >
      <h3 className="font-display text-[17px] font-extrabold text-[var(--clay-deep)]">{title}</h3>
      <p className="mt-1 text-[13px] font-bold leading-snug">{q}</p>
      <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
        {links.map((l, i) => (
          <span key={i} className="flex items-center gap-1.5">
            <m.span
              initial={{ scale: 0, rotate: -10 }} animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 460, damping: 13, delay: i * 0.12 }}
              className="inline-flex items-center gap-1 rounded-full border-2 border-[#e3c79b] bg-white px-2.5 py-1 text-[13px] font-black"
            >
              <span className="text-[16px]">{l.e}</span> {l.t}
            </m.span>
            {i < links.length - 1 && <span className="text-[16px] font-black text-[var(--clay)]">{joiner}</span>}
          </span>
        ))}
      </div>
      <div className="mt-3 flex justify-center">
        <AnimatePresence mode="wait">
          {!shown ? (
            <m.button
              key="b" onClick={() => setShown(true)} whileTap={{ scale: 0.92 }} whileHover={{ scale: 1.05 }}
              className="anim-blinktag rounded-full bg-[var(--teal)] px-5 py-2 text-[14px] font-black text-white shadow-pop"
            >
              Reveal the answer
            </m.button>
          ) : (
            <m.div
              key="a" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 400, damping: 16 }}
              className="rounded-xl border border-[#bfe0c8] bg-[#e7f3ea] px-4 py-2.5 text-center text-[14px] font-bold text-[#236b43]"
            >
              {answer}
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </m.div>
  );
}

/* ----- numbered question list (exit/homework) ----- */
export type QItem = { n: ReactNode; p: ReactNode };
export function QList({ items }: { items: QItem[] }) {
  return (
    <div className="w-full max-w-2xl space-y-2">
      {items.map((q, i) => (
        <m.div
          key={i}
          initial={{ x: -22, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
          whileHover={{ x: 6, scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300, damping: 22, delay: i * 0.16 }}
          className="sheen flex items-center gap-3 rounded-2xl bg-white/95 p-3 text-left shadow-pop"
        >
          <span className="anim-glow grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[var(--clay)] font-display text-[14px] font-black text-white">{q.n}</span>
          <p className="text-[13.5px] font-bold text-[#3a2a1f]">{q.p}</p>
        </m.div>
      ))}
    </div>
  );
}

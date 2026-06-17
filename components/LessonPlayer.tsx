"use client";

import { LazyMotion, domAnimation, m, AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { CLASSES } from "@/lib/classes";
import JourneyRail from "./JourneyRail";
import Controls from "./Controls";
import ScriptPeek from "./ScriptPeek";
import StageBackdrop from "./StageBackdrop";

const fmt = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
};

function FitStage({ idx, children }: { idx: number; children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const measure = useCallback(() => {
    const b = box.current, i = inner.current;
    if (!b || !i) return;
    const iw = i.offsetWidth, ih = i.offsetHeight;
    if (!iw || !ih) return;
    setScale(Math.min(2.4, b.clientWidth / iw, b.clientHeight / ih));
  }, []);
  useLayoutEffect(() => { setScale(1); const id = requestAnimationFrame(measure); return () => cancelAnimationFrame(id); }, [idx, measure]);
  useEffect(() => {
    const ro = new ResizeObserver(() => measure());
    if (box.current) ro.observe(box.current);
    window.addEventListener("resize", measure);
    return () => { ro.disconnect(); window.removeEventListener("resize", measure); };
  }, [measure]);
  return (
    <div ref={box} className="relative flex h-full w-full items-center justify-center overflow-hidden">
      <div ref={inner} style={{ transform: `scale(${scale})`, transformOrigin: "center center", width: 960, maxWidth: "96%" }}>
        {children}
      </div>
    </div>
  );
}

export default function LessonPlayer() {
  const [classIdx, setClassIdx] = useState(0);
  const [idx, setIdx] = useState(0);
  const [elapsed, setElapsed] = useState("00:00");
  const [peek, setPeek] = useState(false);
  const startRef = useRef<number>(Date.now());

  const cls = CLASSES[classIdx];
  const SCENES = cls.scenes;
  const TOTAL = SCENES.length;
  const scene = SCENES[Math.min(idx, TOTAL - 1)];

  const next = useCallback(() => setIdx((i) => Math.min(TOTAL - 1, i + 1)), [TOTAL]);
  const prev = useCallback(() => setIdx((i) => Math.max(0, i - 1)), []);
  const resetClock = () => { startRef.current = Date.now(); setElapsed("00:00"); };
  const restart = useCallback(() => { setIdx(0); resetClock(); }, []);
  const jump = useCallback((slide: number) => {
    const t = SCENES.findIndex((s) => s.slide === slide);
    if (t >= 0) setIdx(t);
  }, [SCENES]);
  const switchClass = (ci: number) => { if (ci === classIdx) return; setClassIdx(ci); setIdx(0); resetClock(); };

  useEffect(() => {
    const t = setInterval(() => setElapsed(fmt(Date.now() - startRef.current)), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); next(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
      else if (e.key === "r" || e.key === "R") restart();
      else if (e.key === "s" || e.key === "S") setPeek((p) => !p);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, restart]);

  const Stage = scene.Stage;

  return (
    <LazyMotion features={domAnimation} strict>
      <main className="grid h-[100dvh] grid-rows-[auto_1fr_auto] gap-2 overflow-hidden p-2 sm:p-3">
        {/* top bar */}
        <header className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-2.5 py-2 backdrop-blur sm:gap-3 sm:px-3">
          <span className="anim-spinY grid h-8 w-8 shrink-0 place-items-center rounded-full text-[18px]"
            style={{ background: "radial-gradient(circle at 35% 30%, #ffe27a, #f5b731 55%, #d99413)", border: "2px solid #ffe9a8" }}>🪙</span>

          {/* class switcher */}
          <div className="flex shrink-0 items-center rounded-full bg-black/20 p-0.5">
            {CLASSES.map((c, i) => (
              <button key={c.id} onClick={() => switchClass(i)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-black transition ${i === classIdx ? "bg-[var(--gold)] text-[#2c1c14]" : "text-white/70 hover:text-white"}`}
                title={c.title}>
                {c.label}
              </button>
            ))}
          </div>

          <JourneyRail current={scene.slide} count={cls.slideCount} titles={cls.slideTitles} onJump={jump} />

          <div className="shrink-0 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-black tabular-nums text-white">⏱ {elapsed}</div>
        </header>

        {/* full-screen stage */}
        <section className="relative flex min-h-0 flex-col overflow-hidden rounded-3xl">
          <div className="valance h-2.5 w-full shrink-0" />
          <div className="stage-surface relative min-h-0 flex-1 p-2 sm:p-4">
            <StageBackdrop />
            <AnimatePresence mode="wait">
              <m.div key={`${classIdx}-${idx}`} className="relative z-10 h-full w-full"
                initial={{ opacity: 0, scale: 0.9, y: 26, rotateX: 8, filter: "blur(6px)" }}
                animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.96, y: -22, filter: "blur(6px)" }}
                transition={{ type: "spring", stiffness: 230, damping: 24 }}
                style={{ transformPerspective: 1100 }}>
                <FitStage idx={idx}><Stage /></FitStage>
              </m.div>
            </AnimatePresence>
            <ScriptPeek scene={scene} open={peek} onClose={() => setPeek(false)} />
          </div>
        </section>

        {/* controls */}
        <footer className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-2.5 py-2 backdrop-blur sm:px-3">
          <div className="hidden min-w-0 shrink items-center gap-2 sm:flex">
            <span className="truncate text-[11px] font-black text-white/60">{cls.module}</span>
            <span className="shrink-0 rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-black text-white">Scene {idx + 1}/{TOTAL}</span>
          </div>
          <button onClick={() => setPeek((p) => !p)} title="Show teacher script (S)"
            className={`shrink-0 rounded-full border-2 px-3 py-2 text-[13px] font-extrabold backdrop-blur ${peek ? "border-[var(--gold)] bg-[var(--gold)] text-[#2c1c14]" : "border-white/25 bg-white/10 text-white"}`}>
            🎙 Script
          </button>
          <div className="flex-1">
            <Controls index={idx} total={TOTAL} onPrev={prev} onNext={next} onRestart={restart} />
          </div>
        </footer>
      </main>
    </LazyMotion>
  );
}

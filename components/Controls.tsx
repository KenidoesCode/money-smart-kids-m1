"use client";

import { m } from "framer-motion";

export default function Controls({ index, total, onPrev, onNext, onRestart }: {
  index: number; total: number; onPrev: () => void; onNext: () => void; onRestart: () => void;
}) {
  const atStart = index === 0;
  const atEnd = index === total - 1;
  return (
    <div className="flex items-center gap-2">
      <m.button onClick={onPrev} disabled={atStart} whileTap={{ scale: 0.9 }} whileHover={atStart ? {} : { scale: 1.05 }}
        className="rounded-full border-2 border-white/25 bg-white/10 px-3.5 py-2 text-[13px] font-extrabold text-white backdrop-blur disabled:opacity-35">
        ← Prev
      </m.button>
      <m.button onClick={onRestart} whileTap={{ scale: 0.9, rotate: -20 }} whileHover={{ scale: 1.05 }}
        className="rounded-full border-2 border-white/25 bg-white/10 px-3.5 py-2 text-[13px] font-extrabold text-white backdrop-blur">
        ⟲ Restart
      </m.button>
      <span className="mx-1 hidden text-[11px] font-bold text-white/45 sm:inline">→ / Space · ← · R</span>
      <m.button onClick={onNext} disabled={atEnd} whileTap={{ scale: 0.9 }} whileHover={atEnd ? {} : { scale: 1.06 }}
        animate={atEnd ? {} : { y: [0, -2, 0] }} transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        className="ml-auto rounded-full bg-[var(--gold)] px-6 py-2.5 text-[14px] font-black text-[#2c1c14] shadow-pop disabled:bg-[var(--leaf)] disabled:text-white disabled:opacity-100">
        {atEnd ? "Lesson complete 🎉" : "Next scene →"}
      </m.button>
    </div>
  );
}

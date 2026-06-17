"use client";

import { m, AnimatePresence } from "framer-motion";
import type { Scene } from "@/lib/types";

export default function ScriptPeek({ scene, open, onClose }: { scene: Scene; open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <m.div
          initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 26 }}
          className="pointer-events-auto absolute bottom-3 left-1/2 z-40 w-[min(680px,92%)] -translate-x-1/2 rounded-2xl border border-[#e7d8bd] bg-[var(--paper)] p-3.5 text-left text-[#2c1c14] shadow-pop">
          <div className="mb-1 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wide text-[var(--teal)]">🎙️ Teacher script · {scene.title}</span>
            <button onClick={onClose} className="rounded-full bg-black/5 px-2 py-0.5 text-[12px] font-black text-[#7a4a1e]">close ✕</button>
          </div>
          <p className="text-[13.5px] font-semibold leading-snug">{scene.cue}</p>
          {scene.expect && <p className="mt-2 rounded-lg border border-[#e7d8bd] bg-white/70 px-2.5 py-1.5 text-[12px] font-semibold text-[#4d3a30]"><b className="text-[var(--berry)]">Expected · </b>{scene.expect}</p>}
          {scene.note && <p className="mt-1.5 rounded-lg border border-[#f1d9bb] bg-[#fdf3e0] px-2.5 py-1.5 text-[12px] font-semibold text-[#7a4a1e]"><b>Note · </b>{scene.note}</p>}
        </m.div>
      )}
    </AnimatePresence>
  );
}

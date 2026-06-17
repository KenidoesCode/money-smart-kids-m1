"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";

export type Emotion = "idle" | "happy" | "sad" | "surprised" | "think" | "angry";
/** kept for backwards-compat; arms now always render in a clean relaxed pose */
export type Gesture = "idle" | "hold" | "present" | "wave" | "point" | "think" | "cheer" | "clap" | "hips" | "shrug";

export type CharacterProps = {
  name?: ReactNode;
  caption?: ReactNode;
  skin?: string;
  hair?: string;
  tunic?: string;
  hairStyle?: "short" | "bun" | "spike" | "long" | "cap" | "bald" | "topknot";
  hold?: string;
  want?: string;
  emotion?: Emotion;
  gesture?: Gesture;
  talk?: boolean;
  size?: number;
  facing?: "left" | "right";
  delay?: number;
  blinkOffset?: number;
};

const SKINS = ["#f2c79b", "#e7b187", "#d49a6a", "#b87b48", "#94613a"];
const HAIRS = ["#241a12", "#3d2516", "#5a3220", "#1b1b1b", "#2e2018"];
const TUNICS = ["#1e8f8f", "#c75d3c", "#8d3b6c", "#3f9d54", "#d99413", "#4f63c4"];

function Mouth({ emotion, talk }: { emotion: Emotion; talk?: boolean }) {
  if (talk) return <ellipse cx="70" cy="74" rx="6.5" ry="5.5" fill="#7a3b2a" className="g-talk" />;
  switch (emotion) {
    case "happy":     return <path d="M57 70 Q70 84 83 70" stroke="#7a3b2a" strokeWidth="3.6" fill="none" strokeLinecap="round" />;
    case "sad":       return <path d="M57 80 Q70 69 83 80" stroke="#7a3b2a" strokeWidth="3.6" fill="none" strokeLinecap="round" />;
    case "angry":     return <path d="M57 80 Q70 71 83 80" stroke="#7a3b2a" strokeWidth="3.6" fill="none" strokeLinecap="round" />;
    case "surprised": return <ellipse cx="70" cy="77" rx="7" ry="9" fill="#7a3b2a" />;
    case "think":     return <path d="M61 76 Q70 80 79 74" stroke="#7a3b2a" strokeWidth="3.6" fill="none" strokeLinecap="round" />;
    default:          return <path d="M61 75 H79" stroke="#7a3b2a" strokeWidth="3.6" fill="none" strokeLinecap="round" />;
  }
}

function Brows({ emotion }: { emotion: Emotion }) {
  const s = { stroke: "#2a1c12", strokeWidth: 4.5, strokeLinecap: "round" as const };
  if (emotion === "angry") return (<><line x1="48" y1="45" x2="63" y2="52" {...s} /><line x1="92" y1="45" x2="77" y2="52" {...s} /></>);
  if (emotion === "surprised" || emotion === "think") return (<><line x1="49" y1="42" x2="63" y2="38" {...s} /><line x1="91" y1="42" x2="77" y2="38" {...s} /></>);
  if (emotion === "sad") return (<><line x1="49" y1="47" x2="63" y2="44" {...s} /><line x1="91" y1="47" x2="77" y2="44" {...s} /></>);
  return (<><line x1="50" y1="46" x2="63" y2="46" {...s} /><line x1="90" y1="46" x2="77" y2="46" {...s} /></>);
}

function Hair({ style, color }: { style: string; color: string }) {
  switch (style) {
    case "bun":     return (<><circle cx="70" cy="12" r="10" fill={color} /><path d="M32 44 Q70 2 108 44 L108 32 Q70 -6 32 32 Z" fill={color} /></>);
    case "topknot": return (<><rect x="64" y="2" width="12" height="14" rx="6" fill={color} /><path d="M32 44 Q70 4 108 44 L108 34 Q70 0 32 34 Z" fill={color} /></>);
    case "spike":   return <path d="M34 42 L42 16 L53 34 L62 12 L70 32 L78 12 L87 34 L98 16 L106 42 Z" fill={color} />;
    case "long":    return <path d="M30 44 Q70 2 110 44 L110 92 Q100 74 98 52 L42 52 Q40 74 30 92 Z" fill={color} />;
    case "cap":     return (<><path d="M32 42 Q70 6 108 42 Z" fill={color} /><rect x="30" y="40" width="80" height="8" rx="4" fill={color} /></>);
    case "bald":    return null;
    default:        return <path d="M32 46 Q70 4 108 46 L108 36 Q70 0 32 36 Z" fill={color} />;
  }
}

export default function Character({
  name, caption, skin, hair, tunic, hairStyle = "short",
  hold, want, emotion = "idle", talk,
  size = 130, facing = "right", delay = 0, blinkOffset = 0,
}: CharacterProps) {
  const sk = skin ?? SKINS[(name ? String(name).length : 2) % SKINS.length];
  const hr = hair ?? HAIRS[(name ? String(name).length : 1) % HAIRS.length];
  const tn = tunic ?? TUNICS[(name ? String(name).length : 0) % TUNICS.length];
  const flip = facing === "left" ? -1 : 1;
  const holding = !!hold;

  return (
    <m.div
      className="relative flex flex-col items-center"
      initial={{ scale: 0, y: 26, opacity: 0, rotate: facing === "left" ? 6 : -6 }}
      animate={{ scale: 1, y: 0, opacity: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 440, damping: 14, delay }}
      style={{ width: size * 0.7, marginTop: want ? 30 : undefined }}
    >
      {/* soft pulsing aura so each character glows on the dark stage */}
      <span
        className="anim-aura pointer-events-none absolute rounded-full"
        style={{
          width: size * 0.92, height: size * 0.92, bottom: size * 0.05, zIndex: 0,
          background: `radial-gradient(circle, ${tn}40 0%, transparent 70%)`,
        }}
        aria-hidden
      />
      {want && (
        <m.div className="absolute -top-3 z-20" style={{ left: "50%", transform: `translateX(${flip * 22}px)` }}
          initial={{ scale: 0, y: 6 }} animate={{ scale: 1, y: 0 }} transition={{ type: "spring", stiffness: 500, damping: 13, delay: delay + 0.25 }}>
          <div className="anim-float relative rounded-2xl bg-white px-2.5 py-1 text-[18px] shadow-md">
            {want}
            <span className="absolute -bottom-1 left-2 h-2 w-2 rounded-full bg-white" />
            <span className="absolute -bottom-3 left-0.5 h-1.5 w-1.5 rounded-full bg-white" />
          </div>
        </m.div>
      )}

      <svg className="g-idlebob relative z-10" viewBox="0 0 140 226" width={size * 0.7} height={size} style={{ overflow: "visible", animationDelay: `${blinkOffset * 0.3}s` }}>
        <g style={{ transform: `scaleX(${flip})`, transformOrigin: "70px 113px" }}>
          <ellipse cx="70" cy="214" rx="33" ry="6" fill="rgba(0,0,0,.28)" />

          {/* legs */}
          <rect x="56" y="156" width="12" height="44" rx="6" fill="#3a2c4f" />
          <rect x="72" y="156" width="12" height="44" rx="6" fill="#3a2c4f" />
          <ellipse cx="59" cy="202" rx="11" ry="6" fill="#241a30" />
          <ellipse cx="81" cy="202" rx="11" ry="6" fill="#241a30" />

          {/* back arm (left) — relaxed at side */}
          <path d="M48 108 L43 132" stroke={tn} strokeWidth="13" strokeLinecap="round" />
          <path d="M43 132 L40 152" stroke={sk} strokeWidth="11" strokeLinecap="round" />
          <circle cx="40" cy="154" r="8" fill={sk} />

          {/* body */}
          <g className="anim-breathe" style={{ transformOrigin: "70px 156px" }}>
            <path d="M45 106 Q70 95 95 106 L101 158 Q70 168 39 158 Z" fill={tn} />
            <path d="M45 106 Q70 95 95 106 L96 119 Q70 111 44 119 Z" fill="rgba(255,255,255,.14)" />
            <path d="M62 99 Q70 109 78 99" fill="none" stroke="rgba(0,0,0,.12)" strokeWidth="3" />
          </g>

          {/* head */}
          <g>
            <circle cx="70" cy="56" r="36" fill={sk} />
            <circle cx="32" cy="58" r="6" fill={sk} />
            <circle cx="108" cy="58" r="6" fill={sk} />
            <Hair style={hairStyle} color={hr} />
            <Brows emotion={emotion} />
            <g className="g-blink" style={{ animationDelay: `${blinkOffset}s`, transformOrigin: "70px 60px" }}>
              <circle cx="56" cy={emotion === "surprised" ? 58 : 59} r={emotion === "surprised" ? 9 : 7.5} fill="#fff" />
              <circle cx="84" cy={emotion === "surprised" ? 58 : 59} r={emotion === "surprised" ? 9 : 7.5} fill="#fff" />
              <circle cx="56" cy="60" r="3.6" fill="#2a2230" />
              <circle cx="84" cy="60" r="3.6" fill="#2a2230" />
              <circle cx="57.5" cy="58.5" r="1.3" fill="#fff" />
              <circle cx="85.5" cy="58.5" r="1.3" fill="#fff" />
            </g>
            {emotion === "happy" && (<><circle cx="48" cy="70" r="5.5" fill="#ff9a8a" opacity=".5" /><circle cx="92" cy="70" r="5.5" fill="#ff9a8a" opacity=".5" /></>)}
            <Mouth emotion={emotion} talk={talk} />
          </g>

          {/* front arm (right) — relaxed, or bent to hold item in front */}
          {holding ? (
            <>
              <path d="M92 108 L88 132" stroke={tn} strokeWidth="13" strokeLinecap="round" />
              <path d="M88 132 L74 150" stroke={sk} strokeWidth="11" strokeLinecap="round" />
              <g className="anim-float" style={{ transformOrigin: "70px 150px" }}>
                <circle cx="70" cy="150" r="14" fill="#fff" opacity="0.96" />
                <text x="70" y="157" fontSize="20" textAnchor="middle">{hold}</text>
              </g>
              <circle cx="74" cy="151" r="8" fill={sk} />
            </>
          ) : (
            <>
              <path d="M92 108 L97 132" stroke={tn} strokeWidth="13" strokeLinecap="round" />
              <path d="M97 132 L100 152" stroke={sk} strokeWidth="11" strokeLinecap="round" />
              <circle cx="100" cy="154" r="8" fill={sk} />
            </>
          )}
        </g>
      </svg>

      {name && <div className="mt-0.5 text-center text-[13px] font-extrabold leading-tight text-white">{name}</div>}
      {caption && <div className="text-center text-[11px] font-bold leading-tight text-[#ffd98a]">{caption}</div>}
    </m.div>
  );
}

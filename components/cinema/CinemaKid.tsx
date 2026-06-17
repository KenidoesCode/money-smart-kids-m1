"use client";

import { m } from "framer-motion";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { STILL } from "./still";

export type KidEmotion = "happy" | "idle" | "sad" | "surprised" | "think" | "angry" | "worried";
export type KidAction =
  | "idle" | "walk" | "wave" | "point" | "give" | "hold"
  | "cheer" | "think" | "hips" | "sad" | "surprised" | "present" | "clap";
export type KidEnter = "left" | "right" | "pop" | "rise" | "none";

export type KidProps = {
  name?: ReactNode;
  caption?: ReactNode;
  skin?: string;
  hair?: string;
  outfit?: string;
  hairStyle?: "short" | "bun" | "spike" | "long" | "cap" | "topknot" | "braid" | "puff";
  hold?: string;
  want?: string;
  emotion?: KidEmotion;
  action?: KidAction;
  talk?: boolean;
  size?: number;
  facing?: "left" | "right";
  enter?: KidEnter;
  delay?: number;
  blinkOffset?: number;
  bindi?: boolean;
};

const SKINS = ["#f4c89c", "#e6ad7e", "#d08f5d", "#b3744a", "#8f5a33"];
const HAIRS = ["#241a12", "#3a2316", "#1b1b1b", "#4a2c18"];
const OUTFITS = ["#1f9d9d", "#e0673a", "#9a3f74", "#3fa45a", "#e6a626", "#5566d6", "#c44d7a"];

/* ---------- face ---------- */
function Face({ emotion, talk, blinkOffset, bindi }: { emotion: KidEmotion; talk?: boolean; blinkOffset: number; bindi?: boolean }) {
  const big = emotion === "surprised";
  const eyeR = big ? 8.5 : 7;
  const lookUp = emotion === "think";
  const ey = 53 + (lookUp ? -2 : 0);
  const brows = (() => {
    const s = { stroke: "#3a2414", strokeWidth: 3.6, strokeLinecap: "round" as const };
    switch (emotion) {
      case "angry":     return (<><line x1="40" y1="36" x2="53" y2="41" {...s} /><line x1="80" y1="36" x2="67" y2="41" {...s} /></>);
      case "surprised": return (<><line x1="41" y1="31" x2="54" y2="28" {...s} /><line x1="79" y1="31" x2="66" y2="28" {...s} /></>);
      case "sad":
      case "worried":   return (<><line x1="41" y1="35" x2="54" y2="32" {...s} /><line x1="79" y1="35" x2="66" y2="32" {...s} /></>);
      case "think":     return (<><line x1="41" y1="32" x2="54" y2="34" {...s} /><line x1="79" y1="30" x2="66" y2="27" {...s} /></>);
      default:          return (<><line x1="41" y1="34" x2="54" y2="34" {...s} /><line x1="79" y1="34" x2="66" y2="34" {...s} /></>);
    }
  })();
  const mouth = (() => {
    if (talk) return <ellipse cx="60" cy="71" rx="6" ry="5" fill="#7a3324" />;
    switch (emotion) {
      case "happy":     return <path d="M50 66 Q60 80 70 66 Q60 73 50 66 Z" fill="#7a3324" />;
      case "sad":       return <path d="M51 75 Q60 65 69 75" stroke="#7a3324" strokeWidth="3.6" fill="none" strokeLinecap="round" />;
      case "worried":   return <path d="M51 74 Q60 68 69 74" stroke="#7a3324" strokeWidth="3.6" fill="none" strokeLinecap="round" />;
      case "angry":     return <path d="M51 75 Q60 66 69 75" stroke="#7a3324" strokeWidth="3.6" fill="none" strokeLinecap="round" />;
      case "surprised": return <ellipse cx="60" cy="72" rx="6.5" ry="8.5" fill="#7a3324" />;
      case "think":     return <path d="M54 71 Q60 74 68 68" stroke="#7a3324" strokeWidth="3.6" fill="none" strokeLinecap="round" />;
      default:          return <path d="M52 69 Q60 77 68 69" stroke="#7a3324" strokeWidth="3.6" fill="none" strokeLinecap="round" />;
    }
  })();
  return (
    <g>
      {bindi && <circle cx="60" cy="31" r="2.4" fill="#c0392b" />}
      {brows}
      <g style={{ animation: `blinkeye 4.4s ${blinkOffset}s infinite`, transformBox: "fill-box", transformOrigin: "center" } as React.CSSProperties}>
        <ellipse cx="49" cy={ey} rx={eyeR} ry={eyeR + 1.4} fill="#fff" />
        <ellipse cx="71" cy={ey} rx={eyeR} ry={eyeR + 1.4} fill="#fff" />
        <circle cx="49" cy={ey + (lookUp ? -1 : 1)} r="3.3" fill="#2a2230" />
        <circle cx="71" cy={ey + (lookUp ? -1 : 1)} r="3.3" fill="#2a2230" />
        <circle cx="50.2" cy={ey - 1} r="1.3" fill="#fff" />
        <circle cx="72.2" cy={ey - 1} r="1.3" fill="#fff" />
      </g>
      {(emotion === "happy" || emotion === "surprised") && (
        <>
          <circle cx="42" cy="64" r="5" fill="#ff9a8a" opacity=".5" />
          <circle cx="78" cy="64" r="5" fill="#ff9a8a" opacity=".5" />
        </>
      )}
      {(emotion === "sad" || emotion === "worried") && <circle className="sweat" cx="78" cy="60" r="2.6" fill="#7fd0ff" />}
      {mouth}
    </g>
  );
}

/* ---------- hair: a SOLID mass that wraps the head (cx60 cy48 r32) with a real hairline ---------- */
const CAP = "M25 55 C23 23 39 11 60 11 C81 11 97 23 95 55 C92 50 86 46 82 46 C76 32 66 28 60 28 C54 28 44 32 38 46 C34 46 28 50 25 55 Z";
function Hair({ style, color }: { style: string; color: string }) {
  // a slightly darker shade for hair sheen/strands
  switch (style) {
    case "bun":     return (<><path d={CAP} fill={color} /><circle cx="60" cy="8" r="9" fill={color} /><circle cx="60" cy="8" r="9" fill="rgba(255,255,255,.10)" /></>);
    case "topknot": return (<><path d={CAP} fill={color} /><rect x="53" y="-1" width="14" height="14" rx="7" fill={color} /></>);
    case "spike":   return <path d="M25 55 L31 26 L40 42 L48 20 L56 40 L60 14 L64 40 L72 20 L80 42 L89 26 L95 55 C92 50 86 46 82 46 C76 32 66 28 60 28 C54 28 44 32 38 46 C34 46 28 50 25 55 Z" fill={color} />;
    case "long":    return (<><path d="M24 44 C12 66 15 90 24 100 L42 100 C33 82 36 58 40 46 Z" fill={color} /><path d="M96 44 C108 66 105 90 96 100 L78 100 C87 82 84 58 80 46 Z" fill={color} /><path d={CAP} fill={color} /></>);
    case "braid":   return (<>
      <path d={CAP} fill={color} />
      {/* ponytail rooted in the hair, hanging down the side */}
      <ellipse cx="76" cy="34" rx="8" ry="6" fill={color} />
      <path d="M76 34 C94 42 93 66 87 86 C83 100 86 110 82 118" stroke={color} strokeWidth="11" fill="none" strokeLinecap="round" />
      <g stroke="rgba(0,0,0,.16)" strokeWidth="2" strokeLinecap="round">
        <line x1="84" y1="50" x2="92" y2="54" /><line x1="85" y1="66" x2="92" y2="68" /><line x1="83" y1="82" x2="90" y2="86" /><line x1="82" y1="100" x2="87" y2="104" />
      </g>
    </>);
    case "puff":    return (<><circle cx="24" cy="50" r="14" fill={color} /><circle cx="96" cy="50" r="14" fill={color} /><path d={CAP} fill={color} /></>);
    case "cap":     return (<><path d="M24 42 C26 18 42 10 60 10 C78 10 94 18 96 42 Z" fill={color} /><rect x="21" y="38" width="78" height="8" rx="4" fill={color} /><path d="M93 39 q18 1 20 7 q-3 4 -20 2 Z" fill={color} /></>);
    default:        return <path d={CAP} fill={color} />;
  }
}

/* ---------- limbs (each posed by an explicit rotation center — no transform-box) ---------- */
type Anim = { values: string; dur: string };
function Limb({ shoulderX, of, sk, rotate, anim, children }: {
  shoulderX: number; of: string; sk: string; rotate?: number; anim?: Anim; children?: ReactNode;
}) {
  return (
    <g transform={anim ? undefined : `rotate(${rotate ?? 0} ${shoulderX} 98)`}>
      <path d={`M${shoulderX} 98 L${shoulderX} 126`} stroke={of} strokeWidth="11" strokeLinecap="round" />
      <path d={`M${shoulderX} 124 L${shoulderX} 146`} stroke={sk} strokeWidth="9" strokeLinecap="round" />
      <circle cx={shoulderX} cy="148" r="6.5" fill={sk} />
      {children}
      {anim && <animateTransform attributeName="transform" type="rotate" values={anim.values} dur={anim.dur} repeatCount="indefinite" />}
    </g>
  );
}

export default function CinemaKid({
  name, caption, skin, hair, outfit, hairStyle = "short",
  hold, want, emotion = "idle", action = "idle", talk,
  size = 150, facing = "right", enter = "pop", delay = 0, blinkOffset = 0, bindi,
}: KidProps) {
  const key = name ? String(name).length : 2;
  const sk = skin ?? SKINS[key % SKINS.length];
  const hr = hair ?? HAIRS[key % HAIRS.length];
  const of = outfit ?? OUTFITS[key % OUTFITS.length];
  const flip = facing === "left" ? -1 : 1;
  const enterMode: KidEnter = STILL.on ? "none" : enter;

  const [arrived, setArrived] = useState(enterMode !== "left" && enterMode !== "right");
  useEffect(() => {
    if (enterMode === "left" || enterMode === "right") {
      const t = setTimeout(() => setArrived(true), 760 + delay * 1000);
      return () => clearTimeout(t);
    }
  }, [enterMode, delay]);
  const act: KidAction = !arrived ? "walk" : action;
  const walking = act === "walk";
  const faceEmotion: KidEmotion = act === "sad" ? "sad" : act === "surprised" ? "surprised" : act === "think" ? "think" : emotion;

  const heldOnHand = !!hold && (act === "give" || act === "hold" || act === "present");
  const Held = heldOnHand ? (
    <g>
      <circle cx="60" cy="130" r="11.5" fill="#fff" />
      <text x="60" y="136" fontSize="16" textAnchor="middle">{hold}</text>
    </g>
  ) : null;

  /* ----- back (left) arm, shoulder x=44 ----- */
  const backArm = (() => {
    if (act === "cheer") return <Limb shoulderX={44} of={of} sk={sk} anim={{ values: "148 44 98;160 44 98;148 44 98", dur: "0.6s" }} />;
    if (walking) return <Limb shoulderX={44} of={of} sk={sk} anim={{ values: "18 44 98;-14 44 98;18 44 98", dur: "0.5s" }} />;
    if (act === "hips") return (
      <g><path d="M44 100 L33 118" stroke={of} strokeWidth="11" strokeLinecap="round" /><path d="M33 118 L51 128" stroke={sk} strokeWidth="9" strokeLinecap="round" /><circle cx="52" cy="128" r="6.5" fill={sk} /></g>
    );
    return <Limb shoulderX={44} of={of} sk={sk} anim={{ values: "12 44 98;7 44 98;12 44 98", dur: "3.2s" }} />;
  })();

  /* ----- front (right) arm, shoulder x=76 ----- */
  const frontArm = (() => {
    switch (act) {
      case "hold": case "give": case "present":
        return (<g><path d="M76 99 L73 120" stroke={of} strokeWidth="11" strokeLinecap="round" /><path d="M73 120 L60 130" stroke={sk} strokeWidth="9" strokeLinecap="round" />{Held ?? <circle cx="60" cy="131" r="6.5" fill={sk} />}</g>);
      case "point":
        return (<g><path d="M76 101 L100 105" stroke={of} strokeWidth="11" strokeLinecap="round" /><path d="M99 105 L115 106" stroke={sk} strokeWidth="9" strokeLinecap="round" /><circle cx="116" cy="106" r="6" fill={sk} /></g>);
      case "think":
        return (<g><path d="M76 100 L73 122" stroke={of} strokeWidth="11" strokeLinecap="round" /><path d="M73 122 L66 84" stroke={sk} strokeWidth="9" strokeLinecap="round" /><circle cx="65" cy="82" r="6.5" fill={sk} /></g>);
      case "hips":
        return (<g><path d="M76 100 L87 118" stroke={of} strokeWidth="11" strokeLinecap="round" /><path d="M87 118 L69 128" stroke={sk} strokeWidth="9" strokeLinecap="round" /><circle cx="68" cy="128" r="6.5" fill={sk} /></g>);
      case "wave":
        return <Limb shoulderX={76} of={of} sk={sk} anim={{ values: "-152 76 98;-128 76 98;-152 76 98", dur: "0.5s" }} />;
      case "cheer":
        return <Limb shoulderX={76} of={of} sk={sk} anim={{ values: "-148 76 98;-160 76 98;-148 76 98", dur: "0.6s" }} />;
      case "clap":
        return <Limb shoulderX={76} of={of} sk={sk} anim={{ values: "34 76 98;14 76 98;34 76 98", dur: "0.4s" }} />;
      default:
        if (walking) return <Limb shoulderX={76} of={of} sk={sk} anim={{ values: "-18 76 98;14 76 98;-18 76 98", dur: "0.5s" }} />;
        return <Limb shoulderX={76} of={of} sk={sk} anim={{ values: "-12 76 98;-6 76 98;-12 76 98", dur: "3.2s" }} />;
    }
  })();

  const enterInit =
    enterMode === "left" ? { x: -240, opacity: 0 } :
    enterMode === "right" ? { x: 240, opacity: 0 } :
    enterMode === "rise" ? { y: 46, opacity: 0, scale: 0.92 } :
    enterMode === "none" ? false :
    { scale: 0, y: 18, opacity: 0 };

  return (
    <m.div
      className="relative flex flex-col items-center"
      initial={enterInit}
      animate={{ x: 0, y: 0, scale: 1, opacity: 1 }}
      transition={enterMode === "left" || enterMode === "right"
        ? { type: "tween", duration: 0.76, ease: "easeOut", delay }
        : { type: "spring", stiffness: 420, damping: 16, delay }}
      style={{ width: size * 0.62 }}
    >
      <span className="anim-aura pointer-events-none absolute rounded-full"
        style={{ width: size * 0.72, height: size * 0.72, bottom: size * 0.05, background: `radial-gradient(circle, ${of}40 0%, transparent 70%)` }} aria-hidden />

      {want && (
        <m.div className="absolute z-20" style={{ top: -(size * 0.05 + 32), left: "52%" }}
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 480, damping: 13, delay: delay + 0.3 }}>
          <div className="bubble-pulse relative rounded-2xl bg-white px-2.5 py-1 text-[18px] shadow-md">
            {want}
            <span className="absolute -bottom-1 left-2 h-2 w-2 rounded-full bg-white" />
            <span className="absolute -bottom-3 left-0.5 h-1.5 w-1.5 rounded-full bg-white" />
          </div>
        </m.div>
      )}

      <svg viewBox="0 0 120 200" width={size * 0.62} height={size} style={{ overflow: "visible", filter: "drop-shadow(0 3px 3px rgba(0,0,0,.32))" }}>
        <g transform={flip === -1 ? "matrix(-1 0 0 1 120 0)" : undefined}>
          <ellipse cx="60" cy="192" rx="28" ry="5.5" fill="rgba(0,0,0,.24)" className="anim-shadowbob" />

          {/* legs */}
          <g transform={walking ? undefined : "rotate(0)"}>
            <g transform="rotate(0 53 150)">
              <rect x="48" y="150" width="11" height="36" rx="5.5" fill="#3a2c4f" />
              <ellipse cx="52" cy="187" rx="9.5" ry="5" fill="#241a30" />
              {walking && <animateTransform attributeName="transform" type="rotate" values="16 53 150;-16 53 150;16 53 150" dur="0.5s" repeatCount="indefinite" />}
            </g>
            <g transform="rotate(0 67 150)">
              <rect x="61" y="150" width="11" height="36" rx="5.5" fill="#3a2c4f" />
              <ellipse cx="68" cy="187" rx="9.5" ry="5" fill="#241a30" />
              {walking && <animateTransform attributeName="transform" type="rotate" values="-16 67 150;16 67 150;-16 67 150" dur="0.5s" repeatCount="indefinite" />}
            </g>
          </g>

          {backArm}

          {/* torso — kurta */}
          <g className={walking ? undefined : "kid-breathe"}>
            <path d="M40 94 Q60 84 80 94 L88 152 Q60 164 32 152 Z" fill={of} />
            <path d="M40 94 Q60 84 80 94 L82 108 Q60 100 38 108 Z" fill="rgba(255,255,255,.16)" />
            <path d="M54 88 Q60 100 66 88" fill="none" stroke="rgba(0,0,0,.14)" strokeWidth="3" />
            <path d="M60 100 L60 152" stroke="rgba(0,0,0,.07)" strokeWidth="2.5" />
          </g>

          {/* head */}
          <g>
            <circle cx="60" cy="48" r="32" fill={sk} />
            <circle cx="26" cy="50" r="5.5" fill={sk} />
            <circle cx="94" cy="50" r="5.5" fill={sk} />
            <Hair style={hairStyle} color={hr} />
            <Face emotion={faceEmotion} talk={talk} blinkOffset={blinkOffset} bindi={bindi} />
          </g>

          {frontArm}
        </g>
      </svg>

      {/* floating item beside (for poses that don't hold it in-hand) */}
      {hold && !heldOnHand && (
        <span className="item-float absolute text-[22px]" style={{ bottom: size * 0.52, left: facing === "left" ? "6%" : "auto", right: facing === "left" ? "auto" : "6%" }}>{hold}</span>
      )}

      {name && <div className="mt-0.5 max-w-[150px] text-center text-[12.5px] font-extrabold leading-tight text-white drop-shadow-[0_1px_2px_rgba(0,0,0,.55)]">{name}</div>}
      {caption && <div className="max-w-[150px] text-center text-[11px] font-bold leading-tight text-[#ffd98a]">{caption}</div>}
    </m.div>
  );
}

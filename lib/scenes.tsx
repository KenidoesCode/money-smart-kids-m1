"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";
import type { Scene } from "./types";
import CinemaKid, { type KidProps } from "@/components/cinema/CinemaKid";
import CinematicSet, { Floor, Caption, Punch, Say, Beat, Prop, Toss, Sign, BulletCard, type SetPreset } from "@/components/cinema/CinematicSet";
import { Coin } from "@/components/characters/FX";
import { Crowd } from "@/components/characters/Crowd";
import { Round, Timer, Maths } from "@/components/scenes/Templates";
import { STILL } from "@/components/cinema/still";

/* cartoon-kid role presets */
const ROLE: Record<string, Partial<KidProps>> = {
  guide:    { outfit: "#e6a626", hair: "#2b2b2b", hairStyle: "short", skin: "#e6ad7e", bindi: false },
  farmer:   { outfit: "#3fa45a", hair: "#3a2316", hairStyle: "cap",   skin: "#d08f5d" },
  potter:   { outfit: "#e0673a", hair: "#241a12", hairStyle: "bun",   skin: "#d08f5d", bindi: true },
  weaver:   { outfit: "#9a3f74", hair: "#1b1b1b", hairStyle: "braid", skin: "#e6ad7e", bindi: true },
  goatherd: { outfit: "#e6a626", hair: "#3a2316", hairStyle: "cap",   skin: "#b3744a" },
  medic:    { outfit: "#1f9d9d", hair: "#1b1b1b", hairStyle: "short", skin: "#f4c89c" },
  fisher:   { outfit: "#5566d6", hair: "#241a12", hairStyle: "cap",   skin: "#d08f5d" },
  salt:     { outfit: "#c44d7a", hair: "#1b1b1b", hairStyle: "puff",  skin: "#e6ad7e", bindi: true },
  acct:     { outfit: "#34507a", hair: "#241a12", hairStyle: "short", skin: "#e6ad7e" },
  doctor:   { outfit: "#1f9d9d", hair: "#1b1b1b", hairStyle: "bun",   skin: "#f4c89c", bindi: true },
};

/** A floating glossy "balloon" with an emoji + short label — lively replacement for info cards. */
function Item({ emoji, label, x, y = 168, tone = "#f5b731", delay = 0, n }: {
  emoji: string; label: ReactNode; x: number; y?: number; tone?: string; delay?: number; n?: ReactNode;
}) {
  return (
    <m.div className="absolute z-10 flex w-[150px] flex-col items-center text-center"
      style={{ left: `calc(50% + ${x}px)`, top: y, x: "-50%" }}
      initial={STILL.on ? false : { scale: 0, y: 16, opacity: 0 }} animate={{ x: "-50%", scale: 1, y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 440, damping: 13, delay }}>
      <div className="anim-float relative grid h-[76px] w-[76px] place-items-center rounded-full bg-white text-[34px] shadow-pop"
        style={{ border: `4px solid ${tone}`, animationDelay: `${delay}s` }}>
        {emoji}
        {n != null && <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full font-display text-[12px] font-black text-white" style={{ background: tone }}>{n}</span>}
      </div>
      <div className="mt-1.5 rounded-full bg-black/35 px-2.5 py-0.5 text-[12.5px] font-black leading-tight text-white backdrop-blur-sm">{label}</div>
    </m.div>
  );
}

type Link = Partial<KidProps> & { name?: ReactNode; hold?: string; want?: string };
/** A barter chain acted out: kids in a line, each holding a good & wanting the next, with ✗ (or ✓) between. */
function Chain({ links, ok, angry, size = 116 }: { links: Link[]; ok?: boolean; angry?: boolean; size?: number }) {
  const n = links.length;
  const span = Math.min(770, (n - 1) * 168);
  const step = n > 1 ? span / (n - 1) : 0;
  return (
    <>
      {links.map((l, i) => (
        <div key={i} className="absolute bottom-[52px] -translate-x-1/2" style={{ left: `calc(50% + ${-span / 2 + i * step}px)` }}>
          <CinemaKid {...l} size={size} emotion={angry ? "angry" : "worried"} action="hold" facing="right" enter="pop" delay={i * 0.14} blinkOffset={i * 0.3} />
        </div>
      ))}
      {links.slice(0, -1).map((_, i) => (
        <Beat key={`b${i}`} emoji={ok ? "✅" : "❌"} x={-span / 2 + i * step + step / 2} y={500 - 52 - size * 0.52} delay={0.5 + i * 0.14} />
      ))}
    </>
  );
}

function Confetti() {
  const colors = ["#f5b731", "#c75d3c", "#1e8f8f", "#8d3b6c", "#3f9d54", "#ffe27a"];
  return (
    <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden" aria-hidden>
      {Array.from({ length: 30 }).map((_, i) => (
        <m.span key={i} className="absolute block rounded-[2px]"
          style={{ left: `${(i * 37) % 100}%`, top: "-6%", width: 7, height: 11, background: colors[i % colors.length] }}
          initial={{ y: "-10%", rotate: 0, opacity: 1 }} animate={{ y: "1200%", rotate: 360, opacity: [1, 1, 0] }}
          transition={{ duration: 2 + (i % 5) * 0.3, delay: (i % 6) * 0.1, repeat: Infinity, ease: "easeIn" }} />
      ))}
    </div>
  );
}

/** A pair facing each other, used a lot: left kid + right kid with optional verdict between. */
function Duo({ left, right, verdict, preset }: { left: Link & { face?: KidProps["emotion"]; act?: KidProps["action"] }; right: Link & { face?: KidProps["emotion"]; act?: KidProps["action"] }; verdict?: "x" | "ok"; preset?: SetPreset }) {
  return (
    <>
      <div className="absolute bottom-[52px] left-[calc(50%-180px)] -translate-x-1/2">
        <CinemaKid {...left} emotion={left.face ?? "idle"} action={left.act ?? "hold"} facing="right" enter="left" size={150} />
      </div>
      {verdict && <Beat emoji={verdict === "ok" ? "✅" : "❌"} x={0} y={336} delay={0.7} />}
      <div className="absolute bottom-[52px] left-[calc(50%+180px)] -translate-x-1/2">
        <CinemaKid {...right} emotion={right.face ?? "idle"} action={right.act ?? "hold"} facing="left" enter="right" size={150} />
      </div>
    </>
  );
}

export const SCENES: Scene[] = [
  {
    slide: 1, phase: "Open", title: "Barter, Trade & Why Money Was Invented", mins: 0.5,
    cue: "Okay! Today we're going to solve one of the oldest puzzles in human history. Ready?",
    Stage: () => (
      <CinematicSet preset="village">
        <Caption kicker="Module 1 · Class 1">Barter, Trade &amp; Why Money Was Invented</Caption>
        <div className="absolute left-1/2 top-[150px] -translate-x-1/2"><Coin emoji="🪙" size={70} /></div>
        <Floor gap={120}>
          <CinemaKid {...ROLE.guide} name="Teacher" action="wave" emotion="happy" enter="left" size={156} facing="right" />
          <CinemaKid {...ROLE.potter} name="" action="surprised" emotion="surprised" enter="right" size={150} facing="left" />
        </Floor>
        <Beat emoji="✨" x={-30} y={120} delay={0.8} />
        <Beat emoji="❓" x={210} y={120} delay={1} />
      </CinematicSet>
    ),
  },
  {
    slide: 2, phase: "Overview", title: "What We Learn Today", mins: 1,
    cue: (<>Here&apos;s our map for today. We&apos;ll meet <strong>barter</strong>, hit its <strong>three big problems</strong>, watch money get <strong>invented</strong> — and see it all through <strong>India&apos;s own story</strong>.</>),
    Stage: () => (
      <CinematicSet preset="studio">
        <Caption kicker="Our map for today">Four stops on the journey</Caption>
        <Item emoji="🤝" label="Barter"      x={-300} tone="#f5b731" delay={0.1} />
        <Item emoji="⚠️" label="3 Problems"  x={-100} tone="#c75d3c" delay={0.25} />
        <Item emoji="💡" label="The Invention" x={100} tone="#1e8f8f" delay={0.4} />
        <Item emoji="🇮🇳" label="India's Story" x={300} tone="#8d3b6c" delay={0.55} />
        <Floor><CinemaKid {...ROLE.guide} action="present" emotion="happy" enter="rise" size={150} facing="right" /></Floor>
      </CinematicSet>
    ),
  },
  {
    slide: 3, phase: "Hook", title: "The Farmer's Problem", mins: 1,
    cue: "Imagine you're a farmer in ancient India. You grew rice — more than your family can eat. But your clay pot broke last week, and you really need a new one. Simple, right? Just trade some rice for a pot…",
    expect: "Let the problem breathe — don't define money yet. Let them feel the setup.",
    Stage: () => (
      <CinematicSet preset="village">
        <Caption kicker="The puzzle that starts everything">A farmer has too much rice — but needs a pot</Caption>
        <Prop emoji="🌾" x={-360} y={352} size={38} />
        <div className="absolute bottom-[52px] left-[calc(50%-260px)] -translate-x-1/2">
          <CinemaKid {...ROLE.farmer} name="Rice Farmer" caption="has plenty of rice" hold="🍚" action="present" emotion="happy" enter="left" size={164} facing="right" />
        </div>
        <Say x={50} y={104} tail="left" delay={0.6}>My pot broke! I&apos;ll just trade some rice for a new clay pot 🏺… that should be easy.</Say>
      </CinematicSet>
    ),
  },
  {
    slide: 3, phase: "Hook", title: "…but the pot-maker doesn't need rice", mins: 1,
    cue: (<>Except — the pot-maker has plenty of pots, but she doesn&apos;t need rice right now. What she needs is <strong>cloth</strong>. So the farmer can&apos;t trade with her directly.</>),
    Stage: () => (
      <CinematicSet preset="market">
        <Caption>The pot-maker has pots — but wants cloth, not rice</Caption>
        <Duo
          left={{ ...ROLE.farmer, name: "Rice Farmer", hold: "🍚", want: "🏺", face: "think", act: "hold" }}
          right={{ ...ROLE.potter, name: "Pot-Maker", hold: "🏺", want: "🧵", face: "sad", act: "hold" }}
          verdict="x" />
        <Punch color="#ff9d80">She wants cloth 🧵 — not rice. No trade!</Punch>
      </CinematicSet>
    ),
  },
  {
    slide: 3, phase: "Hook", title: "…the cloth-maker wants a goat", mins: 0.5,
    cue: (<>So the farmer goes to the cloth-maker. But she doesn&apos;t want rice either — she wants a <strong>goat</strong>.</>),
    Stage: () => (
      <CinematicSet preset="market">
        <Caption>The cloth-maker wants a goat</Caption>
        <Chain links={[
          { ...ROLE.farmer, name: "Rice Farmer", hold: "🍚", want: "🏺" },
          { ...ROLE.potter, name: "Pot-Maker", hold: "🏺", want: "🧵" },
          { ...ROLE.weaver, name: "Cloth-Maker", hold: "🧵", want: "🐐" },
        ]} size={140} />
      </CinematicSet>
    ),
  },
  {
    slide: 3, phase: "Hook", title: "…the goat-farmer wants medicine", mins: 0.5,
    cue: (<>The goat-farmer? He only wants <strong>medicine</strong>. The chain keeps growing…</>),
    Stage: () => (
      <CinematicSet preset="market">
        <Caption>The goat-farmer only wants medicine</Caption>
        <Chain links={[
          { ...ROLE.farmer, name: "Rice Farmer", hold: "🍚", want: "🏺" },
          { ...ROLE.potter, name: "Pot-Maker", hold: "🏺", want: "🧵" },
          { ...ROLE.weaver, name: "Cloth-Maker", hold: "🧵", want: "🐐" },
          { ...ROLE.goatherd, name: "Goat-Farmer", hold: "🐐", want: "💊" },
        ]} size={120} />
      </CinematicSet>
    ),
  },
  {
    slide: 3, phase: "Hook", title: "…and the medicine-maker wants RICE!", mins: 1,
    cue: (<>And the medicine-maker needs — you guessed it — <strong>rice</strong>! The farmer has exactly what he needs… but the medicine-maker has medicine, not a pot. Everyone goes home frustrated. <strong>Nobody gets what they want.</strong></>),
    expect: 'Children feel the frustration. If someone shouts "just use money!" → "Hold that thought — that\'s exactly where we\'re going. But first, FEEL why it was needed."',
    Stage: () => (
      <CinematicSet preset="dusk">
        <Caption>↩ The medicine-maker wants rice — back to the farmer! 🔁</Caption>
        <Chain angry links={[
          { ...ROLE.farmer, name: "Rice Farmer", hold: "🍚", want: "🏺" },
          { ...ROLE.potter, name: "Pot-Maker", hold: "🏺", want: "🧵" },
          { ...ROLE.weaver, name: "Cloth-Maker", hold: "🧵", want: "🐐" },
          { ...ROLE.goatherd, name: "Goat-Farmer", hold: "🐐", want: "💊" },
          { ...ROLE.medic, name: "Medicine-Maker", hold: "💊", want: "🍚" },
        ]} size={110} />
        <Punch color="#ff8d6b">😤 Everybody is stuck. Nobody gets what they want.</Punch>
      </CinematicSet>
    ),
  },
  {
    slide: 3, phase: "Hook", title: "The Double Coincidence of Wants", mins: 1.5,
    cue: (<>This problem has a name: the <strong>Double Coincidence of Wants</strong>. For barter to work, both people must want exactly what the other has — at the exact same time. In a village of 10: manageable. In a city of 10,000: nearly impossible. And this is only Problem #1 — there are two more.</>),
    Stage: () => (
      <CinematicSet preset="studio">
        <Caption kicker="This puzzle has a name">The Double Coincidence of Wants</Caption>
        <Item emoji="❓" label="Trade directly?" x={-250} y={140} tone="#1e8f8f" delay={0.2} />
        <Item emoji="🔁" label="How many trades?" x={0} y={140} tone="#c75d3c" delay={0.35} />
        <Item emoji="💡" label="A simpler way?" x={250} y={140} tone="#f5b731" delay={0.5} />
        <Floor><CinemaKid {...ROLE.guide} action="think" emotion="think" enter="rise" size={150} /></Floor>
      </CinematicSet>
    ),
  },
  {
    slide: 4, phase: "Concept", title: "What Is Barter?", mins: 1,
    cue: "Barter is the direct exchange of goods or services — without money as a middleman. I have something you want, you have something I want, we swap.",
    expect: 'Ask: "Have you ever traded a snack or a sticker with a friend? Did you have to find someone who wanted exactly what you had?"',
    Stage: () => (
      <CinematicSet preset="market">
        <Caption kicker="The original trade">What is barter? We just swap.</Caption>
        <Duo
          left={{ ...ROLE.farmer, name: "I have rice", hold: "🍚", face: "happy", act: "present" }}
          right={{ ...ROLE.potter, name: "You have a pot", hold: "🏺", face: "happy", act: "present" }} />
        <Toss emoji="🍚" fromX={-150} toX={150} y={348} delay={0.7} />
        <Toss emoji="🏺" fromX={150} toX={-150} y={372} delay={0.7} />
        <Punch color="#7ee0a6">🤝 Trade one good directly for another — no money in the middle.</Punch>
      </CinematicSet>
    ),
  },
  {
    slide: 4, phase: "Concept", title: "India's Barter Heritage", mins: 1,
    cue: "Barter wasn't a primitive mistake — it ran entire civilisations. In Mughal India, spices traded for silk, silk for cotton, cotton for indigo. In rural India, communities traded grain for salt. Skilled craftsmen traded their work for food and shelter.",
    Stage: () => (
      <CinematicSet preset="dusk">
        <Caption>Barter ran entire civilisations</Caption>
        <Item emoji="🌶️" label="Grain ↔ spices ↔ cloth" x={-260} tone="#c75d3c" delay={0.15} />
        <Item emoji="🧂" label="Salt ↔ grain" x={0} tone="#1e8f8f" delay={0.3} />
        <Item emoji="🛠️" label="Craft ↔ food" x={260} tone="#f5b731" delay={0.45} />
        <Floor><CinemaKid {...ROLE.guide} action="present" emotion="happy" enter="rise" size={140} /></Floor>
      </CinematicSet>
    ),
  },
  {
    slide: 4, phase: "Concept", title: "The Core Requirement", mins: 1,
    cue: (<>For barter to work, THREE conditions must be met at once: (1) I have what you want, (2) you have what I want, (3) we agree on how much to exchange. Economists call this the <strong>double coincidence of wants</strong>.</>),
    Stage: () => (
      <CinematicSet preset="studio">
        <Caption kicker="All three must be true at once">For barter to work…</Caption>
        <Item emoji="🎁" n="1" label="I have what you want" x={-260} tone="#3f9d54" delay={0.15} />
        <Item emoji="🤲" n="2" label="You have what I want" x={0} tone="#3f9d54" delay={0.3} />
        <Item emoji="⚖️" n="3" label="We agree the amount" x={260} tone="#3f9d54" delay={0.45} />
        <Punch>All three at once = the Double Coincidence of Wants</Punch>
      </CinematicSet>
    ),
  },
  {
    slide: 5, phase: "Problem 1", title: "The Double Coincidence Problem", mins: 1,
    cue: "Both people must want exactly what the other has — at the exact same time. The chance of that lining up in a society of thousands? Very, very low.",
    Stage: () => (
      <CinematicSet preset="market">
        <Caption kicker="Barter problem #1">The Double Coincidence Problem</Caption>
        <Duo
          left={{ ...ROLE.fisher, name: "has fish", caption: "wants a pot", hold: "🐟", want: "🏺", face: "sad", act: "hold" }}
          right={{ ...ROLE.potter, name: "has a pot", caption: "wants cloth", hold: "🏺", want: "🧵", face: "sad", act: "hold" }}
          verdict="x" />
        <Punch color="#eadfff">Multiply this by thousands of people and goods…</Punch>
      </CinematicSet>
    ),
  },
  {
    slide: 5, phase: "Problem 1", title: "Why It Breaks Down at Scale", mins: 1.5,
    cue: "In a village of 10 people, barter is manageable. In a city of 10,000, it's nearly impossible. In a country of 1 billion, it's completely unworkable. Barter only works when communities are tiny.",
    Stage: () => (
      <CinematicSet preset="modern">
        <Caption>The bigger the society, the harder barter gets</Caption>
        {[
          { x: -280, crowd: 10, label: "Village of 10", v: "Manageable", c: "#2f9d57", busy: false },
          { x: 0, crowd: 40, label: "City of 10,000", v: "Nearly impossible", c: "#d99413", busy: true },
          { x: 280, crowd: 44, label: "1 billion", v: "Unworkable", c: "#c0392b", busy: true },
        ].map((g, i) => (
          <m.div key={i} className="absolute text-center" style={{ left: `calc(50% + ${g.x}px)`, top: 150, x: "-50%" }}
            initial={STILL.on ? false : { scale: 0, opacity: 0 }} animate={{ x: "-50%", scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 320, damping: 16, delay: i * 0.2 }}>
            <div className="grid h-[120px] w-[230px] place-items-center"><Crowd count={g.crowd} max={g.crowd} busy={g.busy} /></div>
            <div className="rounded-full bg-black/35 px-2.5 py-0.5 text-[13px] font-black text-white backdrop-blur-sm">{g.label}</div>
            <div className="mt-1 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-black uppercase text-white" style={{ background: g.c }}>{g.v}</div>
          </m.div>
        ))}
      </CinematicSet>
    ),
  },
  {
    slide: 5, phase: "Problem 1", title: "Modern Barter — It Still Exists!", mins: 1,
    cue: (<>Barter never fully disappeared. <strong>BartR India</strong> is an app where people trade services without cash — an accountant swaps tax advice for a doctor&apos;s consultation. But even digital barter hits the same old wall: both people must want each other&apos;s service at the same time.</>),
    Stage: () => (
      <CinematicSet preset="modern">
        <Caption kicker="Modern barter is real">An app called BartR India</Caption>
        <div className="absolute left-1/2 top-[140px] -translate-x-1/2 text-center">
          <span className="anim-hop text-[34px]">📱</span>
          <div className="anim-blinktag rounded-full bg-[var(--gold)] px-2.5 py-0.5 text-[11px] font-black text-[#2c1c14]">BartR India</div>
        </div>
        <Duo
          left={{ ...ROLE.acct, name: "Accountant", hold: "🧾", want: "🩺", face: "think", act: "hold" }}
          right={{ ...ROLE.doctor, name: "Doctor", hold: "🩺", want: "🧾", face: "think", act: "hold" }}
          verdict="x" />
        <Punch color="#ff9d80">…still the same wall — both must want each other&apos;s service now.</Punch>
      </CinematicSet>
    ),
  },
  {
    slide: 6, phase: "Problem 2", title: "Problem #2: Divisibility", mins: 1.5,
    cue: "Anita has a cow worth 100 kg of wheat. But she only needs 20 kg right now. How does she pay with her cow? She can't give you one-fifth of a cow — you can't cut a live animal into five fair pieces.",
    expect: 'If a student says "just give the whole cow and take more wheat" → "But do you take 100 kg and let 80 kg rot? That leads straight to Problem #3."',
    Stage: () => (
      <CinematicSet preset="village">
        <Caption kicker="Barter problem #2">You can&apos;t trade one-fifth of a cow</Caption>
        <Beat emoji="🔪" x={0} y={296} delay={0.5} />
        <Duo
          left={{ ...ROLE.salt, name: "Anita", caption: "1 cow = 100 kg wheat", hold: "🐄", face: "surprised", act: "hold" }}
          right={{ ...ROLE.farmer, name: "Buyer", caption: "needs only 20 kg", hold: "🌾", face: "think", act: "hold" }}
          verdict="x" />
        <Punch color="#eadfff">Many valuable things are indivisible.</Punch>
      </CinematicSet>
    ),
  },
  {
    slide: 6, phase: "Problem 3", title: "Problem #3: Storability", mins: 1.5,
    cue: "You're a fisherman. You catch 50 kg of fish today — valuable, everyone wants them. But what if nobody trades today? In two days your fish rot, and your entire wealth is worthless. Vegetables rot, grain gets eaten by insects. Most barter goods have a shelf life.",
    expect: "Ask what CAN be stored long-term without rotting — guide toward gold, salt, metals, grain. That's exactly why societies gravitated to durable things.",
    Stage: () => (
      <CinematicSet preset="dusk">
        <Caption kicker="Barter problem #3">Today&apos;s wealth can rot by next week</Caption>
        <div className="absolute left-1/2 top-[280px] -translate-x-1/2 text-center">
          <span className="anim-tick inline-block text-[34px]">⏳</span>
          <div className="anim-flash text-[12px] font-black text-white">in 2 days…</div>
        </div>
        <Duo
          left={{ ...ROLE.fisher, name: "Fisherman", caption: "50 kg of fish", hold: "🐟", face: "happy", act: "present" }}
          right={{ ...ROLE.fisher, name: "Same fisherman", caption: "fish rotted", hold: "🗑️", face: "sad", act: "hold" }} />
        <Punch color="#ff9d80">🥕 veggies rot · 🌾 grain eaten by insects</Punch>
      </CinematicSet>
    ),
  },
  {
    slide: 6, phase: "The Turn", title: "Society Needed a Solution", mins: 1,
    cue: (<>Every growing society in history independently discovered the same fix: they needed an agreed-upon <strong>medium of exchange</strong> — a third thing that everyone accepts. That solution is <strong>money</strong>.</>),
    Stage: () => (
      <CinematicSet preset="dusk">
        <Caption>Every society discovered the same answer</Caption>
        <Item emoji="❓" label="Coincidence" x={-280} y={132} tone="#1e8f8f" delay={0.15} />
        <Item emoji="✂️" label="Indivisible" x={-95} y={132} tone="#c75d3c" delay={0.3} />
        <Item emoji="🥕" label="Storability" x={95} y={132} tone="#3f9d54" delay={0.45} />
        <div className="absolute left-[calc(50%+285px)] top-[140px] -translate-x-1/2"><Coin emoji="🪙" size={66} /></div>
        <Floor><CinemaKid {...ROLE.guide} action="cheer" emotion="surprised" want="💡" enter="rise" size={140} /></Floor>
        <Punch>A third thing everyone accepts: MONEY</Punch>
      </CinematicSet>
    ),
  },
  {
    slide: 7, phase: "Invention", title: "Phase 1: Commodity Money", mins: 1.5,
    cue: (<>Who invented money? Nobody, entirely. It emerged from communities trying things and finding what worked. In ancient India, <strong>cowrie shells</strong> became money — durable, uniform, beautiful. Salt was so valued that the word &quot;salary&quot; comes from &quot;sal.&quot; Grain, cloth and metal pieces were used too. Not a ruler&apos;s decree — it emerged from trade itself.</>),
    Stage: () => (
      <CinematicSet preset="dusk">
        <Caption kicker="Not a king's decree — a community's solution">Phase 1 — Commodity Money</Caption>
        <Item emoji="🐚" label="Cowrie shells" x={-250} tone="#1e8f8f" delay={0.15} />
        <Item emoji="🧂" label="Salt → 'salary'" x={0} tone="#f5b731" delay={0.3} />
        <Item emoji="🌾" label="Grain · cloth · metal" x={250} tone="#3f9d54" delay={0.45} />
        <Floor><CinemaKid {...ROLE.weaver} action="present" emotion="happy" hold="🐚" enter="rise" size={140} /></Floor>
      </CinematicSet>
    ),
  },
  {
    slide: 7, phase: "Invention", title: "Phase 2: Metal Coins", mins: 1.5,
    cue: (<>Then came metal — copper, silver, gold. Metals were ideal: durable (they don&apos;t rot), divisible (cut or weighed), rare enough to be valuable, and recognisable by weight and purity. By 321 BCE, the Maurya Empire used standardised <strong>punch-marked silver coins</strong> — stamped to show they&apos;d been verified.</>),
    Stage: () => (
      <CinematicSet preset="dusk">
        <Caption kicker="Phase 2 — Metal Coins">Copper · silver · gold</Caption>
        <div className="absolute left-[calc(50%-150px)] top-[200px] -translate-x-1/2"><Coin emoji="🥈" size={64} /></div>
        <BulletCard title="Why metal won" items={["Durable", "Divisible", "Rare", "Recognisable"]} side="right" y={150} />
        <div className="absolute bottom-[52px] left-[calc(50%-150px)] -translate-x-1/2"><CinemaKid {...ROLE.goatherd} action="cheer" emotion="happy" hold="🪙" enter="rise" size={150} /></div>
        <Punch>Maurya punch-marked silver coins · 321 BCE</Punch>
      </CinematicSet>
    ),
  },
  {
    slide: 7, phase: "Invention", title: "Phase 3: The Key Insight", mins: 1.5,
    cue: (<>Here&apos;s the heart of the class: <strong>money works because we all agree it works</strong>. A ₹100 note is just paper — what makes it worth ₹100 is the shared agreement of 1.4 billion people. The moment that trust breaks — in a hyperinflation or a crisis — money stops working. Not because the paper changed, but because the trust did.</>),
    expect: 'This idea is genuinely mind-expanding — give it space. If a child asks "can the government make money worthless?" — yes, and sometimes they do. That\'s a deep, important observation.',
    Stage: () => (
      <CinematicSet preset="night">
        <Caption kicker="Phase 3 — the key insight">Money works because of TRUST</Caption>
        <m.div className="absolute left-1/2 top-[150px] anim-glow rounded-2xl bg-[#fff7e0] px-5 py-3 font-display text-[30px] font-black text-[#a8472a] shadow-pop"
          style={{ x: "-50%" }} initial={STILL.on ? false : { scale: 0 }} animate={{ x: "-50%", scale: 1 }} transition={{ type: "spring", stiffness: 320, damping: 14, delay: 0.4 }}>₹100</m.div>
        <Floor gap={20}>
          <CinemaKid {...ROLE.farmer} action="present" emotion="happy" want="💵" enter="pop" size={116} delay={0.1} />
          <CinemaKid {...ROLE.potter} action="present" emotion="happy" want="💵" enter="pop" size={116} delay={0.25} />
          <CinemaKid {...ROLE.medic} action="present" emotion="happy" want="💵" enter="pop" size={116} delay={0.4} facing="left" />
          <CinemaKid {...ROLE.salt} action="present" emotion="happy" want="💵" enter="pop" size={116} delay={0.55} facing="left" />
        </Floor>
        <Punch>The most successful shared fiction ever invented.</Punch>
      </CinematicSet>
    ),
  },
  {
    slide: 8, phase: "Activity", title: "The Barter Simulation", mins: 1,
    cue: "We're going to do this for real. Each of you is assigned a 'good' you produce. Your job: get what you ACTUALLY need — through barter only. Ready?",
    note: "This is the class's most important moment. Let the frustration build — don't rescue them too quickly.",
    Stage: () => (
      <CinematicSet preset="market">
        <Caption kicker="Activity time!">The Barter Simulation</Caption>
        <Floor gap={14}>
          <CinemaKid {...ROLE.farmer} name="Rice" hold="🍚" action="hold" emotion="happy" enter="pop" size={112} delay={0.1} />
          <CinemaKid {...ROLE.potter} name="Pottery" hold="🏺" action="hold" emotion="happy" enter="pop" size={112} delay={0.22} />
          <CinemaKid {...ROLE.weaver} name="Cloth" hold="🧵" action="hold" emotion="happy" enter="pop" size={112} delay={0.34} />
          <CinemaKid {...ROLE.fisher} name="Fish" hold="🐟" action="hold" emotion="happy" enter="pop" size={112} delay={0.46} />
          <CinemaKid {...ROLE.salt} name="Salt" hold="🧂" action="hold" emotion="happy" enter="pop" size={112} delay={0.58} />
        </Floor>
        <Punch>Get what you actually need — through barter only.</Punch>
      </CinematicSet>
    ),
  },
  {
    slide: 8, phase: "Activity", title: "Round 1 — Direct Barter Only", mins: 3,
    cue: (<>Round 1: You have <strong>RICE</strong>. You need a <strong>HAIRCUT</strong>. Find someone who will trade — direct barter only, no chains. You have 3 minutes. Go! (Use the timer.)</>),
    expect: "Few or no hands will go up. That chaos is correct — it's exactly what ancient traders discovered, every single day, for centuries.",
    Stage: () => (
      <CinematicSet preset="studio">
        <div className="absolute left-1/2 top-1/2 w-[600px] -translate-x-1/2 -translate-y-1/2">
          <Round no="1" title="Round 1 — Direct barter only (3 minutes)" have={{ e: "🍚", t: "Rice" }} need={{ e: "💇", t: "A haircut" }}
            rule="Rule: you can only trade if the other person wants exactly what you have, right now. No multi-step chains!">
            <Timer seconds={180} />
          </Round>
        </div>
      </CinematicSet>
    ),
  },
  {
    slide: 8, phase: "Activity", title: "Round 2 — It Gets Harder", mins: 2,
    cue: (<>Round 2: Now you have <strong>POTTERY</strong> and you need <strong>MEDICINE</strong>. But the medicine-maker doesn&apos;t want pottery. Now what do you do?</>),
    Stage: () => (
      <CinematicSet preset="market">
        <Caption kicker="Round 2">The mismatch deepens</Caption>
        <Duo
          left={{ ...ROLE.potter, name: "You · pottery", hold: "🏺", face: "think", act: "hold" }}
          right={{ ...ROLE.medic, name: "Medicine-Maker", hold: "💊", face: "sad", act: "hold" }}
          verdict="x" />
        <Punch color="#ff9d80">The medicine-maker doesn&apos;t want pottery.</Punch>
      </CinematicSet>
    ),
  },
  {
    slide: 8, phase: "Activity", title: "Round 3 — One Gold Coin Appears", mins: 2,
    cue: (<>Now I introduce one small change: a single <strong>gold coin</strong> exists in this economy, and everyone agrees it&apos;s worth whatever you need it to be. Trade again — and watch how quickly everything works.</>),
    Stage: () => (
      <CinematicSet preset="market">
        <Caption kicker="Round 3">Introduce one gold coin</Caption>
        <div className="absolute left-1/2 top-[128px] -translate-x-1/2"><Coin emoji="🪙" size={58} /></div>
        <Floor gap={28}>
          <CinemaKid {...ROLE.potter} name="sell pottery" hold="🪙" action="cheer" emotion="happy" enter="pop" size={120} delay={0.1} />
          <CinemaKid {...ROLE.medic} name="buy medicine" hold="🪙" action="cheer" emotion="happy" enter="pop" size={120} delay={0.3} />
          <CinemaKid {...ROLE.salt} name="get a haircut" hold="🪙" action="cheer" emotion="happy" enter="pop" size={120} delay={0.5} facing="left" />
        </Floor>
        <Punch color="#7ee0a6">Watch how fast trades work once one accepted thing exists.</Punch>
      </CinematicSet>
    ),
  },
  {
    slide: 8, phase: "Activity", title: "Debrief — What Did the Coin Do?", mins: 1.5,
    cue: "What happened? What exactly did the coin do that made everything easier? What three problems did it solve?",
    note: 'Do NOT say money "makes life better." Present it as the solution to a technical economic problem — the value judgement is theirs.',
    Stage: () => (
      <CinematicSet preset="studio">
        <Caption kicker="Debrief">The coin solved all three at once</Caption>
        <Item emoji="❓" label="No more matching" x={-260} tone="#1e8f8f" delay={0.15} />
        <Item emoji="✂️" label="Divides easily" x={0} tone="#c75d3c" delay={0.3} />
        <Item emoji="🥕" label="Stores value" x={260} tone="#f5b731" delay={0.45} />
        <Floor><CinemaKid {...ROLE.guide} action="cheer" emotion="happy" hold="🪙" enter="rise" size={140} /></Floor>
      </CinematicSet>
    ),
  },
  {
    slide: 9, phase: "India", title: "Mughal Trade Routes", mins: 1.5,
    cue: "Spice merchants from Kerala traded pepper for silk from Bengal traders. Indigo from Rajasthan went to European buyers in exchange for silver. These complex, multi-step barters eventually broke down — and that pushed India toward standardised coinage.",
    Stage: () => (
      <CinematicSet preset="dusk">
        <Caption kicker="Then and now">Mughal Trade Routes</Caption>
        <Chain ok links={[
          { ...ROLE.farmer, name: "Kerala pepper", hold: "🌶️" },
          { ...ROLE.weaver, name: "Bengal silk", hold: "🧵" },
          { ...ROLE.salt, name: "Rajasthan indigo", hold: "🟦" },
          { ...ROLE.acct, name: "European silver", hold: "🪙" },
        ]} size={118} />
        <Punch color="#ff9d80">Multi-step barter broke down → standardised coinage.</Punch>
      </CinematicSet>
    ),
  },
  {
    slide: 9, phase: "India", title: "Salt-for-Grain in Rural India", mins: 1.5,
    cue: "Even in the 20th century, tribal communities in parts of Odisha, Jharkhand and Chhattisgarh traded grain for salt during harvest seasons. The British salt tax disrupted these systems — one reason Gandhi chose salt for the Dandi March.",
    Stage: () => (
      <CinematicSet preset="village">
        <Caption>Salt ↔ Grain in Rural India</Caption>
        <Sign x={0} y={296}>Odisha · Jharkhand · Chhattisgarh</Sign>
        <Duo
          left={{ ...ROLE.farmer, name: "Harvest grain", hold: "🌾", face: "happy", act: "present" }}
          right={{ ...ROLE.salt, name: "Salt", hold: "🧂", face: "happy", act: "present" }} />
        <Toss emoji="🌾" fromX={-150} toX={150} y={348} delay={0.7} />
        <Toss emoji="🧂" fromX={150} toX={-150} y={372} delay={0.7} />
        <Punch color="#eadfff">Salt tax → one reason Gandhi chose the Dandi March.</Punch>
      </CinematicSet>
    ),
  },
  {
    slide: 9, phase: "India", title: "Modern Barter: BartR India", mins: 1,
    cue: "Today, BartR India is an app where skills are exchanged — yoga lessons for graphic design, legal advice for web development. But even this hits the same old wall: both parties must want each other's skill right now.",
    Stage: () => (
      <CinematicSet preset="modern">
        <Caption kicker="Barter, in the 2020s">Skills for skills</Caption>
        <Item emoji="🧘" label="Yoga ↔ Design" x={-160} tone="#1e8f8f" delay={0.15} />
        <Item emoji="⚖️" label="Legal ↔ Web dev" x={160} tone="#f5b731" delay={0.3} />
        <Floor><CinemaKid {...ROLE.acct} action="hold" emotion="think" hold="📱" enter="rise" size={140} /></Floor>
        <Punch color="#ff9d80">Same wall: both must want each other&apos;s skill now.</Punch>
      </CinematicSet>
    ),
  },
  {
    slide: 10, phase: "Debate", title: "Did Barter Ever Work?", mins: 1,
    cue: 'A student says: "Barter sounds simpler than money — why did we abandon it?" Make the best possible case. Three teams: BARTER, MONEY, and BOTH. 90 seconds prep, 60 seconds each, 30-second rebuttal.',
    note: 'The question is genuinely open. Reward intellectual honesty, not the "right" answer — defending barter is valuable critical thinking.',
    Stage: () => (
      <CinematicSet preset="studio">
        <Caption kicker="The big debate">“Barter sounds simpler — why did we abandon it?”</Caption>
        <Floor gap={70}>
          <CinemaKid {...ROLE.farmer} name="Team BARTER" hold="🤝" action="hips" emotion="happy" enter="pop" size={132} delay={0.1} />
          <CinemaKid {...ROLE.acct} name="Team MONEY" hold="💰" action="present" emotion="happy" enter="pop" size={132} delay={0.3} />
          <CinemaKid {...ROLE.guide} name="Team BOTH" want="🤔" action="think" emotion="think" enter="pop" size={132} delay={0.5} facing="left" />
        </Floor>
        <Punch color="#eadfff">90s prep · 60s each · 30s rebuttal</Punch>
      </CinematicSet>
    ),
  },
  {
    slide: 10, phase: "Debate", title: "Team BARTER", mins: 1.5,
    cue: "Team BARTER, make your case: it's simple, it gives you something real, and it can't be printed out of thin air.",
    Stage: () => (
      <CinematicSet preset="studio">
        <Caption kicker="Team BARTER">Make the case for barter</Caption>
        <div className="absolute bottom-[52px] left-[calc(50%-260px)] -translate-x-1/2"><CinemaKid {...ROLE.farmer} hold="🤝" action="present" emotion="happy" enter="left" size={160} facing="right" /></div>
        <Say x={70} y={86} tone="gold" tail="left" delay={0.4}>“Simple — no banks, coins, or government.”</Say>
        <Say x={120} y={170} tone="gold" tail="left" delay={0.7}>“You get something real, not paper.”</Say>
        <Say x={70} y={254} tone="gold" tail="left" delay={1.0}>“Can&apos;t be inflated or printed from thin air.”</Say>
      </CinematicSet>
    ),
  },
  {
    slide: 10, phase: "Debate", title: "Team MONEY", mins: 1.5,
    cue: "Team MONEY, your rebuttal: money solves all three barter problems in one invention — and it lets value travel across time and space.",
    Stage: () => (
      <CinematicSet preset="studio">
        <Caption kicker="Team MONEY">The rebuttal</Caption>
        <div className="absolute bottom-[52px] left-[calc(50%+260px)] -translate-x-1/2"><CinemaKid {...ROLE.acct} hold="💰" action="present" emotion="happy" enter="right" size={160} facing="left" /></div>
        <Say x={-70} y={86} tail="right" delay={0.4}>“Solves all three barter problems in one.”</Say>
        <Say x={-120} y={170} tail="right" delay={0.7}>“Save it, transport it, divide it exactly.”</Say>
        <Say x={-70} y={254} tail="right" delay={1.0}>“Trade across cities, countries, centuries.”</Say>
      </CinematicSet>
    ),
  },
  {
    slide: 10, phase: "Debate", title: "Team BOTH", mins: 1.5,
    cue: "Team BOTH: maybe it isn't either/or. Barter still exists, money grew out of barter, and in a crisis barter comes right back.",
    Stage: () => (
      <CinematicSet preset="studio">
        <Caption kicker="Team BOTH">Maybe it isn&apos;t either/or</Caption>
        <div className="absolute bottom-[52px] left-[calc(50%-260px)] -translate-x-1/2"><CinemaKid {...ROLE.guide} want="🤔" action="think" emotion="think" enter="left" size={160} facing="right" /></div>
        <Say x={70} y={86} tail="left" delay={0.4}>“Barter still exists in gift economies.”</Say>
        <Say x={120} y={170} tail="left" delay={0.7}>“Money evolved FROM barter — refined.”</Say>
        <Say x={70} y={254} tail="left" delay={1.0}>“In a crisis, barter returns — COVID swaps.”</Say>
      </CinematicSet>
    ),
  },
  {
    slide: 11, phase: "Maths", title: "Problem 1: The Farmer's Pot", mins: 1.5,
    cue: "Raju has rice. He needs a pot. The pot-maker wants cloth, the cloth-maker wants fish, the fish-seller wants rice. How many trades does Raju need? Let students work it out, then reveal.",
    Stage: () => (
      <CinematicSet preset="studio">
        <div className="absolute bottom-[40px] left-[calc(50%-330px)] -translate-x-1/2"><CinemaKid {...ROLE.farmer} name="Raju" want="🧮" action="think" emotion="think" enter="left" size={140} facing="right" /></div>
        <div className="absolute left-[calc(50%+70px)] top-1/2 w-[520px] -translate-x-1/2 -translate-y-1/2">
          <Maths title="🧮 Problem 1 — The Farmer's Pot"
            q="Raju has rice and needs a pot. The pot-maker wants cloth. The cloth-maker wants fish. The fish-seller wants rice. How many trades does Raju need?"
            joiner="→" links={[{ e: "🍚", t: "Rice" }, { e: "🐟", t: "Fish" }, { e: "🧵", t: "Cloth" }, { e: "🏺", t: "Pot" }]}
            answer={<>Answer: <b>3 trades!</b> Rice → Fish → Cloth → Pot. With money: just <b>1 trade.</b></>} />
        </div>
      </CinematicSet>
    ),
  },
  {
    slide: 11, phase: "Maths", title: "Problem 2: The Salt Equation", mins: 1.5,
    cue: "In a village market: 5 kg of salt trades for 2 kg of wheat; 2 kg of wheat for 1 kg of daal; 1 kg of daal for 10 eggs. How many eggs is 5 kg of salt worth? Then imagine doing this across 100 different goods…",
    Stage: () => (
      <CinematicSet preset="studio">
        <div className="absolute bottom-[40px] left-[calc(50%-330px)] -translate-x-1/2"><CinemaKid {...ROLE.salt} name="Market trader" want="🥚" action="think" emotion="think" enter="left" size={140} facing="right" /></div>
        <div className="absolute left-[calc(50%+70px)] top-1/2 w-[520px] -translate-x-1/2 -translate-y-1/2">
          <Maths title="🧮 Problem 2 — The Salt Equation"
            q="5 kg salt = 2 kg wheat. 2 kg wheat = 1 kg daal. 1 kg daal = 10 eggs. So how many eggs is 5 kg of salt worth?"
            joiner="=" links={[{ e: "🧂", t: "5kg salt" }, { e: "🌾", t: "2kg wheat" }, { e: "🫘", t: "1kg daal" }, { e: "🥚", t: "10 eggs" }]}
            answer={<>Answer: <b>10 eggs!</b> Now try this across 100 different goods… that&apos;s the headache money removes.</>} />
        </div>
      </CinematicSet>
    ),
  },
  {
    slide: 12, phase: "Recap", title: "What We Learned Today", mins: 1.5,
    cue: "Let's pull it together: barter, the three problems, the invention of money, and India's 2,500-year monetary story.",
    Stage: () => (
      <CinematicSet preset="dusk">
        <Caption kicker="What we learned today">The whole journey</Caption>
        <Item emoji="🤝" n="01" label="Barter" x={-300} tone="#f5b731" delay={0.1} />
        <Item emoji="⚠️" n="02" label="3 Problems" x={-100} tone="#c75d3c" delay={0.25} />
        <Item emoji="💡" n="03" label="The Invention" x={100} tone="#1e8f8f" delay={0.4} />
        <Item emoji="🇮🇳" n="04" label="India's Story" x={300} tone="#8d3b6c" delay={0.55} />
        <Floor><CinemaKid {...ROLE.guide} action="present" emotion="happy" hold="📚" enter="rise" size={140} /></Floor>
      </CinematicSet>
    ),
  },
  {
    slide: 13, phase: "Close", title: "Exit Ticket", mins: 2,
    cue: "Before you go, answer one of these in your own words. Take three minutes.",
    Stage: () => (
      <CinematicSet preset="studio">
        <Caption kicker="Exit ticket">Answer one — in your own words</Caption>
        <div className="absolute bottom-[40px] left-[calc(50%-330px)] -translate-x-1/2"><CinemaKid {...ROLE.farmer} want="📝" action="think" emotion="think" enter="left" size={150} facing="right" /></div>
        <Say x={90} y={92} tail="left" delay={0.4}>1 · Why can&apos;t the farmer trade rice for a haircut without money?</Say>
        <Say x={130} y={176} tail="left" delay={0.7}>2 · Name the three barter problems + one India example each.</Say>
        <Say x={90} y={260} tail="left" delay={1.0}>3 · Why did communities invent money — by a ruler&apos;s order?</Say>
      </CinematicSet>
    ),
  },
  {
    slide: 13, phase: "Close", title: "Homework", mins: 1,
    cue: "This week's homework — bring it back next class.",
    Stage: () => (
      <CinematicSet preset="village">
        <Caption kicker="Homework — this week">Two things to bring back</Caption>
        <Item emoji="🗣️" label="Ask an adult: a moneyless trade" x={-180} tone="#1e8f8f" delay={0.15} />
        <Item emoji="✏️" label="Draw the Farmer's Pot comic" x={180} tone="#f5b731" delay={0.3} />
        <Floor><CinemaKid {...ROLE.potter} action="present" emotion="happy" hold="✏️" enter="rise" size={140} /></Floor>
      </CinematicSet>
    ),
  },
  {
    slide: 13, phase: "Close", title: "Family Challenge", mins: 1,
    cue: "And tonight's family challenge — have fun with it, and report back next class!",
    Stage: () => (
      <CinematicSet preset="dusk">
        <Confetti />
        <Caption kicker="Family challenge">Try to barter at dinner tonight</Caption>
        <Floor gap={36}>
          <CinemaKid {...ROLE.farmer} action="present" emotion="happy" hold="🍽️" enter="left" size={134} facing="right" />
          <CinemaKid {...ROLE.guide} action="wave" emotion="happy" enter="pop" size={134} delay={0.2} />
          <CinemaKid {...ROLE.potter} action="present" emotion="happy" hold="🍰" enter="right" size={134} facing="left" />
        </Floor>
        <Punch>Great work today — see you next class! 🎉</Punch>
      </CinematicSet>
    ),
  },
];

"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";
import type { Scene } from "./types";
import Character, { type CharacterProps } from "@/components/characters/Character";
import { Motes, BlinkTag, Title, Note, Coin, SpeechBubble, SwapArrows, CheckMark, CrossMark, Banner, Pointer } from "@/components/characters/FX";
import { MascotCards, NumCards, Round, Timer, Maths, QList } from "@/components/scenes/Templates";
import { EraCard, TimelineStrip, FactRows, FamilyCard, StatRow, TrunkObject } from "@/components/scenes/Templates2";

const R: Record<string, Partial<CharacterProps>> = {
  guide: { tunic: "#d99413", hair: "#2b2b2b", hairStyle: "short", skin: "#e0a878" },
  trader: { tunic: "#1e8f8f", hair: "#3a2516", hairStyle: "short", skin: "#d49a6a" },
  maurya: { tunic: "#a8472a", hair: "#241a12", hairStyle: "cap", skin: "#c98a5b" },
  king: { tunic: "#8d3b6c", hair: "#1b1b1b", hairStyle: "topknot", skin: "#d49a6a" },
  brit: { tunic: "#34507a", hair: "#5a3220", hairStyle: "short", skin: "#f2c79b" },
  banker: { tunic: "#1e8f8f", hair: "#2b2b2b", hairStyle: "bun", skin: "#e7b187" },
  modern: { tunic: "#4f63c4", hair: "#241a12", hairStyle: "spike", skin: "#d49a6a" },
  shop: { tunic: "#c75d3c", hair: "#2b2b2b", hairStyle: "cap", skin: "#c98a5b" },
  pro: { tunic: "#8d3b6c", hair: "#2b2b2b", hairStyle: "bun", skin: "#e7b187" },
  farmer: { tunic: "#3f9d54", hair: "#3a2417", hairStyle: "short", skin: "#b87b48" },
  elder: { tunic: "#6b5b73", hair: "#cfcfcf", hairStyle: "short", skin: "#e7b187" },
};

const ERAS8 = [
  { e: "🐚", t: "Cowrie" }, { e: "🪙", t: "Punch-Marked" }, { e: "👑", t: "Mughal Gold" }, { e: "🇬🇧", t: "British Rupee" },
  { e: "🏛️", t: "RBI Founded" }, { e: "🏦", t: "Nationalisation" }, { e: "🚫", t: "Demonetisation" }, { e: "📱", t: "UPI Launch" },
];

function Stage({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center text-center">
      <Motes n={9} />
      <div className="relative z-10 flex w-full flex-col items-center justify-center gap-3">{children}</div>
    </div>
  );
}
function Confetti() {
  const colors = ["#f5b731", "#c75d3c", "#1e8f8f", "#8d3b6c", "#3f9d54", "#ffe27a"];
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {Array.from({ length: 28 }).map((_, i) => (
        <m.span key={i} className="absolute block rounded-[2px]"
          style={{ left: `${(i * 37) % 100}%`, top: "-6%", width: 7, height: 11, background: colors[i % colors.length] }}
          initial={{ y: "-10%", rotate: 0, opacity: 1 }} animate={{ y: "120%", rotate: 360, opacity: [1, 1, 0] }}
          transition={{ duration: 2 + (i % 5) * 0.3, delay: (i % 6) * 0.1, repeat: Infinity, ease: "easeIn" }} />
      ))}
    </div>
  );
}

export const SCENES: Scene[] = [
  /* ===== SLIDE 1 ===== */
  {
    slide: 1, phase: "Open", title: "The Journey of Money in India", mins: 0.5,
    cue: "Today we travel 2,500 years — from cowrie shells all the way to UPI. Ready to time-travel through India's money?",
    Stage: () => (
      <Stage>
        <BlinkTag>Module 1 · Class 2</BlinkTag>
        <Title size={42}>The Journey of<br />Money in India</Title>
        <div className="mt-1 flex items-end justify-center gap-3">
          <Character {...R.guide} gesture="wave" emotion="happy" size={120} facing="right" />
          <Coin emoji="🪙" size={78} />
          <Character {...R.modern} gesture="present" hold="📱" emotion="happy" size={120} facing="left" />
        </div>
        <Note>From cowrie shells to UPI — 2,500 years of India&apos;s monetary story</Note>
        <div className="anim-flash font-display text-[16px] font-black">Ages 6–14 · 45–60 Minutes · 1:1 &amp; Group ✨</div>
      </Stage>
    ),
  },
  /* ===== SLIDE 2 ===== */
  {
    slide: 2, phase: "Overview", title: "What We Learn Today", mins: 1,
    cue: "Here's our journey: the 8 eras in order, why the British rupee appeared, the drama of demonetisation, and the UPI revolution.",
    Stage: () => (
      <Stage>
        <div className="flex items-end gap-3">
          <Character {...R.guide} gesture="present" emotion="happy" size={96} />
          <div className="mb-6"><Pointer label="our journey!" dir="right" /></div>
        </div>
        <MascotCards cols={4} cards={[
          { ic: "🧭", tone: "gold", h: "8 Eras", p: "India's monetary history from cowrie shells to digital payments — in order." },
          { ic: "🇬🇧", tone: "clay", h: "The British Rupee", p: "Why the British introduced the rupee and what it replaced." },
          { ic: "🚫", tone: "berry", h: "Demonetisation", p: "2016: one of the boldest monetary decisions in modern history." },
          { ic: "📱", tone: "teal", h: "UPI Revolution", p: "How India became the world's largest real-time payments economy." },
        ]} />
      </Stage>
    ),
  },
  /* ===== SLIDE 3 — Hook: Mystery Trunk (7 scenes) ===== */
  {
    slide: 3, phase: "Hook", title: "A Mystery Bag of Money", mins: 1.5,
    cue: "Imagine you open an old trunk in your grandmother's house. Inside you find five things — each was once 'real money' in India. Some lasted centuries. One became worthless overnight.",
    Stage: () => (
      <Stage>
        <BlinkTag>🤔 A Mystery Bag of Money</BlinkTag>
        <Title size={26}>An old trunk in grandmother&apos;s house…</Title>
        <div className="mt-2 flex items-center justify-center gap-4">
          <Character {...R.modern} emotion="surprised" gesture="point" size={140} facing="right" />
          <SpeechBubble delay={0.5}>Whoa — five different kinds of money in one trunk! 🧰 A shell, a coin, two notes, and a QR code…</SpeechBubble>
        </div>
        <Note>Each was accepted, trusted, and used to buy things — in its own time.</Note>
      </Stage>
    ),
  },
  {
    slide: 3, phase: "Hook", title: "Object 1 — A Cowrie Shell", mins: 1,
    cue: "Object 1: a small white cowrie shell — perfectly smooth. India's earliest money.",
    Stage: () => (
      <Stage>
        <Title size={24}>Object 1 — A Cowrie Shell</Title>
        <div className="flex items-end justify-center gap-6">
          <Character {...R.trader} gesture="present" emotion="happy" size={120} facing="right" />
          <TrunkObject emoji="🐚" label="Cowrie Shell" era="India's earliest money" verdict="gone" />
        </div>
      </Stage>
    ),
  },
  {
    slide: 3, phase: "Hook", title: "Object 2 — A Punch-Marked Coin", mins: 1,
    cue: "Object 2: a silver coin with strange punch-marks — no numbers, just symbols.",
    Stage: () => (
      <Stage>
        <Title size={24}>Object 2 — A Silver Punch-Marked Coin</Title>
        <div className="flex items-end justify-center gap-6">
          <Character {...R.maurya} gesture="present" emotion="happy" size={120} facing="right" />
          <TrunkObject emoji="🪙" label="Punch-Marked Coin" era="symbols, not numbers" verdict="gone" />
        </div>
      </Stage>
    ),
  },
  {
    slide: 3, phase: "Hook", title: "Object 3 — A 1940 Rupee Note", mins: 1,
    cue: "Object 3: a crisp British Indian rupee note from 1940 — an interesting edge case.",
    Stage: () => (
      <Stage>
        <Title size={24}>Object 3 — A British Indian Rupee Note (1940)</Title>
        <div className="flex items-end justify-center gap-6">
          <Character {...R.brit} gesture="present" emotion="think" size={120} facing="right" />
          <TrunkObject emoji="💵" label="₹1 Note · 1940" era="British India" verdict="edge" />
        </div>
      </Stage>
    ),
  },
  {
    slide: 3, phase: "Hook", title: "Object 4 — A 2015 ₹500 Note", mins: 1,
    cue: "Object 4: a crumpled ₹500 note from 2015.",
    Stage: () => (
      <Stage>
        <Title size={24}>Object 4 — A ₹500 Note (2015)</Title>
        <div className="flex items-end justify-center gap-6">
          <Character {...R.pro} gesture="present" emotion="surprised" size={120} facing="right" />
          <TrunkObject emoji="💶" label="₹500 Note · 2015" era="became worthless overnight" verdict="gone" />
        </div>
      </Stage>
    ),
  },
  {
    slide: 3, phase: "Hook", title: "Object 5 — A UPI QR Code", mins: 1,
    cue: "Object 5: a printed UPI QR code on a slip of paper.",
    Stage: () => (
      <Stage>
        <Title size={24}>Object 5 — A UPI QR Code</Title>
        <div className="flex items-end justify-center gap-6">
          <Character {...R.modern} gesture="point" emotion="happy" size={120} facing="right" />
          <TrunkObject emoji="📱" label="UPI QR Code" era="today's money" verdict="works" />
        </div>
      </Stage>
    ),
  },
  {
    slide: 3, phase: "Hook", title: "Which Still Works Today?", mins: 1.5,
    cue: "Which of these five would a shopkeeper accept today? Which were once valid — accepted by millions — but no longer work? What made each valid in its time, and why did they stop?",
    Stage: () => (
      <Stage>
        <div className="flex items-end gap-3">
          <Character {...R.guide} emotion="think" want="❓" size={92} />
          <div className="grid max-w-2xl grid-cols-3 gap-2">
            {["Which of these would still be accepted as payment today?", "Why did India keep changing its form of money?", "What made people trust each form of money in its time?"].map((q, i) => (
              <m.div key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 440, damping: 13, delay: i * 0.12 }}
                className="rounded-2xl border border-white/15 bg-white/10 p-2.5 text-left backdrop-blur">
                <div className="anim-glow mb-1 grid h-7 w-7 place-items-center rounded-full bg-[var(--gold)] font-display text-[16px] font-black text-[#2c1c14]">?</div>
                <p className="text-[12px] font-bold text-[#eadfff]">{q}</p>
              </m.div>
            ))}
          </div>
        </div>
        <Banner color="#ffd98a">Only the ₹500 note &amp; UPI QR code still work today</Banner>
      </Stage>
    ),
  },
  /* ===== SLIDE 4 — Eras 1–3 ===== */
  {
    slide: 4, phase: "Eras 1–3", title: "Era 1 — Cowrie Shells", mins: 1.5,
    cue: "Era 1: Cowrie Shells, around 2000 BCE. India's earliest trade ran on cowrie shells — durable, uniform, portable, and scarce (they came from the Maldives). They appear in Sanskrit texts as a unit of value.",
    Stage: () => (
      <Stage>
        <TimelineStrip items={ERAS8} upto={1} />
        <div className="flex items-end justify-center gap-5">
          <Character {...R.trader} gesture="present" hold="🐚" emotion="happy" size={120} facing="right" />
          <EraCard emoji="🐚" title="Era 1 · Cowrie Shells" years="2000 BCE – 500 BCE" tone="teal"
            points={["India's first widely-used currency, sourced from the Maldives.", "Durable, uniform, portable — and scarce.", "Used across South Asia and even parts of Africa.", "Appears in Sanskrit texts as a unit of value."]} />
        </div>
      </Stage>
    ),
  },
  {
    slide: 4, phase: "Eras 1–3", title: "Era 2 — Punch-Marked Coins", mins: 1.5,
    cue: "Era 2: Punch-Marked Coins, 600–300 BCE. As trade grew, shells weren't enough. Silver pieces stamped with symbols circulated. The Maurya Empire — of Chanakya and the Arthashastra — standardised them in 321 BCE. India's first government-backed currency.",
    Stage: () => (
      <Stage>
        <TimelineStrip items={ERAS8} upto={2} />
        <div className="flex items-end justify-center gap-5">
          <Character {...R.maurya} gesture="present" hold="🪙" emotion="happy" size={120} facing="right" />
          <EraCard emoji="🪙" title="Era 2 · Punch-Marked Coins" years="600 – 300 BCE" tone="gold"
            points={["Silver pieces hammered with symbols by merchants and kings.", "Maurya Empire standardised them (321 BCE).", "India's first true metallic, government-backed currency.", "Different marks = different issuers."]} />
        </div>
      </Stage>
    ),
  },
  {
    slide: 4, phase: "Eras 1–3", title: "Era 3 — Mughal Gold", mins: 1.5,
    cue: "Era 3: Mughal Gold, 1526–1857. Akbar the Great reformed India's money completely — the gold mohur and the silver rupiyah, from Sanskrit 'rūpya', meaning silver. One of the most trusted currencies in Asia.",
    Stage: () => (
      <Stage>
        <TimelineStrip items={ERAS8} upto={3} />
        <div className="flex items-end justify-center gap-5">
          <Character {...R.king} gesture="present" hold="👑" emotion="happy" size={120} facing="right" />
          <EraCard emoji="👑" title="Era 3 · Mughal Gold" years="1526 – 1857" tone="berry"
            points={["Akbar introduced the gold mohur and silver rupiyah.", "'Rupiyah' = 1 silver coin (Sanskrit rūpya = silver).", "Akbar's reforms created one of Asia's most trusted currencies.", "International merchants accepted it — Mughal power guaranteed quality."]} />
        </div>
      </Stage>
    ),
  },
  /* ===== SLIDE 5 — Eras 4–6 ===== */
  {
    slide: 5, phase: "Eras 4–6", title: "Era 4 — British Rupee", mins: 1.5,
    cue: "Era 4: British Rupee, 1857 onwards. Paper money enters India's story. The East India Company introduced paper notes in 1770; the Crown standardised the rupee in 1861. By 1900 the rupee was pegged to the British pound — policy decided in London.",
    Stage: () => (
      <Stage>
        <TimelineStrip items={ERAS8} upto={4} />
        <div className="flex items-end justify-center gap-5">
          <Character {...R.brit} gesture="present" hold="💷" emotion="think" size={120} facing="right" />
          <EraCard emoji="🇬🇧" title="Era 4 · British Rupee" years="1857 – 1947" tone="clay"
            points={["East India Company introduced paper notes in 1770.", "British Crown standardised the rupee in 1861.", "Paper backed by government promise was now money.", "Salt tax tied to the rupee — cash farming replaced barter."]} />
        </div>
      </Stage>
    ),
  },
  {
    slide: 5, phase: "Eras 4–6", title: "Era 5 — RBI & Republic", mins: 1.5,
    cue: "Era 5: RBI and Republic, 1935–1990. India got its own central bank in 1935. In 1969, Indira Gandhi nationalised 14 private banks in a single night to bring banking to all Indians. SBI became the flagship — today 500 million customers.",
    Stage: () => (
      <Stage>
        <TimelineStrip items={ERAS8} upto={6} />
        <div className="flex items-end justify-center gap-5">
          <Character {...R.banker} gesture="present" hold="🏛️" emotion="happy" size={120} facing="right" />
          <EraCard emoji="🏛️" title="Era 5 · RBI & Republic" years="1935 – 1990" tone="teal"
            points={["Reserve Bank of India founded in 1935.", "1969: Bank Nationalisation — 14 private banks taken over.", "Goal: bring banking to rural India (SBI flagship).", "The rupee became India's own — no longer tied to the pound."]} />
        </div>
      </Stage>
    ),
  },
  {
    slide: 5, phase: "Eras 4–6", title: "Era 6 — Liberalisation (1991)", mins: 1.5,
    cue: "Era 6: Liberalisation, 1991. India opened its economy. Foreign investment flowed in, ATMs appeared, credit cards spread. Money became more visible, more accessible — and more complex.",
    Stage: () => (
      <Stage>
        <TimelineStrip items={ERAS8} upto={6} />
        <div className="flex items-end justify-center gap-5">
          <Character {...R.pro} gesture="present" hold="💳" emotion="happy" size={120} facing="right" />
          <EraCard emoji="💸" title="Era 6 · Liberalisation" years="1991" tone="gold"
            points={["India opened its economy in 1991.", "Foreign investment flowed in.", "ATMs appeared; credit cards expanded.", "Money became more visible, accessible — and more complex."]} />
        </div>
      </Stage>
    ),
  },
  /* ===== SLIDE 6 — Eras 7–8 + Global ===== */
  {
    slide: 6, phase: "Eras 7–8", title: "Era 7 — Demonetisation (2016)", mins: 2,
    cue: "Era 7: Demonetisation, 8 November 2016. At 8pm, PM Modi announced ₹500 and ₹1000 notes — 86% of all cash — were invalid from midnight. 50 days to exchange. Queues everywhere, ATMs ran dry. And accidentally, it created the UPI era.",
    Stage: () => (
      <Stage>
        <TimelineStrip items={ERAS8} upto={7} />
        <div className="flex items-end justify-center gap-5">
          <Character {...R.shop} gesture="hips" emotion="surprised" size={120} facing="right" />
          <EraCard emoji="🚫" title="Era 7 · Demonetisation" years="8 Nov 2016" tone="berry"
            points={["₹500 & ₹1000 notes — 86% of all cash — invalid from midnight.", "Goal: eliminate black money and fake currency.", "50-day window; cash queues; ATMs ran dry.", "Accidentally triggered a massive digital payment shift."]} />
        </div>
      </Stage>
    ),
  },
  {
    slide: 6, phase: "Eras 7–8", title: "Era 8 — UPI Revolution", mins: 2,
    cue: "Era 8: UPI Revolution. NPCI launched UPI in April 2016. By 2023, India processed more real-time digital payments than any country on earth — more than China, the USA, and the UK combined. PhonePe, Google Pay, Paytm all run on it — for free.",
    Stage: () => (
      <Stage>
        <TimelineStrip items={ERAS8} upto={8} />
        <div className="flex items-end justify-center gap-5">
          <Character {...R.modern} gesture="present" hold="📱" emotion="happy" size={120} facing="right" />
          <EraCard emoji="📱" title="Era 8 · UPI Revolution" years="2016 – Now" tone="teal"
            points={["NPCI launched UPI in April 2016.", "By 2023: more real-time payments than China + USA + UK combined.", "PhonePe, Google Pay, Paytm: ₹200+ lakh crore yearly.", "Zero-cost payment infrastructure."]} />
        </div>
      </Stage>
    ),
  },
  {
    slide: 6, phase: "Eras 7–8", title: "India's Global Leadership", mins: 1.5,
    cue: "India's UPI is now going global — Singapore, the UAE and Nepal accept it, and G20 countries are studying India's model. The country that once used cowrie shells now runs the world's most advanced payment system.",
    Stage: () => (
      <Stage>
        <BlinkTag>🌏 India's Global Leadership</BlinkTag>
        <Title size={24}>From cowrie shells → the world&apos;s most advanced payments</Title>
        <div className="flex items-end justify-center gap-3">
          <Character {...R.trader} gesture="hold" hold="🐚" emotion="happy" size={96} facing="right" />
          <SwapArrows label="2,500 years" />
          <Character {...R.modern} gesture="present" hold="📱" emotion="happy" size={96} facing="left" />
        </div>
        <MascotCards cols={2} cards={[
          { ic: "🤝", tone: "gold", h: "Adopted abroad", p: "Singapore, UAE and Nepal accept UPI." },
          { ic: "🌐", tone: "teal", h: "Studied worldwide", p: "G20 countries are studying India's model." },
        ]} />
      </Stage>
    ),
  },
  /* ===== SLIDE 7 — Build Your Timeline (4 scenes) ===== */
  {
    slide: 7, phase: "Activity", title: "Activity — Build Your Timeline", mins: 1.5,
    cue: "Activity! Take a blank piece of paper and draw a long horizontal line — your India Money Timeline. Mark 8 equally-spaced positions.",
    note: "The timeline activity is about synthesis, not memorisation. Placing eras in order AND naming turning points shows real understanding.",
    Stage: () => (
      <Stage>
        <BlinkTag>🎮 Activity: Build Your India Money Timeline</BlinkTag>
        <div className="flex items-end justify-center gap-4">
          <Character {...R.guide} gesture="point" emotion="happy" size={120} facing="right" />
          <Round no="1" title="Step 1 — Draw your timeline">
            <p className="mt-1 text-[13px] font-bold text-[#4d3a30]">Draw a long horizontal line on paper. Mark <b>8 equally-spaced positions</b> — one for each era.</p>
          </Round>
        </div>
      </Stage>
    ),
  },
  {
    slide: 7, phase: "Activity", title: "Step 2 — Place 8 Eras in Order", mins: 3,
    cue: "Step 2: without looking at notes, place these 8 in order — Cowrie Shells, Punch-Marked Coins, Mughal Gold, British Rupee, RBI Founded, Bank Nationalisation, Demonetisation, UPI Launch. 8 minutes. Go!",
    expect: "Common errors: placing Bank Nationalisation before RBI (RBI 1935, nationalisation 1969); confusing demonetisation and UPI timing (UPI launched April 2016, before demonetisation in November 2016).",
    Stage: () => (
      <Stage>
        <Title size={22}>Step 2 — Place all 8 eras in order</Title>
        <TimelineStrip items={ERAS8} />
        <Round no="2" title="From memory — in order">
          <p className="mt-1 text-[12.5px] font-bold text-[#4d3a30]">Cowrie Shells → Punch-Marked Coins → Mughal Gold → British Rupee → RBI Founded → Bank Nationalisation → Demonetisation → UPI Launch. <b>8 minutes.</b></p>
        </Round>
      </Stage>
    ),
  },
  {
    slide: 7, phase: "Activity", title: "Step 3 — Add One Fact Each", mins: 2,
    cue: "Step 3: for each era, add one key fact — who used it, what made it special, why it changed.",
    Stage: () => (
      <Stage>
        <div className="flex items-end justify-center gap-4">
          <Character {...R.guide} gesture="present" emotion="happy" size={110} facing="right" />
          <Round no="3" title="Step 3 — Add one fact to each era">
            <p className="mt-1 text-[13px] font-bold text-[#4d3a30]">For each of the 8 eras, write <b>one</b> key fact: <i>who used it · what made it special · why it changed.</i></p>
          </Round>
        </div>
      </Stage>
    ),
  },
  {
    slide: 7, phase: "Activity", title: "Step 4 — The Biggest Turning Point", mins: 1.5,
    cue: "Step 4: circle the ONE turning point you think changed India's money story the most. 90 seconds to decide, then explain your choice.",
    Stage: () => (
      <Stage>
        <Title size={24}>Step 4 — Circle the ONE biggest turning point</Title>
        <div className="flex items-end justify-center gap-4">
          <Character {...R.modern} gesture="point" emotion="think" want="⭐" size={120} facing="right" />
          <Round no="4" title="Pick your turning point">
            <p className="mt-1 text-[13px] font-bold text-[#4d3a30]">90 seconds to decide, then explain it to the group.</p>
            <div className="mt-2 rounded-xl border border-[#bfe0c8] bg-[#e7f3ea] px-3 py-2 text-[12.5px] font-bold text-[#236b43]">⭐ Success = 6+ eras correctly placed AND one turning point explained in your own words.</div>
          </Round>
        </div>
      </Stage>
    ),
  },
  /* ===== SLIDE 8 — By the Numbers (2 scenes) ===== */
  {
    slide: 8, phase: "Numbers", title: "Demonetisation — By the Numbers (1)", mins: 1.5,
    cue: "Demonetisation by the numbers. 86% of all cash invalidated overnight — most Indians suddenly had no valid money. ₹15.44 lakh crore in notes withdrawn — the largest currency recall in human history. 50 days to exchange — queues for hours.",
    Stage: () => (
      <Stage>
        <BlinkTag>🚫 Demonetisation 2016 — By the Numbers</BlinkTag>
        <FactRows rows={[
          { fact: "86% of all cash invalidated overnight", meaning: "Most Indians suddenly had no valid money in their wallets." },
          { fact: "₹15.44 lakh crore of notes withdrawn", meaning: "The largest currency recall in human history." },
          { fact: "50 days to exchange old notes", meaning: "Queues stretched for hours outside banks across India." },
        ]} />
      </Stage>
    ),
  },
  {
    slide: 8, phase: "Numbers", title: "Demonetisation — By the Numbers (2)", mins: 1.5,
    cue: "And: digital transactions jumped 300% in 30 days — millions used UPI for the first time out of necessity. New ₹500 and ₹2000 notes were introduced — the pink ₹2000 note became a collector's item.",
    Stage: () => (
      <Stage>
        <FactRows rows={[
          { fact: "Digital transactions jumped 300% in 30 days", meaning: "Millions used UPI for the first time out of necessity." },
          { fact: "New ₹500 and ₹2000 notes introduced", meaning: "The pink ₹2000 note became a collector's item." },
        ]} />
        <div className="flex items-end justify-center gap-3">
          <Character {...R.modern} gesture="cheer" emotion="happy" size={104} />
          <Banner color="#7ee0a6">+300% digital — by accident, India went cashless</Banner>
        </div>
      </Stage>
    ),
  },
  /* ===== SLIDE 9 — Three Families (4 scenes) ===== */
  {
    slide: 9, phase: "Story", title: "The Moment Everything Changed", mins: 1,
    cue: "8 November 2016, 8pm. PM Modi speaks to the nation. By midnight, the most common notes in India are worthless. Here's what happened to three different families the next morning.",
    Stage: () => (
      <Stage>
        <BlinkTag>📺 Real India Story — 8 Nov 2016, 8:00 PM</BlinkTag>
        <Title size={24}>By midnight, the most common notes were worthless</Title>
        <div className="flex items-end justify-center gap-4">
          <Character {...R.shop} emotion="surprised" gesture="hips" size={110} />
          <Character {...R.pro} emotion="think" gesture="hold" hold="📱" size={110} />
          <Character {...R.farmer} emotion="sad" gesture="idle" size={110} />
        </div>
        <Note>Three families · the next morning →</Note>
      </Stage>
    ),
  },
  {
    slide: 9, phase: "Story", title: "The Kirana Store Owner", mins: 1.5,
    cue: "The kirana store owner — cash dependent. ₹12,000 in his drawer, all old notes. Customers with new notes: zero. He closes shop for three days, then opens a PhonePe account just to survive.",
    Stage: () => (
      <Stage>
        <div className="flex items-end justify-center gap-5">
          <Character {...R.shop} gesture="hold" hold="📱" emotion="think" size={130} facing="right" />
          <FamilyCard emoji="🏪" who="The Kirana Store Owner" tag="Cash dependent" tone="clay"
            lines={<>₹12,000 in his drawer — all old notes. Customers with new notes: zero. He closes shop for three days, then opens a <b>PhonePe</b> account to survive.</>} />
        </div>
      </Stage>
    ),
  },
  {
    slide: 9, phase: "Story", title: "The Salaried Professional", mins: 1.5,
    cue: "The salaried professional — bank dependent. Her salary arrives safely in her account. She queues at the ATM for two hours, starts using UPI for groceries, and never really goes back to cash.",
    Stage: () => (
      <Stage>
        <div className="flex items-end justify-center gap-5">
          <Character {...R.pro} gesture="present" hold="📱" emotion="happy" size={130} facing="right" />
          <FamilyCard emoji="👩‍💼" who="The Salaried Professional" tag="Bank dependent" tone="teal"
            lines={<>Salary arrives safely in her account. Queues at the ATM for 2 hours. Starts using <b>UPI</b> for groceries — and never really goes back to cash.</>} />
        </div>
      </Stage>
    ),
  },
  {
    slide: 9, phase: "Story", title: "The Rural Farmer", mins: 1.5,
    cue: "The rural farmer — most affected. He used cash for everything; the nearest bank was 20km away. He couldn't sell his harvest because buyers had no valid cash. One of the hardest-hit groups in the entire event.",
    Stage: () => (
      <Stage>
        <div className="flex items-end justify-center gap-5">
          <Character {...R.farmer} gesture="idle" emotion="sad" size={130} facing="right" />
          <FamilyCard emoji="🏡" who="The Rural Farmer" tag="Most affected" tone="berry"
            lines={<>Used cash for everything. Nearest bank: 20km away. Couldn&apos;t sell his harvest — buyers had no valid cash. One of the <b>hardest-hit</b> groups in the entire event.</>} />
        </div>
      </Stage>
    ),
  },
  /* ===== SLIDE 10 — Timeline Maths (2 scenes) ===== */
  {
    slide: 10, phase: "Maths", title: "Numbers from India's Money History (1)", mins: 1.5,
    cue: "Some numbers from India's money history: 2,500+ years from cowrie shells to UPI. RBI founded in 1935 — 91 years old and still setting India's interest rates. ₹200 lakh crore in UPI transactions a year — more than any other country's real-time payments.",
    Stage: () => (
      <Stage>
        <BlinkTag>🧮 Timeline Maths</BlinkTag>
        <StatRow stats={[
          { value: 2500, suffix: "+", label: "Years of history", sub: "From cowrie shells to UPI", tone: "clay" },
          { value: 1935, display: "1935", label: "RBI founded", sub: "91 years old — still sets interest rates", tone: "teal" },
          { value: 0, display: "₹200 Lakh Cr", label: "UPI a year (2023)", sub: "More than any country's real-time payments", tone: "berry" },
        ]} />
      </Stage>
    ),
  },
  {
    slide: 10, phase: "Maths", title: "Numbers from India's Money History (2)", mins: 1.5,
    cue: "And: 86% of cash invalidated overnight in 2016 — the world's largest demonetisation. 8 distinct monetary eras, each solving a problem the previous one couldn't. And India ranks #1 in real-time payments — ahead of China, USA, UK and EU combined.",
    Stage: () => (
      <Stage>
        <StatRow stats={[
          { value: 86, suffix: "%", label: "Cash invalidated (2016)", sub: "World's largest demonetisation", tone: "clay" },
          { value: 8, label: "Distinct money eras", sub: "Each solved a new problem", tone: "gold" },
          { value: 0, display: "#1", label: "Global rank", sub: "Real-time payments — ahead of China, USA, UK, EU", tone: "teal" },
        ]} />
        <div className="flex items-end justify-center gap-3">
          <Character {...R.modern} gesture="cheer" emotion="happy" size={104} />
          <Banner color="#ffd98a">From cowrie shells → world #1 in digital payments</Banner>
        </div>
      </Stage>
    ),
  },
  /* ===== SLIDE 11 — Debate (4 scenes) ===== */
  {
    slide: 11, phase: "Debate", title: "Was Demonetisation a Good Idea?", mins: 1,
    cue: "You've seen the data. Now make your case: was demonetisation a smart economic decision or a costly mistake? Three teams — YES, NO, and IT'S COMPLICATED. 90 seconds prep, 60 seconds each, 30-second rebuttal.",
    note: "Genuinely contested — professional economists disagree. Present the strongest arguments on all sides; do not signal which is correct.",
    Stage: () => (
      <Stage>
        <BlinkTag>🔥 The Big Debate</BlinkTag>
        <Title size={24}>Was demonetisation a good idea?</Title>
        <div className="flex items-end justify-center gap-5">
          <Character {...R.modern} name="Team YES 👍" gesture="cheer" emotion="happy" size={118} />
          <Character {...R.farmer} name="Team NO 👎" gesture="hips" emotion="angry" size={118} />
          <Character {...R.guide} name="Team IT'S COMPLICATED 🤔" gesture="think" emotion="think" size={118} />
        </div>
        <Note color="#eadfff">90s prep · 60s each · 30s rebuttal</Note>
      </Stage>
    ),
  },
  {
    slide: 11, phase: "Debate", title: "Team YES 👍", mins: 1.5,
    cue: "Team YES: it pushed India digital — UPI adoption jumped 300%. It reduced fake currency. And it forced the cash economy into the formal banking system.",
    Stage: () => (
      <Stage>
        <div className="flex items-end gap-3">
          <Character {...R.modern} name="Team YES 👍" gesture="present" emotion="happy" size={120} facing="right" />
          <div className="space-y-2">
            {["“Pushed India digital — UPI adoption jumped 300%.”", "“Reduced fake currency circulation.”", "“Forced the cash economy to join the formal banking system.”"].map((q, i) => (
              <SpeechBubble key={i} delay={0.2 + i * 0.25} tone="gold">{q}</SpeechBubble>
            ))}
          </div>
        </div>
      </Stage>
    ),
  },
  {
    slide: 11, phase: "Debate", title: "Team NO 👎", mins: 1.5,
    cue: "Team NO: it hurt daily-wage workers and rural communities hardest. Most black money was NOT held in cash — so the goal failed. And the cost was massive economic disruption for millions.",
    Stage: () => (
      <Stage>
        <div className="flex items-end gap-3">
          <div className="space-y-2">
            {["“Hurt daily-wage workers and rural communities hardest.”", "“Most black money was NOT held in cash — so the goal failed.”", "“Cost: massive economic disruption for millions.”"].map((q, i) => (
              <SpeechBubble key={i} delay={0.2 + i * 0.25}>{q}</SpeechBubble>
            ))}
          </div>
          <Character {...R.farmer} name="Team NO 👎" gesture="hips" emotion="angry" size={120} facing="left" />
        </div>
      </Stage>
    ),
  },
  {
    slide: 11, phase: "Debate", title: "Team IT'S COMPLICATED 🤔", mins: 1.5,
    cue: "Team IT'S COMPLICATED: the short-term pain was real, but the digital gains were lasting. Historians need ten more years of data to judge it properly. The hardest decisions in economics rarely have clean answers.",
    Stage: () => (
      <Stage>
        <div className="flex items-end gap-3">
          <Character {...R.guide} name="Team IT'S COMPLICATED 🤔" gesture="think" emotion="think" size={120} facing="right" />
          <div className="space-y-2">
            {["“Short-term pain was real, but digital gains were lasting.”", "“Historians need 10 more years of data to judge it properly.”", "“The hardest decisions in economics rarely have clean answers.”"].map((q, i) => (
              <SpeechBubble key={i} delay={0.2 + i * 0.25}>{q}</SpeechBubble>
            ))}
          </div>
        </div>
      </Stage>
    ),
  },
  /* ===== SLIDE 12 — Recap ===== */
  {
    slide: 12, phase: "Recap", title: "What We Learned Today", mins: 1.5,
    cue: "Let's pull it together: the 8 eras in order, where the rupee came from, the drama of demonetisation, and India's UPI leadership.",
    Stage: () => (
      <Stage>
        <div className="flex items-end gap-3">
          <Character {...R.guide} gesture="present" emotion="happy" size={96} />
          <Title size={24}>What We Learned Today</Title>
        </div>
        <NumCards cards={[
          { n: "01", h: "8 ERAS", p: "Cowries → punch-marked coins → Mughal gold → British rupee → RBI → Nationalisation → Demonetisation → UPI." },
          { n: "02", h: "THE RUPEE", p: "'Rupee' comes from Sanskrit for silver — roots in Akbar's empire, standardised by the British." },
          { n: "03", h: "DEMONETISATION", p: "8 Nov 2016: 86% of cash invalidated. By accident, India went digital." },
          { n: "04", h: "UPI LEADERSHIP", p: "India now processes more real-time payments than any country on earth." },
        ]} />
      </Stage>
    ),
  },
  /* ===== SLIDE 13 — Close (3 scenes) ===== */
  {
    slide: 13, phase: "Close", title: "Exit Ticket", mins: 2,
    cue: "Before you go, answer one of these in your own words.",
    Stage: () => (
      <Stage>
        <div className="flex items-end gap-3">
          <Character {...R.modern} gesture="point" emotion="think" want="📝" size={96} />
          <BlinkTag>📝 Exit Ticket</BlinkTag>
        </div>
        <QList items={[
          { n: "1", p: "Name at least 6 of the 8 monetary eras in order — extra credit for all 8." },
          { n: "2", p: "One key difference between how money worked in the Mughal era versus today?" },
          { n: "3", p: "Why do you think India went digital so quickly after demonetisation?" },
        ]} />
      </Stage>
    ),
  },
  {
    slide: 13, phase: "Close", title: "Homework", mins: 1,
    cue: "This week's homework — bring it back next class.",
    Stage: () => (
      <Stage>
        <div className="flex items-end gap-3">
          <Character {...R.guide} gesture="present" emotion="happy" hold="✏️" size={96} />
          <BlinkTag>📚 Homework — this week</BlinkTag>
        </div>
        <QList items={[
          { n: "📝", p: "Build your own India Money Timeline — draw or write it; add illustrations or emojis for each era." },
          { n: "👨‍👩‍👧", p: "Ask your family: 'Did our family experience demonetisation? What was it like?' Write down the story." },
        ]} />
      </Stage>
    ),
  },
  {
    slide: 13, phase: "Close", title: "Family Challenge", mins: 1,
    cue: "And the family challenge: ask an elder what money was like when they were young — what coins they used, whether they queued at a bank in 2016. Bring their story back to class!",
    Stage: () => (
      <Stage>
        <Confetti />
        <BlinkTag>🌟 Family Challenge</BlinkTag>
        <Title size={24}>Ask an elder: what was money like when you were young?</Title>
        <div className="flex items-end justify-center gap-3">
          <Character {...R.modern} gesture="wave" emotion="happy" size={112} facing="right" />
          <Character {...R.elder} gesture="present" hold="🪙" emotion="happy" size={112} facing="left" />
        </div>
        <m.div initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 320, damping: 20, delay: 0.3 }}
          className="mx-auto max-w-xl rounded-2xl bg-[var(--paper)] p-3 text-[#2c1c14] shadow-pop">
          <p className="text-[13px] font-bold leading-relaxed text-[#4d3a30]">What coins did they use? Did they queue at a bank in 2016? Bring their story back to class.</p>
        </m.div>
        <Banner color="#ffd98a">Great work today — see you next class! 🎉</Banner>
      </Stage>
    ),
  },
];

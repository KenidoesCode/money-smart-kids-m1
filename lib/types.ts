import type { ReactNode } from "react";

export type Scene = {
  /** 1–13, maps to the storyboard slide */
  slide: number;
  /** short phase label shown in the teacher panel */
  phase: string;
  /** scene title */
  title: string;
  /** suggested teacher minutes for this beat */
  mins: number;
  /** what the teacher says/does (from the facilitation script) */
  cue: ReactNode;
  /** optional "expected response" callout (from the script) */
  expect?: ReactNode;
  /** optional facilitator note (from the script) */
  note?: ReactNode;
  /** the animated stage for this beat */
  Stage: () => ReactNode;
};

export const SLIDE_TITLES: Record<number, string> = {
  1: "Title",
  2: "What We Learn Today",
  3: "The Puzzle (Hook)",
  4: "What Is Barter?",
  5: "Problem #1: Double Coincidence",
  6: "Problems #2 & #3",
  7: "The Invention Moment",
  8: "Barter Simulation",
  9: "India's Barter Heritage",
  10: "The Big Debate",
  11: "Let's Do the Maths",
  12: "What We Learned",
  13: "Exit · Homework · Family",
};

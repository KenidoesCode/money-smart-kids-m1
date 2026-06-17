import type { Scene } from "./types";
import { SCENES as C1 } from "./scenes";
import { SCENES as C2 } from "./scenesC2";

export type ClassDef = {
  id: string;
  label: string;
  module: string;
  title: string;
  slideCount: number;
  slideTitles: Record<number, string>;
  scenes: Scene[];
};

export const CLASSES: ClassDef[] = [
  {
    id: "m1c1",
    label: "C1",
    module: "Module 1 · Class 1",
    title: "Barter, Trade & Why Money Was Invented",
    slideCount: 13,
    slideTitles: {
      1: "Title", 2: "What We Learn Today", 3: "The Puzzle (Hook)", 4: "What Is Barter?",
      5: "Problem #1: Double Coincidence", 6: "Problems #2 & #3", 7: "The Invention Moment",
      8: "Barter Simulation", 9: "India's Barter Heritage", 10: "The Big Debate",
      11: "Let's Do the Maths", 12: "What We Learned", 13: "Exit · Homework · Family",
    },
    scenes: C1,
  },
  {
    id: "m1c2",
    label: "C2",
    module: "Module 1 · Class 2",
    title: "The Journey of Money in India",
    slideCount: 13,
    slideTitles: {
      1: "Title", 2: "What We Learn Today", 3: "Mystery Trunk (Hook)", 4: "Eras 1–3: Ancient India",
      5: "Eras 4–6: Colonial & Modern", 6: "Eras 7–8: Demonetisation & UPI", 7: "Build Your Timeline",
      8: "Demonetisation by the Numbers", 9: "Real India Story", 10: "Timeline Maths",
      11: "The Big Debate", 12: "What We Learned", 13: "Exit · Homework · Family",
    },
    scenes: C2,
  },
];

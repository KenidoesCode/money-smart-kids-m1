import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        stage1: "var(--stage-1)",
        stage2: "var(--stage-2)",
        gold: "var(--gold)",
        goldDeep: "var(--gold-deep)",
        clay: "var(--clay)",
        clayDeep: "var(--clay-deep)",
        teal: "var(--teal)",
        berry: "var(--berry)",
        leaf: "var(--leaf)",
        paper: "var(--paper)",
        ink: "var(--ink)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        pop: "0 10px 30px -12px rgba(20,8,40,.55)",
      },
    },
  },
  plugins: [],
};
export default config;

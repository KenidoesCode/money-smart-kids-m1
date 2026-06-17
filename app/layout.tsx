import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

/** Self-hosted display face — zero external requests, fast first paint. */
const display = localFont({
  src: [
    { path: "./fonts/Fraunces-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/Fraunces-700.woff2", weight: "700", style: "normal" },
    { path: "./fonts/Fraunces-900.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-display",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

/** Self-hosted body face. */
const body = localFont({
  src: [
    { path: "./fonts/Nunito-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Nunito-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/Nunito-700.woff2", weight: "700", style: "normal" },
    { path: "./fonts/Nunito-800.woff2", weight: "800", style: "normal" },
    { path: "./fonts/Nunito-900.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-body",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  title: "Money Smart Kids India · M1 · C1 — Barter, Trade & Why Money Was Invented",
  description:
    "A teacher-paced animated lesson. Step through each scene with Next Scene. Module 1, Class 1: Barter, Trade & Why Money Was Invented. Ages 6–14.",
};

export const viewport: Viewport = {
  themeColor: "#1d1140",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}

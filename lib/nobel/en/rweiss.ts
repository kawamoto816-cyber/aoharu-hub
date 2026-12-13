import type { NobelEn } from "./types";

// ライナー・ワイスの英語版。日本語のページ（laureates/rweiss.ts）の訳。新しい事実は足していない。

export const RWEISS_EN: NobelEn = {
  tagline:
    "A physicist who conceived a laser detector for gravitational waves. As a teenager he earned pocket money fixing radios.",
  data: [
    ["Born", "29 September 1932, Berlin, Germany"],
    ["Died", "25 August 2025, Cambridge, Massachusetts, United States"],
    ["Prize", "Nobel Prize in Physics 2017 (one half of the prize)"],
    ["Affiliation at the time", "LIGO/VIRGO Collaboration and MIT (United States)"],
    ["Education", "1962 doctorate, MIT"],
    ["Career", "Tufts University; Princeton; MIT"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "When massive objects accelerate, ripples called “gravitational waves” spread through spacetime. But these ripples are tiny and hard to detect.",
    },
    {
      title: "How he thought about it",
      body: "In the mid-1970s Weiss designed a laser-based gravitational-wave detector (an interferometer). Thorne with theory and Barish by leading the project brought the US detector LIGO to completion. LIGO can measure changes thousands of times smaller than an atomic nucleus.",
    },
    {
      title: "How it was confirmed",
      body: "On 14 September 2015 LIGO first detected gravitational waves from two colliding black holes, which had traveled 1.3 billion years to reach Earth. The Nobel Foundation’s announcement says this promises a revolution in astrophysics.",
    },
  ],
  stories: [
    {
      title: "Fixing radios",
      body: "He built radio transmitters and amplifiers from used parts and earned pocket money fixing radios.",
    },
    {
      title: "A school radio station",
      body: "He built the transmitter for his school’s ham radio station and a sound system for the gym.",
    },
    {
      title: "Restoring speakers",
      body: "He got speakers from a movie theater damaged by fire, carried them home on the subway with a friend, and restored them.",
    },
  ],
  impact: {
    lead: "Observing gravitational waves opened a new way to see the universe. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Interferometer design",
        value: "Mid-1970s",
        note: "He designed a laser-based gravitational-wave detector.",
      },
      {
        label: "First detection",
        value: "14 September 2015",
        note: "Gravitational waves from two colliding black holes were first detected.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

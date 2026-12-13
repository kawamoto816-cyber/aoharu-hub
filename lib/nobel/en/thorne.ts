import type { NobelEn } from "./types";

// キップ・ソーンの英語版。日本語のページ（laureates/thorne.ts）の訳。新しい事実は足していない。

export const THORNE_EN: NobelEn = {
  tagline:
    "A physicist whose gravitational-wave theory supported the LIGO project. At eight he drew a scale model of the solar system on the sidewalk.",
  data: [
    ["Born", "1 June 1940, Logan, Utah, United States"],
    ["Prize", "Nobel Prize in Physics 2017 (one quarter each with Barish)"],
    ["Affiliation at the time", "California Institute of Technology (United States)"],
    ["Education", "Caltech; 1965 doctorate, Princeton University"],
    ["Career", "From 1966 California Institute of Technology"],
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
      title: "A sidewalk solar system",
      body: "At eight he drew a scale model of the solar system on the sidewalk: the Sun about 4.5 feet across, Earth half an inch, Pluto about 3 miles away.",
    },
    {
      title: "One book",
      body: "Reading Gamow’s “One, Two, Three… Infinity” three times convinced him to become a physicist.",
    },
    {
      title: "Saxophone and clarinet",
      body: "He played saxophone and clarinet in a high-school dance band.",
    },
  ],
  impact: {
    lead: "Observing gravitational waves opened a new way to see the universe. Only what is stated in the sources is listed here.",
    items: [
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

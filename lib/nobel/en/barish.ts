import type { NobelEn } from "./types";

// バリー・バリッシュの英語版。日本語のページ（laureates/barish.ts）の訳。新しい事実は足していない。

export const BARISH_EN: NobelEn = {
  tagline:
    "A physicist who led the LIGO project to completion. As a child he wanted to be a novelist.",
  data: [
    ["Born", "27 January 1936, Omaha, Nebraska, United States"],
    ["Prize", "Nobel Prize in Physics 2017 (one quarter each with Thorne)"],
    ["Affiliation at the time", "California Institute of Technology (United States)"],
    ["Education", "1962 doctorate, University of California, Berkeley"],
    ["Career", "From 1963 California Institute of Technology"],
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
      title: "Wanting to be a novelist",
      body: "He loved reading, and when asked what he wanted to be, he said a novelist.",
    },
    {
      title: "Sports",
      body: "After school he played football, basketball and tennis, and was on his high-school tennis team for three years.",
    },
    {
      title: "Finding physics",
      body: "His first physics course at university made him love physics.",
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

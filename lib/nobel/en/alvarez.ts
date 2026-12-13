import type { NobelEn } from "./types";

// ルイス・アルバレの英語版。日本語のページ（laureates/alvarez.ts）の訳。新しい事実は足していない。

export const ALVAREZ_EN: NobelEn = {
  tagline:
    "An American physicist who built a large bubble chamber using liquid hydrogen and a way of examining huge numbers of photographs by computer, discovering one new particle after another.",
  data: [
    ["Born", "13 June 1911, San Francisco, United States"],
    ["Died", "1 September 1988"],
    ["Prize", "Nobel Prize in Physics 1968 (sole laureate)"],
    [
      "Affiliation at the time",
      "University of California, Berkeley (United States)",
    ],
    [
      "Education",
      "1932: graduated from the University of Chicago; 1936: doctorate",
    ],
    [
      "Career",
      "From 1936: Radiation Laboratory, University of California; later Professor",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In Wilson’s cloud chamber and Glaser’s bubble chamber, a charged particle leaves a track behind it. How could many more particles be studied?",
    },
    {
      title: "How he thought about it",
      body: "In the late 1950s Alvarez greatly developed the bubble chamber using liquid hydrogen. Millions of photographs were taken by the bubble chambers every year.",
    },
    {
      title: "How it was confirmed",
      body: "He created new methods for measuring large amounts of data and examining them by computer. In this way Alvarez’s group discovered many previously unknown particles called “resonance states.”",
    },
  ],
  stories: [
    {
      title: "The east–west effect of cosmic rays",
      body: "As a young man he pursued research in optics and cosmic rays at the same time, and was one of the discoverers of the “east–west effect” of cosmic rays.",
    },
    {
      title: "A lamp for the standard of length",
      body: "The mercury-198 lamp he built with colleagues was later adopted by the US National Bureau of Standards as an international standard of length.",
    },
    {
      title: "Cosmic rays by balloon",
      body: "From 1967 he spent much of his time on cosmic-ray research using balloons and superconducting magnets.",
    },
  ],
  impact: {
    lead: "With a large bubble chamber and computer analysis of data, he discovered many new particles. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The liquid-hydrogen bubble chamber",
        value: "Late 1950s",
        note: "He developed the bubble chamber using liquid hydrogen.",
      },
      {
        label: "Equipment for measuring photographs",
        value: "Millions each year",
        note: "He built equipment to measure and examine quickly the millions of photographs taken by the bubble chambers.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

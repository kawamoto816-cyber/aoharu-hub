import type { NobelEn } from "./types";

// ペーター・グリュンベルクの英語版。日本語のページ（laureates/grunberg.ts）の訳。新しい事実は足していない。

export const GRUNBERG_EN: NobelEn = {
  tagline:
    "A German physicist who discovered giant magnetoresistance in 1988, independently of Fert. At school he asked his teacher why planets move as they do.",
  data: [
    ["Born", "18 May 1939, Plzeň (now Czech Republic)"],
    ["Died", "9 April 2018, Jülich, Germany"],
    ["Prize", "Nobel Prize in Physics 2007 (one half each with Fert)"],
    ["Affiliation at the time", "Forschungszentrum Jülich (Germany)"],
    ["Education", "University of Frankfurt; Technical University of Darmstadt; 1969 doctorate"],
    ["Career", "Research in Ottawa, Canada; from 1972 Forschungszentrum Jülich; retired 2004"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Hard disks store information as the directions of tiny magnets. To fit lots of information on a small disk, very weak magnetic changes had to be read.",
    },
    {
      title: "How he thought about it",
      body: "In 1988 Fert and Grünberg each independently discovered that when magnetic and metal layers only a few atoms thick are stacked, a tiny magnetic change produces a big change in electrical resistance (giant magnetoresistance, GMR).",
    },
    {
      title: "How it was confirmed",
      body: "In 1997 read-out heads using GMR appeared, and hard disks became much smaller. The Nobel Foundation’s announcement says they are used in laptops and music players, and calls GMR one of the first applications of nanotechnology.",
    },
  ],
  stories: [
    {
      title: "The puzzle of planets",
      body: "In a geography class he asked why planets move as they do, and his physics teacher explained the balance of gravity and centrifugal force.",
    },
    {
      title: "Magnetism that returns",
      body: "He jokes that his career is “re-entrant magnetism,” magnetism that fades and comes back again.",
    },
  ],
  impact: {
    lead: "The discovery of giant magnetoresistance greatly advanced technology for storing information compactly. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Giant magnetoresistance (GMR)",
        value: "1988",
        note: "Stacked thin layers showed big resistance changes from tiny magnetic changes.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

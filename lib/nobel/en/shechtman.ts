import type { NobelEn } from "./types";

// ダン・シェヒトマンの英語版。日本語のページ（laureates/shechtman.ts）の訳。新しい事実は足していない。

export const SHECHTMAN_EN: NobelEn = {
  tagline:
    "An Israeli scientist who discovered “quasicrystals,” strange crystals that are orderly yet never repeat.",
  data: [
    ["Born", "24 January 1941, Tel Aviv (now Israel)"],
    ["Prize", "Nobel Prize in Chemistry 2011 (sole laureate)"],
    ["Affiliation at the time", "Technion – Israel Institute of Technology (Haifa)"],
    ["Education", "1972 doctorate in materials science, Technion"],
    ["Career", "Research at Johns Hopkins University, US, in the early 1980s; Technion; connected with Iowa State University from 2004"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In solid crystals, atoms were thought to be arranged in a repeating pattern. Crystals without repetition were considered impossible.",
    },
    {
      title: "How he thought about it",
      body: "On 8 April 1982 Shechtman saw through an electron microscope a crystal with a regular pattern that never repeats. This is a “quasicrystal.”",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says quasicrystal patterns are related to the golden ratio and Islamic mosaics. A Swedish company found quasicrystals strengthening a steel like armor, and uses in frying pans and diesel engines are being tested.",
    },
  ],
  stories: [
    {
      title: "8 April 1982",
      body: "Looking at an electron-microscope image, he found a crystal with a pattern thought impossible.",
    },
    {
      title: "A discovery in America",
      body: "The discovery was made while he was doing research at Johns Hopkins University in the US.",
    },
  ],
  impact: {
    lead: "The discovery of quasicrystals changed ideas about what a crystal is. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Quasicrystals",
        value: "1982",
        note: "He found a non-repeating crystal pattern with an electron microscope.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

import type { NobelEn } from "./types";

// クルト・ヴュートリッヒの英語版。日本語のページ（laureates/wuthrich.ts）の訳。新しい事実は足していない。

export const WUTHRICH_EN: NobelEn = {
  tagline:
    "A Swiss chemist who created a way to determine the 3D shape of proteins dissolved in water using NMR. In his youth he was also a ski instructor.",
  data: [
    ["Born", "4 October 1938, Aarberg, Switzerland"],
    ["Prize", "Nobel Prize in Chemistry 2002 (one half of the prize)"],
    ["Affiliation at the time", "ETH Zurich and The Scripps Research Institute (La Jolla, United States)"],
    ["Education", "From 1957 University of Bern; 1964: doctorate in chemistry, University of Basel; also a sports-teaching diploma"],
    ["Career", "1965–67: University of California, Berkeley; from 1967 Bell Laboratories; from 1969 ETH Zurich"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Some atomic nuclei behave like tiny magnets. In a strong magnet, when radio waves are applied, each atom gives off a different signal. This is nuclear magnetic resonance (NMR).",
    },
    {
      title: "How he thought about it",
      body: "In the 1980s Wüthrich developed a method to determine the 3D shape of proteins dissolved in water from NMR signals. In 1984 he presented the first structure of a globular protein determined this way.",
    },
    {
      title: "How it was confirmed",
      body: "It became possible to study protein shapes without crystals, in water, close to their state in the body. Half of the 2002 chemistry prize went to Wüthrich for this method.",
    },
  ],
  stories: [
    {
      title: "Creatures in the river",
      body: "As a child he observed water creatures in a trout river.",
    },
    {
      title: "Ski instructor",
      body: "Every winter from 1957 to 1962 he worked as a ski instructor at Swiss resorts.",
    },
    {
      title: "Forestry",
      body: "As a young man he planned to become a forest engineer.",
    },
  ],
  impact: {
    lead: "Using NMR to determine protein shapes became an important tool in life science. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Protein shape by NMR",
        value: "1984",
        note: "He presented the first structure of a globular protein determined by NMR.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

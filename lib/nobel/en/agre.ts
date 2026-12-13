import type { NobelEn } from "./types";

// ピーター・アグレの英語版。日本語のページ（laureates/agre.ts）の訳。新しい事実は足していない。

export const AGRE_EN: NobelEn = {
  tagline:
    "A physician-scientist who found “aquaporin,” the channel in cell membranes that lets only water through. He loves canoe trips in the Canadian wilderness.",
  data: [
    ["Born", "30 January 1949, Northfield, Minnesota, United States"],
    ["Prize", "Nobel Prize in Chemistry 2003 (one half of the prize)"],
    ["Affiliation at the time", "Johns Hopkins University School of Medicine (Baltimore, United States)"],
    ["Education", "1974 medical degree, Johns Hopkins University"],
    ["Career", "Medical training in Cleveland and North Carolina; from 1981 Johns Hopkins University (professor 1993)"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Cells are wrapped in membranes. How water and ions (electrically charged atoms) pass in and out through them was long a mystery.",
    },
    {
      title: "How he thought about it",
      body: "In 1988 Agre isolated a protein in the membrane and confirmed it was a “water channel” that lets only water through, naming it aquaporin. In 1998 MacKinnon revealed, down to the scale of atoms, the 3D structure of a channel that lets only potassium ions through (an ion channel).",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says the discoveries help in understanding how kidneys recover water from urine and diseases of the kidneys, heart, muscles and nervous system.",
    },
  ],
  stories: [
    {
      title: "Like popcorn",
      body: "Frog eggs given the water channel burst like popcorn when put in pure water. Eggs without it did not.",
    },
    {
      title: "The name aquaporin",
      body: "At lunch before a talk the name “aquaporin” came up, and everyone agreed it was perfect.",
    },
    {
      title: "Canoe trips",
      body: "He loves canoeing in the Canadian wilderness.",
    },
  ],
  impact: {
    lead: "The discovery of channels in cell membranes deepened understanding of how living things work. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Aquaporin",
        value: "1988",
        note: "He isolated a membrane protein that lets only water through, later confirmed as a water channel.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

import type { NobelEn } from "./types";

// ロデリック・マキノンの英語版。日本語のページ（laureates/mackinnon.ts）の訳。新しい事実は足していない。

export const MACKINNON_EN: NobelEn = {
  tagline:
    "A physician-scientist who revealed, down to the atom, the shape of the channel that lets only potassium ions through. As a child he spent hours watching pond creatures under a microscope.",
  data: [
    ["Born", "19 February 1956, Burlington, Massachusetts, United States"],
    ["Prize", "Nobel Prize in Chemistry 2003 (one half of the prize)"],
    ["Affiliation at the time", "Rockefeller University (New York, United States)"],
    ["Education", "Brandeis University (biochemistry); 1982 medical degree, Tufts University"],
    ["Career", "Medical training; Brandeis University; Harvard University; from 1996 Rockefeller University"],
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
      title: "Pond creatures",
      body: "A science enrichment class let him take a microscope home, and he spent hours watching tiny pond creatures.",
    },
  ],
  impact: {
    lead: "The discovery of channels in cell membranes deepened understanding of how living things work. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Shape of the potassium channel",
        value: "1998",
        note: "He revealed the 3D shape of the channel that lets only potassium ions through.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

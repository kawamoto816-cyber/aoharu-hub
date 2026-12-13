import type { NobelEn } from "./types";

// エドバルド・モーザーの英語版。日本語のページ（laureates/eimoser.ts）の訳。新しい事実は足していない。

export const EIMOSER_EN: NobelEn = {
  tagline:
    "A Norwegian scientist who found the brain’s “grid cells” with May-Britt Moser. At four or five he taught himself to read from comics.",
  data: [
    ["Born", "27 April 1962, Ålesund, Norway"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2014 (one quarter each with May-Britt Moser)"],
    ["Affiliation at the time", "Norwegian University of Science and Technology (Trondheim)"],
    ["Education", "University of Oslo; 1995 doctorate in neurophysiology"],
    ["Career", "University of Edinburgh, UK; O’Keefe’s lab; from 1996 Norwegian University of Science and Technology (professor 1998)"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "We know where we are and how to reach a destination. How the brain makes its “map” was a mystery.",
    },
    {
      title: "How he thought about it",
      body: "In 1971 O’Keefe found “place cells” in the rat hippocampus that fire only when the rat is in a particular spot. In 2005 the Mosers found “grid cells” that fire at points arranged like a hexagonal grid, creating a coordinate system for position.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement calls this the brain’s “inner GPS.” In Alzheimer’s disease these brain areas are often affected early, so the work helps explain why people lose their way.",
    },
  ],
  stories: [
    {
      title: "Reading from comics",
      body: "At four or five he taught himself to read by working out comic speech bubbles.",
    },
    {
      title: "An astronomy club",
      body: "As a child he and a friend started an astronomy club and memorized the planets’ distances from the Sun.",
    },
    {
      title: "A globe",
      body: "With his first lawn-mowing money he bought a globe and learned every country and capital.",
    },
  ],
  impact: {
    lead: "The discovery of the brain’s GPS opened new paths for research on memory and thinking. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Grid cells",
        value: "2005",
        note: "They found cells that fire at points like a hexagonal grid.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

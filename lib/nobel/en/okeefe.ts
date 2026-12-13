import type { NobelEn } from "./types";

// ジョン・オキーフの英語版。日本語のページ（laureates/okeefe.ts）の訳。新しい事実は足していない。

export const OKEEFE_EN: NobelEn = {
  tagline:
    "A scientist who found “place cells” in the rat brain that fire only in particular spots. A stray electrode led to the discovery.",
  data: [
    ["Born", "18 November 1939, New York, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2014 (one half of the prize)"],
    ["Affiliation at the time", "University College London (United Kingdom)"],
    ["Education", "Evening aeronautical-engineering classes while working; 1963 City College of New York (psychology); 1967 doctorate, McGill University, Canada"],
    ["Career", "From 1967 University College London (professor 1987)"],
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
      title: "A stray electrode",
      body: "An electrode aimed at one brain area strayed into the hippocampus, which led to his place-cell research.",
    },
    {
      title: "Moving the curtains",
      body: "Moving the curtains around a rat changed how its brain cells fired.",
    },
  ],
  impact: {
    lead: "The discovery of the brain’s GPS opened new paths for research on memory and thinking. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Place cells",
        value: "1971",
        note: "He found cells in the rat hippocampus that fire in particular places.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

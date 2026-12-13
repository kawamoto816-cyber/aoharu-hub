import type { NobelEn } from "./types";

// リチャード・アクセルの英語版。日本語のページ（laureates/axel.ts）の訳。新しい事実は足していない。

export const AXEL_EN: NobelEn = {
  tagline:
    "A physician-scientist who, with Linda Buck, revealed the genes for odorant receptors and how we tell smells apart.",
  data: [
    ["Born", "2 July 1946, New York, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2004 (one half each with Buck)"],
    ["Affiliation at the time", "Columbia University (New York, United States)"],
    ["Education", "Columbia College; medical degree, Johns Hopkins University"],
    ["Career", "Columbia University; US National Institutes of Health; from 1974 Columbia University"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "We can tell apart and remember about 10,000 different odors. But how the nose and brain distinguish smells was not well understood.",
    },
    {
      title: "How he thought about it",
      body: "In 1991 Axel and Buck reported that there are about 1,000 genes for odorant “receptors,” about 3% of our genes. Each smell-receiving cell carries only one type of receptor.",
    },
    {
      title: "How it was confirmed",
      body: "Cells with the same receptor send signals to the same spot in the brain (a glomerulus). The brain recognizes a smell as a “pattern” combining signals from many receptors. The Nobel Foundation’s announcement says the same principles seem to apply to pheromones and taste.",
    },
  ],
  stories: [
    {
      title: "Deliveries at 11",
      body: "At eleven he delivered dentures to dentists.",
    },
    {
      title: "Shakespeare and cabbage",
      body: "A deli chef recited Shakespeare to him while they sliced cabbage.",
    },
    {
      title: "2 points vs 54",
      body: "In a high-school basketball game against a player over 2 m tall, he scored 2 points and his opponent 54.",
    },
  ],
  impact: {
    lead: "The discovery of how smell works greatly advanced research on the senses. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Odorant receptors",
        value: "1991",
        note: "They reported about 1,000 genes for odorant receptors.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

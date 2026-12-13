import type { NobelEn } from "./types";

// リンダ・バックの英語版。日本語のページ（laureates/lbuck.ts）の訳。新しい事実は足していない。

export const LBUCK_EN: NobelEn = {
  tagline:
    "A scientist who found the genes for odorant receptors in Axel’s lab. She first studied psychology and entered research through immunology.",
  data: [
    ["Born", "29 January 1947, Seattle, Washington, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2004 (one half each with Axel)"],
    ["Affiliation at the time", "Fred Hutchinson Cancer Research Center (Seattle, United States)"],
    ["Education", "1975 University of Washington (microbiology); 1980 doctorate in immunology, UT Southwestern Medical Center"],
    ["Career", "Research with Axel at Columbia University; from 1991 Harvard Medical School; from 2002 Fred Hutchinson Cancer Research Center"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "We can tell apart and remember about 10,000 different odors. But how the nose and brain distinguish smells was not well understood.",
    },
    {
      title: "How she thought about it",
      body: "In 1991 Axel and Buck reported that there are about 1,000 genes for odorant “receptors,” about 3% of our genes. Each smell-receiving cell carries only one type of receptor.",
    },
    {
      title: "How it was confirmed",
      body: "Cells with the same receptor send signals to the same spot in the brain (a glomerulus). The brain recognizes a smell as a “pattern” combining signals from many receptors. The Nobel Foundation’s announcement says the same principles seem to apply to pheromones and taste.",
    },
  ],
  stories: [
    {
      title: "Starting in psychology",
      body: "She first studied psychology and thought of becoming a psychotherapist, but found research through immunology.",
    },
    {
      title: "A 1985 paper",
      body: "A 1985 paper on how odors are detected changed the direction of her work.",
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

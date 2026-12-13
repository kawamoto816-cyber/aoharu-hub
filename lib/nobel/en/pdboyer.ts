import type { NobelEn } from "./types";

// ポール・ボイヤーの英語版。日本語のページ（laureates/pdboyer.ts）の訳。新しい事実は足していない。

export const PDBOYER_EN: NobelEn = {
  tagline:
    "A chemist who proposed that the enzyme that makes ATP works by spinning. As a child he built tree houses and tunnels.",
  data: [
    ["Born", "31 July 1918, Provo, Utah, United States"],
    ["Died", "2 June 2018, Los Angeles, California, United States"],
    ["Prize", "Nobel Prize in Chemistry 1997 (one quarter each with Walker)"],
    ["Affiliation at the time", "University of California, Los Angeles (United States)"],
    ["Education", "1943: doctorate, University of Wisconsin"],
    ["Career", "1946: University of Minnesota; 1963–89: University of California, Los Angeles"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "All living things store and carry energy in a molecule called ATP. An enzyme (ATP synthase) uses the flow of hydrogen ions created by photosynthesis and respiration to make ATP. But how the enzyme makes ATP was not known.",
    },
    {
      title: "How he thought about it",
      body: "Around 1974 Boyer proposed that ATP is made as part of the enzyme rotates.",
    },
    {
      title: "How it was confirmed",
      body: "In 1994 Walker revealed the 3D shape of the enzyme with X-rays and confirmed that Boyer’s idea was right.",
    },
  ],
  stories: [
    {
      title: "A Christmas chemistry set",
      body: "As a child he got a chemistry set for Christmas and played with it in the basement alongside a model train and a construction set.",
    },
    {
      title: "Tree houses",
      body: "As a child he built tree houses and tunnels.",
    },
    {
      title: "Skipping a grade",
      body: "He skipped a grade at school.",
    },
  ],
  impact: {
    lead: "Learning how the ATP-making enzyme works deepened understanding of energy in living things. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The rotating enzyme idea",
        value: "1974",
        note: "He proposed that the ATP-making enzyme works while rotating.",
      },
      {
        label: "UCLA",
        value: "1963–1989",
        note: "He continued his research at the University of California, Los Angeles.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

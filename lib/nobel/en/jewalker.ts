import type { NobelEn } from "./types";

// ジョン・ウォーカーの英語版。日本語のページ（laureates/jewalker.ts）の訳。新しい事実は足していない。

export const JEWALKER_EN: NobelEn = {
  tagline:
    "A biochemist who used X-rays to reveal the 3D shape of the enzyme that makes ATP. At school he captained the soccer and cricket teams.",
  data: [
    ["Born", "7 January 1941, Halifax, United Kingdom"],
    ["Prize", "Nobel Prize in Chemistry 1997 (one quarter each with Boyer)"],
    ["Affiliation at the time", "MRC Laboratory of Molecular Biology (Cambridge, United Kingdom)"],
    ["Education", "1964: University of Oxford (chemistry); 1969: doctorate from the same university"],
    ["Career", "1969–71: University of Wisconsin, US; 1971–74: research institutes in France; from 1974: MRC Laboratory of Molecular Biology, Cambridge"],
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
      title: "Soccer and cricket",
      body: "He loved sports and was captain of the school soccer and cricket teams.",
    },
    {
      title: "From a TV series",
      body: "Watching Kendrew’s television series on molecular biology made him want to learn more.",
    },
    {
      title: "Sanger’s invitation",
      body: "In 1974, sitting next to Sanger at a conference dinner, he was invited to come back to England for research, and he jumped at it.",
    },
  ],
  impact: {
    lead: "Learning how the ATP-making enzyme works deepened understanding of energy in living things. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The enzyme’s 3D shape",
        value: "1994",
        note: "He revealed the shape of the ATP-making enzyme with X-rays, confirming Boyer’s idea.",
      },
      {
        label: "MRC Laboratory of Molecular Biology",
        value: "From 1974",
        note: "He continued his research at the Cambridge laboratory.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

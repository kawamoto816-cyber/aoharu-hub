import type { NobelEn } from "./types";

// ハンス・クレブスの英語版。日本語のページ（laureates/krebs.ts）の訳。新しい事実は足していない。

export const KREBS_EN: NobelEn = {
  tagline:
    "He revealed the whole of the “citric acid cycle (Krebs cycle),” the circular series of reactions in the cell by which nutrients from food are broken down to yield energy.",
  photoAlt:
    "Black-and-white portrait photograph of a man wearing round glasses",
  photoCaption: "Hans Krebs (1953)",
  data: [
    ["Born", "25 August 1900, Hildesheim, Germany"],
    ["Died", "22 November 1981"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1953 (with Lipmann; one half)",
    ],
    ["Affiliation at the time", "University of Sheffield (United Kingdom)"],
    [
      "Education",
      "Medicine at the University of Göttingen and elsewhere (1918–1923); M.D., University of Hamburg, 1925",
    ],
    [
      "Career",
      "1926: assistant to Warburg in Berlin; 1933: University of Cambridge; 1935: University of Sheffield; 1954: Professor, University of Oxford",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Nutrients from food are broken down inside the cell and become energy for building the cell. Szent-Györgyi had found several important reactions, but how the whole process worked was not yet understood.",
    },
    {
      title: "How he thought about it",
      body: "The reactions that break down nutrients pass through a number of stages and come back round to where they started, forming a “cycle.” Krebs set out to clarify how those reactions are connected to one another.",
    },
    {
      title: "How it was confirmed",
      body: "In 1937 Krebs presented the complete picture of the citric acid cycle. In this cycle, nutrients are converted into energy-rich substances and finally into ATP, the substance that is the source of energy inside the cell.",
    },
  ],
  stories: [
    {
      title: "From medicine to chemistry",
      body: "He first studied medicine and became a doctor, but then studied chemistry for a year in Berlin.",
    },
    {
      title: "Under Warburg",
      body: "From 1926 to 1930 he did research in Berlin as Warburg’s assistant.",
    },
    {
      title: "To Britain",
      body: "In 1933 he lost his post in Germany and, at the invitation of Hopkins, moved to the University of Cambridge in the United Kingdom.",
    },
  ],
  impact: {
    lead: "He revealed the cycle at the centre of how cells produce energy. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The citric acid cycle",
        value: "1937",
        note: "He presented the complete picture of the reactions that break down nutrients to yield energy.",
      },
      {
        label: "The source of energy",
        value: "ATP",
        note: "The substances formed in the cycle are finally converted into ATP, which is used in various reactions inside the cell.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

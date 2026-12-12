import type { NobelEn } from "./types";

// ダニエル・ボヴェの英語版。日本語のページ（laureates/bovet.ts）の訳。新しい事実は足していない。

export const BOVET_EN: NobelEn = {
  tagline:
    "In 1937 he found the first medicine that blocks the action of “histamine,” a substance involved in allergies (the first antihistamine).",
  photoAlt:
    "Black-and-white portrait photograph of a man in a white coat and bow tie",
  photoCaption: "Daniel Bovet (around 1957)",
  data: [
    ["Born", "23 March 1907, Neuchâtel, Switzerland"],
    ["Died", "8 April 1992"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1957 (sole laureate)"],
    ["Affiliation at the time", "Istituto Superiore di Sanità (Rome), Italy"],
    ["Education", "University of Geneva (graduated 1927; doctorate 1929)"],
    [
      "Career",
      "1929–1947: Pasteur Institute, Paris; 1947: set up a Laboratory of Therapeutic Chemistry at the Istituto Superiore di Sanità in Rome",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "“Signal substances” such as hormones send instructions to various parts of the body. One of them, histamine, is involved in allergic reactions, and it was difficult to block its action.",
    },
    {
      title: "How he thought about it",
      body: "Bovet searched for substances that block the action of histamine. In 1937 he found the first antihistamine. This later led to other antihistamines that relieve allergies.",
    },
    {
      title: "How it was confirmed",
      body: "He also made other substances that block the action of signal substances in different ways. Some of them had the effect of dulling sensation.",
    },
  ],
  stories: [
    {
      title: "Eighteen years at the Pasteur Institute",
      body: "From 1929 to 1947 he did research at the Pasteur Institute in Paris, where he became head of the Laboratory of Therapeutic Chemistry.",
    },
    {
      title: "Research with his wife",
      body: "His wife, Filomena, was a close colleague in his research. They wrote books together and sometimes received awards together.",
    },
    {
      title: "More than 300 papers",
      body: "He wrote more than 300 papers on biology, research on medicines and other subjects.",
    },
  ],
  impact: {
    lead: "He found the substance that marked the beginning of antihistamines, which relieve allergies. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The first antihistamine",
        value: "1937",
        note: "He was the first to find a substance that blocks the action of histamine.",
      },
      {
        label: "Papers",
        value: "More than 300",
        note: "The number of papers he wrote on biology, research on medicines and other subjects.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

import type { NobelEn } from "./types";

// ヘルマン・シュタウディンガーの英語版。日本語のページ（laureates/staudinger.ts）の訳。新しい事実は足していない。

export const STAUDINGER_EN: NobelEn = {
  tagline:
    "He showed that small molecules can link together like a long chain to form very large molecules (macromolecules). This became the foundation for synthetic materials such as plastics.",
  photoAlt:
    "Black-and-white portrait photograph of a man wearing round glasses",
  photoCaption: "Hermann Staudinger (around 1953)",
  data: [
    ["Born", "23 March 1881, Worms, Germany"],
    ["Died", "8 September 1965"],
    ["Prize", "Nobel Prize in Chemistry 1953 (sole laureate)"],
    ["Affiliation at the time", "University of Freiburg (Germany)"],
    ["Education", "University of Halle (graduated 1903)"],
    [
      "Career",
      "1907: Professor, Technical University of Karlsruhe; 1912: Federal Institute of Technology in Zurich; 1926: University of Freiburg",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The things around us are made of molecules, which are atoms bonded together. In the early 1900s chemists were debating how large a molecule can become.",
    },
    {
      title: "How he thought about it",
      body: "In the early 1920s Staudinger proposed that molecules can be very large indeed, made up of tens of thousands or hundreds of thousands of atoms.",
    },
    {
      title: "How it was confirmed",
      body: "He showed that small molecules link together like a long chain to form very large molecules (macromolecules, or polymers). This idea became the foundation for developing synthetic materials such as plastics.",
    },
  ],
  stories: [
    {
      title: "About 500 papers",
      body: "From 1920 he wrote about 500 papers on macromolecules. Of these, about 120 were on cellulose and about 50 on rubber.",
    },
    {
      title: "His wife was a research partner",
      body: "His wife, Magda, was for many years his research partner and a co-author of his papers.",
    },
    {
      title: "A book of research memories",
      body: "In 1961 he published a book looking back on his own research.",
    },
  ],
  impact: {
    lead: "He put forward the idea of macromolecules, laying the foundation for the age of synthetic materials such as plastics. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Large molecules",
        value: "Tens to hundreds of thousands of atoms",
        note: "In the early 1920s he proposed that molecules can be that large.",
      },
      {
        label: "Papers on macromolecules",
        value: "About 500",
        note: "The number of papers on macromolecules he wrote from 1920.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

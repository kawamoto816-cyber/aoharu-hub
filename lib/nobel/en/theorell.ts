import type { NobelEn } from "./types";

// フーゴ・テオレルの英語版。日本語のページ（laureates/theorell.ts）の訳。新しい事実は足していない。

export const THEORELL_EN: NobelEn = {
  tagline:
    "He clarified what parts the enzymes that assist “oxidation” reactions in the body are made of and how they work. He showed that the yellow enzyme can be split into two parts.",
  photoAlt: "Black-and-white portrait photograph of a man in a suit and tie",
  photoCaption: "Hugo Theorell (around 1955)",
  data: [
    ["Born", "6 July 1903, Linköping, Sweden"],
    ["Died", "15 August 1982"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1955 (sole laureate)"],
    [
      "Affiliation at the time",
      "Nobel Medical Institute, Karolinska Institute (Sweden)",
    ],
    ["Education", "Medicine at the Karolinska Institute (M.D. 1930)"],
    [
      "Career",
      "1933–1935: research under Warburg in Berlin; 1936: Head of the Biochemistry Department of the Nobel Medical Institute",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Enzymes are “catalysts” that speed up chemical reactions in the body. Among them are enzymes that assist oxidation reactions. But how those enzymes are built and how they work was not well understood.",
    },
    {
      title: "How he thought about it",
      body: "Working under Warburg in Berlin, he isolated the “yellow enzyme” from yeast for the first time. He then showed that it can be split into a coenzyme part and a colourless protein part, and put back together again.",
    },
    {
      title: "How it was confirmed",
      body: "In 1935 he showed that this yellow enzyme consists of two parts, both of which are essential for it to work. He also explained that the iron atoms in many enzymes play an important role in carrying electrons.",
    },
  ],
  stories: [
    {
      title: "Bacteriology in Paris",
      body: "While a medical student, he studied bacteriology for three months at the Pasteur Institute in Paris.",
    },
    {
      title: "At Svedberg’s institute",
      body: "In 1931, at Svedberg’s institute at Uppsala University, he used the ultracentrifuge to determine the weight of a protein found in muscle (myoglobin).",
    },
    {
      title: "A scientist who loved music",
      body: "He was a member of the Swedish Royal Academy of Music and also served as chairman of the Stockholm Symphony Society.",
    },
  ],
  impact: {
    lead: "He clarified the structure and action of the enzymes that assist oxidation reactions. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The yellow enzyme",
        value: "1935",
        note: "He showed that the enzyme consists of two parts, both essential for it to work.",
      },
      {
        label: "Iron and electrons",
        value: "Iron in enzymes",
        note: "He explained that the iron atoms in many enzymes serve to carry electrons.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

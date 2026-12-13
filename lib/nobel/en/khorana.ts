import type { NobelEn } from "./types";

// ハー・ゴビンド・コラナの英語版。日本語のページ（laureates/khorana.ts）の訳。新しい事実は足していない。

export const KHORANA_EN: NobelEn = {
  tagline:
    "An Indian-born American biochemist who used enzymes to build various RNA chains and, by studying the proteins made from them, solved the rest of the genetic code.",
  data: [
    [
      "Born",
      "9 January 1922 (the date on record), Raipur, a small village in the Punjab",
    ],
    ["Died", "9 November 2011"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1968 (one third)"],
    ["Affiliation at the time", "University of Wisconsin (United States)"],
    [
      "Education",
      "Master’s degree, Punjab University; 1945: to the University of Liverpool, United Kingdom (doctorate)",
    ],
    [
      "Career",
      "1952: Vancouver, Canada; 1960: University of Wisconsin; 1970: Massachusetts Institute of Technology",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In the 1950s it was found that hereditary information passes from DNA to RNA to protein, and that a sequence of three nucleotides corresponds to one amino acid. After Nirenberg found the first piece, the question was how to solve the rest of the code.",
    },
    {
      title: "How he thought about it",
      body: "With the help of enzymes, Khorana built a variety of RNA chains.",
    },
    {
      title: "How it was confirmed",
      body: "From the RNA he built, he made proteins using enzymes. By examining the amino acid sequences of those proteins, the rest of the genetic code was gradually solved.",
    },
  ],
  stories: [
    {
      title: "The only literate family in the village",
      body: "He was the youngest of five children. His father was poor but devoted to his children’s education, and in a village of about 100 people theirs was almost the only family that could read and write.",
    },
    {
      title: "A teacher of great influence",
      body: "He was greatly influenced by his secondary-school teacher, Ratan Lal.",
    },
    {
      title: "“All the freedom in the world”",
      body: "In 1952 he was invited to a laboratory in Vancouver, Canada, and given a place for research with all the freedom in the world.",
    },
  ],
  impact: {
    lead: "He opened the way to working out the rest of the genetic code from RNA made by hand. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Building RNA chains",
        value: "Using enzymes",
        note: "He built a variety of RNA chains with the help of enzymes.",
      },
      {
        label: "The rest of the code",
        value: "From amino acid sequences",
        note: "He solved the remaining puzzles from the amino acid sequences of the proteins he made.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

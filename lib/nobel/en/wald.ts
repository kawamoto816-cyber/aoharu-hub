import type { NobelEn } from "./types";

// ジョージ・ウォールドの英語版。日本語のページ（laureates/wald.ts）の訳。新しい事実は足していない。

export const WALD_EN: NobelEn = {
  tagline:
    "An American biochemist who found that vitamin A is an important component of “rhodopsin,” the light-sensing substance in the retina of the eye.",
  data: [
    ["Born", "18 November 1906, New York, United States"],
    ["Died", "12 April 1997"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1967 (one third)"],
    ["Affiliation at the time", "Harvard University (United States)"],
    [
      "Education",
      "1927: graduated from New York University; 1932: doctorate, Columbia University",
    ],
    [
      "Career",
      "From 1934: Harvard University; from 1948: Professor of Biology",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The retina at the back of the eye contains many light-sensing cells. How is light sensed inside those cells?",
    },
    {
      title: "How he thought about it",
      body: "In 1932–1934, in Berlin, Germany, Wald was the first to find that vitamin A is present in the retina. He confirmed this in Karrer’s laboratory in Zurich, Switzerland.",
    },
    {
      title: "How it was confirmed",
      body: "Vitamin A turned out to be an important component of “rhodopsin,” the light-sensing substance in the retina. In research from the 1930s to the 1960s he explained how light changes the shape of rhodopsin and turns it into something else. This change is the starting point of the nerve signal.",
    },
  ],
  stories: [
    {
      title: "Immigrant parents",
      body: "He was born in New York to parents who had immigrated from Europe.",
    },
    {
      title: "Around the laboratories of Europe",
      body: "In 1932–1934 he studied in the laboratories of Warburg in Berlin, Karrer in Zurich and Meyerhof in Heidelberg.",
    },
    {
      title: "An award shared by husband and wife",
      body: "In May 1967 he and his wife, Ruth Hubbard, received the Paul Karrer Medal from the University of Zurich.",
    },
  ],
  impact: {
    lead: "He clarified the link between the light-sensing substance and vitamin A. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Vitamin A in the retina",
        value: "1932–1934",
        note: "He was the first to find that vitamin A is present in the retina.",
      },
      {
        label: "Changes in rhodopsin",
        value: "1930s–1960s",
        note: "He explained how light changes the shape of rhodopsin and turns it into something else.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

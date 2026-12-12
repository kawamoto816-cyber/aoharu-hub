import type { NobelEn } from "./types";

// リヒャルト・クーンの英語版。日本語のページ（laureates/kuhn.ts）の訳。新しい事実は足していない。

export const KUHN_EN: NobelEn = {
  tagline:
    "He studied the family of carotenes found in carrots and other plants, and discovered eight new carotenoids. He also advanced research on vitamins B2 and B6.",
  photoAlt: "Black-and-white portrait photograph of a young man in profile",
  photoCaption: "Richard Kuhn",
  data: [
    ["Born", "3 December 1900, Vienna, Austria"],
    ["Died", "31 July 1967"],
    ["Prize", "Nobel Prize in Chemistry 1938 (sole laureate)"],
    [
      "Affiliation at the time",
      "Kaiser Wilhelm Institute for Medical Research; University of Heidelberg (Germany)",
    ],
    [
      "Education",
      "University of Vienna; University of Munich (under Willstätter; doctorate 1922)",
    ],
    [
      "Career",
      "1926–1929: Professor, Federal Institute of Technology, Zurich, Switzerland; from 1929: head of chemistry research at the institute in Heidelberg",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Carotene, found in carrots and other plants, is the precursor of vitamin A, which the body needs for growth. There seemed to be several kinds of carotene. What kind of substance is each of them?",
    },
    {
      title: "How he thought about it",
      body: "Kuhn developed a method of separating and isolating substances (chromatography). With it, mixed substances could be separated and pure ones obtained.",
    },
    {
      title: "How it was confirmed",
      body: "After finding two kinds of carotene together with other researchers, in 1933 he confirmed that a third kind of carotene exists. In twenty years of research on carotenoids he discovered eight new carotenoids and studied their structures. He also did research on vitamins B2 and B6.",
    },
  ],
  stories: [
    {
      title: "A classmate of Pauli",
      body: "At school in Vienna he was for eight years in the same class as Wolfgang Pauli, who later received the Nobel Prize in Physics.",
    },
    {
      title: "A prize presented the following year",
      body: "The Chemistry Prize for 1938 was not decided in that year’s selection, and was awarded to Kuhn in 1939. Kuhn was made to decline the prize by the authorities of his country, but later received the diploma and the medal.",
    },
    {
      title: "His mother was a primary school teacher",
      body: "His father was an engineer and his mother a primary school teacher.",
    },
  ],
  impact: {
    lead: "Research on carotenoids and vitamins also led to the development of methods for separating and isolating substances. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "New carotenoids discovered",
        value: "8",
        note: "Found in twenty years of research; he studied their structures.",
      },
      {
        label: "The third carotene",
        value: "1933",
        note: "After finding two kinds with other researchers, he confirmed a third.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

import type { NobelEn } from "./types";

// チャールズ・ペダーセンの英語版。日本語のページ（laureates/pedersen.ts）の訳。新しい事実は足していない。

export const PEDERSEN_EN: NobelEn = {
  tagline:
    "A chemist who discovered crown-shaped molecules called “crown ethers.” As a child he also went to school in Nagasaki and Yokohama.",
  data: [
    ["Born", "3 October 1904, Busan (now South Korea)"],
    ["Died", "26 October 1989, Salem, New Jersey, United States"],
    ["Prize", "Nobel Prize in Chemistry 1987 (one third each with Cram and Lehn)"],
    ["Affiliation at the time", "Du Pont (Wilmington, Delaware, United States)"],
    ["Education", "School in Nagasaki; St. Joseph College, Yokohama; University of Dayton, United States (chemical engineering); master’s at the Massachusetts Institute of Technology"],
    ["Career", "From 1927 research at Du Pont; retired in 1969 (after 42 years)"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Some molecules “recognize” other molecules or ions and bind only to particular ones. If such molecules could be made by people, they could catch just the things that are wanted.",
    },
    {
      title: "How he thought about it",
      body: "In an experiment in 1960, a small amount of white crystals formed unexpectedly. This was the first crown ether. In 1967 Pedersen reported that crown ethers, ring-shaped molecules like a crown, hold a metal ion in the middle of the ring. The size of the hole decides which ion is held.",
    },
    {
      title: "How it was confirmed",
      body: "The chemistry of molecules that recognize partners in this way is called “host–guest chemistry” or “supramolecular chemistry.” The Nobel Foundation’s announcement says it helps remove things like cadmium and lead from mixtures, make sensors that measure ions, and build molecules that imitate enzymes.",
    },
  ],
  stories: [
    {
      title: "School in Nagasaki and Yokohama",
      body: "From about age 8 he went to school in Nagasaki, and from about age 10 to St. Joseph College in Yokohama, where he took his first chemistry class.",
    },
    {
      title: "Unexpected white crystals",
      body: "In 1960 a small amount of white crystals formed unexpectedly in an experiment. It was the first crown ether.",
    },
    {
      title: "Pleasures after retiring",
      body: "After retiring in 1969 he enjoyed fishing, gardening, bird-watching and poetry.",
    },
  ],
  impact: {
    lead: "The chemistry of molecules that recognize partners opened a new field of chemistry. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Crown ethers",
        value: "1967",
        note: "He reported that ring-shaped molecules hold a metal ion in their middle.",
      },
      {
        label: "42 years at Du Pont",
        value: "1927–1969",
        note: "He did research at the company’s laboratories for 42 years.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

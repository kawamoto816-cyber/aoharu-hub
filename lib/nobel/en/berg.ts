import type { NobelEn } from "./types";

// ポール・バーグの英語版。日本語のページ（laureates/berg.ts）の訳。新しい事実は足していない。

export const BERG_EN: NobelEn = {
  tagline:
    "He inserted bacterial DNA into viral DNA and made, for the first time, DNA built from parts of different living things (recombinant DNA).",
  data: [
    ["Born", "30 June 1926, New York, United States"],
    ["Died", "15 February 2023, Stanford, California, United States"],
    ["Prize", "Nobel Prize in Chemistry 1980 (one half to Berg)"],
    ["Affiliation at the time", "Stanford University (United States)"],
    [
      "Education",
      "Biochemistry at Pennsylvania State University (degree in 1948); doctorate at Case Western Reserve University",
    ],
    [
      "Career",
      "After research in Copenhagen, worked with Arthur Kornberg in St. Louis. The prize-winning discovery was made at Stanford University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "DNA carries the blueprint (genome) of living things. If people could recombine DNA, a path would open to making living things with new properties. But no one had yet joined together DNA from different living things.",
    },
    {
      title: "How he thought about it",
      body: "Berg was studying in detail the chromosome of SV40, a monkey virus. Viral DNA is small and well suited to studying the relationship between the structure and function of DNA. In this research he tried inserting bacterial DNA into the viral DNA.",
    },
    {
      title: "How it was confirmed",
      body: "In 1972 Berg succeeded in inserting bacterial DNA into viral DNA. It was the first DNA molecule made of parts from different living things. Such molecules came to be called “recombinant DNA.” This method opened the way to creating bacteria that produce substances used in medicines.",
    },
  ],
  stories: [
    {
      title: "Growing up in Brooklyn",
      body: "He grew up in Brooklyn, New York. He studied biochemistry at Pennsylvania State University and received his degree in 1948.",
    },
    {
      title: "With Kornberg",
      body: "After his doctorate he did research in Copenhagen, and then worked with Arthur Kornberg in St. Louis.",
    },
    {
      title: "The other half that year",
      body: "The other half of the 1980 Chemistry Prize went to Gilbert and Sanger, who created methods for reading the order of DNA. The Nobel Foundation’s announcement notes that the methods for reading DNA and the technique of recombinant DNA can be used together as tools for studying how heredity works.",
    },
  ],
  impact: {
    lead: "Recombinant DNA became the start of a new technology called “genetic engineering.” Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The first recombinant DNA",
        value: "1972",
        note: "He inserted bacterial DNA into viral DNA.",
      },
      {
        label: "The path it opened",
        value: "Bacteria that make medicinal substances",
        note: "As a practical example, the Nobel Foundation’s announcement mentions using bacteria to make human hormones.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

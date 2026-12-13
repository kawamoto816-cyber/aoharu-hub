import type { NobelEn } from "./types";

// シドニー・ブレナーの英語版。日本語のページ（laureates/brenner.ts）の訳。新しい事実は足していない。

export const BRENNER_EN: NobelEn = {
  tagline:
    "A South African-born scientist who proposed a tiny transparent roundworm as a “model” for biology. From childhood he learned from library books.",
  data: [
    ["Born", "13 January 1927, Germiston, South Africa"],
    ["Died", "5 April 2019, Singapore"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2002 (one third each with Horvitz and Sulston)"],
    ["Affiliation at the time", "The Molecular Sciences Institute (Berkeley, United States)"],
    ["Education", "From 1942 University of the Witwatersrand; 1951 medical degree; from 1952 doctorate at Oxford"],
    ["Career", "From 1956 MRC Laboratory of Molecular Biology, Cambridge (later director); founded The Molecular Sciences Institute in 1995"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In our bodies more than a trillion cells are made each day, and about the same number die by a set program (programmed cell death). But the genes that control this were not known.",
    },
    {
      title: "How he thought about it",
      body: "Brenner proposed using a transparent roundworm about 1 mm long (C. elegans) for research, and in 1974 showed how to create gene mutations in it. In 1976 Sulston traced the full lineage of the worm’s cell divisions. In the worm 1090 cells are made, and exactly 131 are removed by programmed cell death.",
    },
    {
      title: "How it was confirmed",
      body: "In 1986 Horvitz identified the first “death genes” that control cell death. Humans have similar genes. The Nobel Foundation’s announcement says the discoveries shed new light on how many diseases arise and are linked to research on treatments such as for cancer.",
    },
  ],
  stories: [
    {
      title: "The town library",
      body: "He discovered the public library in Germiston and learned to read early.",
    },
    {
      title: "“Sydney’s worm”",
      body: "Colleagues joked about “Sydney’s worm,” but the worm later proved a superb research model.",
    },
  ],
  impact: {
    lead: "Research with the roundworm greatly advanced understanding of development and cell death. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Worm research",
        value: "1974",
        note: "He showed how to create gene mutations in the roundworm.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

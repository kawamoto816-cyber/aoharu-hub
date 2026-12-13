import type { NobelEn } from "./types";

// ロバート・ホロビッツの英語版。日本語のページ（laureates/horvitz.ts）の訳。新しい事実は足していない。

export const HORVITZ_EN: NobelEn = {
  tagline:
    "A scientist who found the first “death genes” in the roundworm that decide when cells die by program. As a child he explored his city by bicycle.",
  data: [
    ["Born", "8 May 1947, Chicago, Illinois, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2002 (one third each with Brenner and Sulston)"],
    ["Affiliation at the time", "Massachusetts Institute of Technology (United States)"],
    ["Education", "Massachusetts Institute of Technology (mathematics and economics); graduate school at Harvard University"],
    ["Career", "Research with Brenner at the MRC Laboratory of Molecular Biology, Cambridge; then MIT"],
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
      title: "Exploring by bicycle",
      body: "He rode his bicycle into unfamiliar parts of Chicago.",
    },
    {
      title: "An insect collection",
      body: "For a school science project he made a large insect collection, which the school displayed.",
    },
  ],
  impact: {
    lead: "Research with the roundworm greatly advanced understanding of development and cell death. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Death genes",
        value: "1986",
        note: "He identified the first genes that control cell death.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

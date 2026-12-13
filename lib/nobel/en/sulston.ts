import type { NobelEn } from "./types";

// ジョン・サルストンの英語版。日本語のページ（laureates/sulston.ts）の訳。新しい事実は足していない。

export const SULSTON_EN: NobelEn = {
  tagline:
    "A British scientist who traced, under the microscope, the full path of how the roundworm’s cells divide. At university he also did theatre lighting.",
  data: [
    ["Born", "27 March 1942, Cambridge, United Kingdom"],
    ["Died", "6 March 2018, Stapleford, Cambridgeshire, United Kingdom"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2002 (one third each with Brenner and Horvitz)"],
    ["Affiliation at the time", "The Wellcome Trust Sanger Institute (Cambridge, United Kingdom)"],
    ["Education", "From 1960 Pembroke College, Cambridge (natural sciences)"],
    ["Career", "Salk Institute; from 1969 research with Brenner at the MRC Laboratory of Molecular Biology; from 1992 the Sanger Centre (director until 2000)"],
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
      title: "Theatre lighting",
      body: "At university he worked on theatre lighting.",
    },
    {
      title: "Walking the hills alone",
      body: "He liked tinkering with lab equipment and discovered the joy of walking the hills alone.",
    },
  ],
  impact: {
    lead: "Research with the roundworm greatly advanced understanding of development and cell death. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The cell lineage",
        value: "1976",
        note: "He traced the full path of the worm’s cell divisions.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

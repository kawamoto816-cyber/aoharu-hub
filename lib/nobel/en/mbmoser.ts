import type { NobelEn } from "./types";

// メイ＝ブリット・モーザーの英語版。日本語のページ（laureates/mbmoser.ts）の訳。新しい事実は足していない。

export const MBMOSER_EN: NobelEn = {
  tagline:
    "A Norwegian scientist who found “grid cells,” the brain’s coordinate system for position. As a child she watched snails eating grass.",
  data: [
    ["Born", "4 January 1963, Fosnavåg, Norway"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2014 (one quarter each with Edvard Moser)"],
    ["Affiliation at the time", "Norwegian University of Science and Technology (Trondheim)"],
    ["Education", "University of Oslo (psychology); 1995 doctorate in neurophysiology"],
    ["Career", "University of Edinburgh, UK; from 1996 Norwegian University of Science and Technology (professor 2000)"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "We know where we are and how to reach a destination. How the brain makes its “map” was a mystery.",
    },
    {
      title: "How she thought about it",
      body: "In 1971 O’Keefe found “place cells” in the rat hippocampus that fire only when the rat is in a particular spot. In 2005 the Mosers found “grid cells” that fire at points arranged like a hexagonal grid, creating a coordinate system for position.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement calls this the brain’s “inner GPS.” In Alzheimer’s disease these brain areas are often affected early, so the work helps explain why people lose their way.",
    },
  ],
  stories: [
    {
      title: "Watching snails",
      body: "As a child she watched snails eating grass in the fields and wondered why they did what they did.",
    },
    {
      title: "Starting school early",
      body: "She started school a year early.",
    },
    {
      title: "A pink poster",
      body: "She made a school research poster pink to tease her supervisor, and it drew attention.",
    },
  ],
  impact: {
    lead: "The discovery of the brain’s GPS opened new paths for research on memory and thinking. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Grid cells",
        value: "2005",
        note: "They found cells that fire at points like a hexagonal grid.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

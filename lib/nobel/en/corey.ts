import type { NobelEn } from "./types";

// イライアス・コーリーの英語版。日本語のページ（laureates/corey.ts）の訳。新しい事実は足していない。

export const COREY_EN: NobelEn = {
  tagline:
    "A chemist who created the method of “working backward” from the molecule you want to figure out the starting materials (retrosynthetic analysis), and made about 100 important substances.",
  data: [
    ["Born", "12 July 1928, Methuen, Massachusetts, United States"],
    ["Prize", "Nobel Prize in Chemistry 1990 (sole laureate)"],
    ["Affiliation at the time", "Harvard University (United States)"],
    ["Education", "Graduated from high school at 16; from 1945 the Massachusetts Institute of Technology (doctoral work completed by 1950)"],
    ["Career", "1950: University of Illinois (professor at 27 in 1956); from 1959: professor at Harvard University"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "People wanted to make complex carbon compounds, such as those used in medicines, from simple, cheap materials. But there was no set way of thinking about where to begin.",
    },
    {
      title: "How he thought about it",
      body: "From the late 1950s Corey devised a method of working backward from the molecule you want (retrosynthetic analysis). By deciding which bonds to break, the molecule is split into smaller parts, repeating until you reach materials that can be obtained.",
    },
    {
      title: "How it was confirmed",
      body: "Once the materials are known, the molecule is built up step by step. This way of thinking can also be used by computers. With this method Corey made about 100 important natural substances. The Nobel Foundation’s announcement also says it made medicinal substances easier to obtain.",
    },
  ],
  stories: [
    {
      title: "A lover of sports",
      body: "As a child he loved football, baseball and hiking.",
    },
    {
      title: "Waking up to chemistry",
      body: "At first he was interested in electronics, but excellent teachers at university and the joy of solving laboratory problems made him fall in love with chemistry.",
    },
    {
      title: "A flash of insight in 1957",
      body: "In October 1957 he hit upon a logical way to plan syntheses. That year he also visited Bergström in Sweden and became interested in prostaglandins.",
    },
  ],
  impact: {
    lead: "Retrosynthetic analysis became the basic way of planning how to make complex molecules. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Retrosynthetic analysis",
        value: "From the late 1950s",
        note: "He created a method of working backward from a target molecule to plan the materials and route.",
      },
      {
        label: "Substances he made",
        value: "About 100",
        note: "The Nobel Foundation’s announcement says he made about 100 important natural substances, including a plant hormone and prostaglandins.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

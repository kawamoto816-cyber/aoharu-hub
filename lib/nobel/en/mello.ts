import type { NobelEn } from "./types";

// クレイグ・メローの英語版。日本語のページ（laureates/mello.ts）の訳。新しい事実は足していない。

export const MELLO_EN: NobelEn = {
  tagline:
    "A scientist who, with Fire, discovered RNA interference. As a child he turned over stones in creeks looking for small creatures.",
  data: [
    ["Born", "18 October 1960, New Haven, Connecticut, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2006 (one half each with Fire)"],
    ["Affiliation at the time", "University of Massachusetts Medical School (Worcester, United States)"],
    ["Education", "Brown University (biochemistry and molecular biology); graduate school at the University of Colorado Boulder and Harvard"],
    ["Career", "Fred Hutchinson Cancer Research Center; from 1994 his own lab at the University of Massachusetts"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Genetic information is copied into messenger RNA to make proteins. Around 1990 something strange was seen in plants: when genes were added to deepen petunia flower color, the flowers turned white instead.",
    },
    {
      title: "How he thought about it",
      body: "On 19 February 1998 Fire and Mello reported that in roundworms, double-stranded RNA destroys messenger RNA carrying the same code, silencing the gene (RNA interference).",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says RNA interference became a research tool for studying gene function, with hopes for treating viral infections, cardiovascular disease, cancer and more.",
    },
  ],
  stories: [
    {
      title: "Exploring creeks",
      body: "As a child he loved exploring creeks and turning over stones to look for small creatures.",
    },
    {
      title: "A big telescope",
      body: "As a graduate student he got permission to use the large telescope on top of a university building.",
    },
    {
      title: "A 1978 news story",
      body: "A 1978 newspaper article about bacteria making human insulin amazed him and set him on the path to molecular biology.",
    },
  ],
  impact: {
    lead: "The discovery of RNA interference became a new tool for gene research. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "RNA interference",
        value: "1998",
        note: "They reported that double-stranded RNA silences genes.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

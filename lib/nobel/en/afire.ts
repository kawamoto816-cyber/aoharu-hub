import type { NobelEn } from "./types";

// アンドリュー・ファイアーの英語版。日本語のページ（laureates/afire.ts）の訳。新しい事実は足していない。

export const AFIRE_EN: NobelEn = {
  tagline:
    "A scientist who, with Mello, discovered “RNA interference,” in which double-stranded RNA silences genes. He studied mathematics at university.",
  data: [
    ["Born", "27 April 1959, Stanford, California, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2006 (one half each with Mello)"],
    ["Affiliation at the time", "Stanford University School of Medicine (United States)"],
    ["Education", "1978 University of California, Berkeley (mathematics); 1983 doctorate in biology, MIT"],
    ["Career", "1983–86 Laboratory of Molecular Biology, Cambridge, UK; from 1986 Carnegie Institution (Baltimore); from 2003 Stanford University"],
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
      title: "From math to biology",
      body: "He studied mathematics at university, then went on to biology in graduate school.",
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

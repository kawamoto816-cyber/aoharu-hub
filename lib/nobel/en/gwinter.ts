import type { NobelEn } from "./types";

// グレゴリー・ウィンターの英語版。日本語のページ（laureates/gwinter.ts）の訳。新しい事実は足していない。

export const GWINTER_EN: NobelEn = {
  tagline:
    "A British scientist who evolved antibodies with phage display, leading to new medicines.",
  data: [
    ["Born", "14 April 1951, Leicester, United Kingdom"],
    ["Prize", "Nobel Prize in Chemistry 2018 (one quarter each with Smith)"],
    ["Affiliation at the time", "MRC Laboratory of Molecular Biology (Cambridge, United Kingdom)"],
    ["Education", "1970–73 Trinity College, Cambridge (natural sciences); doctorate at the MRC Laboratory of Molecular Biology"],
    ["Career", "From 1973 MRC Laboratory of Molecular Biology; 2012–19 Master of Trinity College, Cambridge"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Living things have evolved over long periods through genetic change and natural selection. Could this principle be used to make useful proteins?",
    },
    {
      title: "How he thought about it",
      body: "In 1993 Arnold “evolved” enzymes by repeatedly changing genes and selecting the best (directed evolution). In 1985 Smith developed a method to display proteins on the surface of a virus that infects bacteria (phage display), and Winter used it to evolve antibodies.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says evolved enzymes are used for greener production of medicines and renewable fuels, and in 2002 the first drug from phage display (adalimumab) was approved.",
    },
  ],
  stories: [
    {
      title: "An enzyme model",
      body: "As a summer student he built a model of the enzyme trypsin, which sparked his interest in protein structure.",
    },
    {
      title: "A bicycle name",
      body: "He named a company after the two-ring “bicyclic” peptides from his research.",
    },
  ],
  impact: {
    lead: "Using evolution to make proteins opened new paths in chemistry. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Antibody medicine",
        value: "2002",
        note: "The first drug from phage display was approved.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

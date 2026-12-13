import type { NobelEn } from "./types";

// トーマス・スタイツの英語版。日本語のページ（laureates/steitz.ts）の訳。新しい事実は足していない。

export const STEITZ_EN: NobelEn = {
  tagline:
    "An American scientist who revealed the 3D structure of the ribosome. As a child he sold radishes to buy a saxophone and a bicycle.",
  data: [
    ["Born", "23 August 1940, Milwaukee, Wisconsin, United States"],
    ["Died", "2018"],
    ["Prize", "Nobel Prize in Chemistry 2009 (one third each with Ramakrishnan and Yonath)"],
    ["Affiliation at the time", "Yale University and Howard Hughes Medical Institute (United States)"],
    ["Education", "Lawrence College (chemistry); 1966 doctorate, Harvard University"],
    ["Career", "MRC Laboratory of Molecular Biology, Cambridge, UK; UC Berkeley; from 1970 Yale University"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In cells, tiny factories called ribosomes make proteins based on the DNA blueprint. But ribosomes are very large and complex, and their structure was unknown.",
    },
    {
      title: "How he thought about it",
      body: "Ramakrishnan, Steitz and Yonath used X-rays to find where the hundreds of thousands of atoms in the ribosome are, revealing its 3D map around 2000.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says many antibiotics work by blocking bacterial ribosomes. 3D models showing how antibiotics bind to the ribosome are used to develop new antibiotics.",
    },
  ],
  stories: [
    {
      title: "Selling radishes",
      body: "He sold radishes from a farm and used the money to buy a saxophone, a bicycle and a tennis racket.",
    },
    {
      title: "A homemade motor",
      body: "In junior-high shop class he built an electric motor from scratch, winding the coils himself.",
    },
    {
      title: "Saxophone",
      body: "In high school he played saxophone seriously and won gold medals at state contests.",
    },
  ],
  impact: {
    lead: "The 3D map of the ribosome helps understanding of life and development of new medicines. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Map of the ribosome",
        value: "Around 2000",
        note: "They revealed the arrangement of the ribosome’s atoms using X-rays.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

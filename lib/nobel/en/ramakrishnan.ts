import type { NobelEn } from "./types";

// ヴェンカトラマン・ラマクリシュナンの英語版。日本語のページ（laureates/ramakrishnan.ts）の訳。新しい事実は足していない。

export const RAMAKRISHNAN_EN: NobelEn = {
  tagline:
    "An Indian-born scientist who used X-rays to reveal the 3D structure of the ribosome, the cell’s protein factory. He moved from physics to biology.",
  data: [
    ["Born", "1952, Chidambaram, Tamil Nadu, India"],
    ["Prize", "Nobel Prize in Chemistry 2009 (one third each with Steitz and Yonath)"],
    ["Affiliation at the time", "MRC Laboratory of Molecular Biology (Cambridge, UK)"],
    ["Education", "University of Baroda (physics); 1976 doctorate in physics, Ohio University, US"],
    ["Career", "From 1978 Yale; Oak Ridge; from 1983 Brookhaven National Laboratory; later MRC Laboratory of Molecular Biology, Cambridge"],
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
      title: "Skipping a grade",
      body: "After kindergarten he skipped a grade in primary school.",
    },
    {
      title: "An Australian accent",
      body: "After a year in Australia in 1960–61, he came back with an accent his schoolmates could hardly understand.",
    },
    {
      title: "Chess",
      body: "In graduate school he played on the chess team.",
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

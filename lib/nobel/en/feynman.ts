import type { NobelEn } from "./types";

// リチャード・ファインマンの英語版。日本語のページ（laureates/feynman.ts）の訳。新しい事実は足していない。

export const FEYNMAN_EN: NobelEn = {
  tagline:
    "An American physicist who devised “Feynman diagrams,” which show the various interactions between particles as pictures, and contributed to building a new quantum electrodynamics.",
  data: [
    ["Born", "11 May 1918, New York, United States"],
    ["Died", "15 February 1988"],
    [
      "Prize",
      "Nobel Prize in Physics 1965 (with Sin-Itiro Tomonaga and Schwinger; one third)",
    ],
    [
      "Affiliation at the time",
      "California Institute of Technology (United States)",
    ],
    [
      "Education",
      "1939: graduated from the Massachusetts Institute of Technology; 1942: doctorate, Princeton University",
    ],
    [
      "Career",
      "1945–1950: Professor, Cornell University; from 1950: Professor, California Institute of Technology",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "After the theory of relativity and quantum mechanics were established, a first theory was formulated to describe the interaction between charged particles and the electromagnetic field. But this theory needed to be reformulated.",
    },
    {
      title: "How he thought about it",
      body: "In 1948 Feynman devised a way of showing the interactions between various particles as pictures. These are the “Feynman diagrams.”",
    },
    {
      title: "How it was confirmed",
      body: "Feynman diagrams made it easier to calculate the probability that interactions between particles will occur. In this way he contributed to building a new quantum electrodynamics.",
    },
  ],
  stories: [
    {
      title: "Studying at two universities",
      body: "He graduated from the Massachusetts Institute of Technology in 1939 and took his doctorate at Princeton University in 1942.",
    },
    {
      title: "The Einstein Award",
      body: "In 1954 he received the Albert Einstein Award.",
    },
    {
      title: "The Royal Society",
      body: "In 1965, the same year as the Nobel Prize, he was elected a Foreign Member of the Royal Society in the United Kingdom.",
    },
  ],
  impact: {
    lead: "His way of showing particle interactions as pictures helped in calculating probabilities. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Feynman diagrams",
        value: "1948",
        note: "He showed the various interactions between particles as pictures.",
      },
      {
        label: "Calculating probabilities",
        value: "Made easier",
        note: "Feynman diagrams made it easier to calculate the probability that an interaction will occur.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

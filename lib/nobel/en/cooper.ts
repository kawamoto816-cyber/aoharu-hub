import type { NobelEn } from "./types";

// クーパーの英語版。日本語のページ（laureates/cooper.ts）の訳。新しい事実は足していない。

export const COOPER_EN: NobelEn = {
  tagline:
    "With Bardeen and Schrieffer, he explained why “superconductivity” happens: why electrical resistance drops to zero when a metal is cooled to a very low temperature.",
  data: [
    ["Born", "28 February 1930, New York, USA"],
    ["Died", "23 October 2024"],
    ["Prize", "Nobel Prize in Physics 1972 (shared by three)"],
    ["Affiliation at the time", "Brown University, Providence, USA"],
    ["Education", "Columbia University (Ph.D., 1954)"],
    [
      "Career",
      "University of Illinois and Ohio State University, then Brown University from 1958",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Cool a metal to a very low temperature and it becomes a superconductor: its electrical resistance disappears completely. For a long time no one could explain why.",
    },
    {
      title: "How he thought about it",
      body: "At very low temperatures, the electrons interact with the atoms that make up the metal’s crystal. Through that interaction, he reasoned, electrons join up two by two into pairs.",
    },
    {
      title: "How it was confirmed",
      body: "In 1957 Cooper, Bardeen and Schrieffer formulated a theory of superconductivity based on quantum mechanics. It is called the BCS theory, after the initials of the three.",
    },
  ],
  stories: [
    {
      title: "Born in New York",
      body: "He was born in New York in 1930 and studied at Columbia University. From 1958 he did research and taught at Brown University.",
    },
    {
      title: "From physics to the brain",
      body: "He later worked on how the brain and memory function, and became the first director of the centre for neural science that Brown University established in 1973.",
    },
  ],
  impact: {
    lead: "It was the first theory to explain why superconductivity happens. Only what the sources say is listed here.",
    items: [
      {
        label: "BCS theory",
        value: "1957",
        note: "The three formulated a theory of superconductivity based on quantum mechanics.",
      },
    ],
    moneyNote:
      "We did not find any official source that puts a monetary figure on the economic effect of the theory of superconductivity. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

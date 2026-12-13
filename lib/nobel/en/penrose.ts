import type { NobelEn } from "./types";

// ロジャー・ペンローズの英語版。日本語のページ（laureates/penrose.ts）の訳。新しい事実は足していない。

export const PENROSE_EN: NobelEn = {
  tagline:
    "A British mathematician and physicist who used mathematics to show black holes form naturally. As a child he loved making gadgets with moving parts.",
  data: [
    ["Born", "8 August 1931, Colchester, United Kingdom"],
    ["Prize", "Nobel Prize in Physics 2020 (one half of the prize)"],
    ["Affiliation at the time", "University of Oxford (United Kingdom)"],
    ["Education", "1952 University College London (mathematics); 1957 doctorate, University of Cambridge"],
    ["Career", "Research fellow, St John’s College, Cambridge; professor, University of Oxford"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "A black hole is an object whose gravity is so strong that not even light can escape. But whether such objects really form in nature, and what lies at the center of our galaxy, were mysteries.",
    },
    {
      title: "How he thought about it",
      body: "In January 1965 Penrose used mathematics to show that black holes form naturally according to general relativity. From the early 1990s Genzel’s and Ghez’s groups studied the motion of stars around the center of the Milky Way (Sagittarius A*).",
    },
    {
      title: "How it was confirmed",
      body: "Stars near the center race around an invisible object about four million times the Sun’s mass, packed into a region no larger than our solar system. The Nobel Foundation’s announcement says a supermassive black hole is currently the only known explanation.",
    },
  ],
  stories: [
    {
      title: "A homemade puzzle",
      body: "As a student he cut a six-piece puzzle that forms a regular tetrahedron; graduate students took five hours or more to solve it.",
    },
    {
      title: "Moving gadgets",
      body: "As a child he made gadgets with moving parts, such as a perpetual calendar, a moon clock and pop-up books with his own stories.",
    },
    {
      title: "Impossible figures",
      body: "Inspired by Escher’s art, he devised “impossible objects.”",
    },
  ],
  impact: {
    lead: "Black hole research deepens our understanding of gravity and raises new cosmic puzzles. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Proof that black holes form",
        value: "January 1965",
        note: "He showed with mathematics that black holes form naturally.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

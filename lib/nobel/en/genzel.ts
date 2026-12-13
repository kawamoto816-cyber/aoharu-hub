import type { NobelEn } from "./types";

// ラインハルト・ゲンツェルの英語版。日本語のページ（laureates/genzel.ts）の訳。新しい事実は足していない。

export const GENZEL_EN: NobelEn = {
  tagline:
    "A German astronomer who studied stars around the Milky Way’s center and found evidence of a supermassive black hole. As a young man he was a javelin thrower.",
  data: [
    ["Born", "24 March 1952, Bad Homburg, Germany"],
    ["Prize", "Nobel Prize in Physics 2020 (one quarter each with Ghez)"],
    ["Affiliation at the time", "Max Planck Institute for Extraterrestrial Physics (Germany) and UC Berkeley (United States)"],
    ["Education", "University of Freiburg; 1978 doctorate, University of Bonn"],
    ["Career", "1978–80 Harvard-Smithsonian Center for Astrophysics; UC Berkeley; from 1986 director, Max Planck Institute for Extraterrestrial Physics"],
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
      title: "A javelin thrower",
      body: "He was one of Germany’s best young javelin throwers and trained with the national junior team.",
    },
    {
      title: "Mountain hiking",
      body: "He loves mountain hiking; in 2002 he walked more than 200 miles along a mountain trail.",
    },
    {
      title: "Polishing mirrors",
      body: "In the lab he polished telescope mirrors himself.",
    },
  ],
  impact: {
    lead: "Black hole research deepens our understanding of gravity and raises new cosmic puzzles. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The object at the galaxy’s center",
        value: "From the early 1990s",
        note: "He studied the motion of stars around the galaxy’s center.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

import type { NobelEn } from "./types";

// セルジュ・アロシュの英語版。日本語のページ（laureates/haroche.ts）の訳。新しい事実は足していない。

export const HAROCHE_EN: NobelEn = {
  tagline:
    "A French physicist who developed ways to trap particles of light between mirrors and study them without destroying them. As a schoolboy he calculated rocket speeds.",
  data: [
    ["Born", "11 September 1944, Casablanca, Morocco"],
    ["Prize", "Nobel Prize in Physics 2012 (one half each with Wineland)"],
    ["Affiliation at the time", "Collège de France and École Normale Supérieure (Paris, France)"],
    ["Education", "1963–67 École Normale Supérieure, Paris; 1971 doctorate, University of Paris VI"],
    ["Career", "From 1972 Stanford; from 1973 CNRS and ENS; 1975 professor, Paris VI; from 2000 professor, Collège de France"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Single atoms and particles of light have strange “quantum” properties unlike ordinary objects. But touching their surroundings destroys those properties quickly, so isolating and studying just one was very hard.",
    },
    {
      title: "How he thought about it",
      body: "From the late 1970s Wineland developed ways to trap electrically charged atoms (ions) and measure and control them with light. From the 1980s Haroche developed ways to trap particles of light (photons) between mirrors and measure them by sending atoms through.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says these methods may lead to a new kind of quantum computer and clocks more than a hundred times more precise than today’s caesium clocks.",
    },
  ],
  stories: [
    {
      title: "Rocket calculations",
      body: "Using calculus from school, he worked out rocket escape speeds and satellite orbits, and realized nature follows mathematical laws.",
    },
    {
      title: "An edible laser",
      body: "In Schawlow’s Stanford lab he played with new lasers; Schawlow once tried to make an “edible” laser from brightly colored jelly.",
    },
  ],
  impact: {
    lead: "Handling single quantum particles opened paths to quantum computers and precise clocks. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Trapping photons",
        value: "From the 1980s",
        note: "He developed ways to trap particles of light between mirrors and study them.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

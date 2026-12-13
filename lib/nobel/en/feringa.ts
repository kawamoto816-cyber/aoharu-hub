import type { NobelEn } from "./types";

// ベルナルト・フェリンガの英語版。日本語のページ（laureates/feringa.ts）の訳。新しい事実は足していない。

export const FERINGA_EN: NobelEn = {
  tagline:
    "A Dutch chemist who built the first molecular motor that keeps spinning in one direction. As a child he grew three-metre sunflowers.",
  data: [
    ["Born", "18 May 1951, Barger-Compascuum, the Netherlands"],
    ["Prize", "Nobel Prize in Chemistry 2016 (one third each with Sauvage and Stoddart)"],
    ["Affiliation at the time", "University of Groningen (the Netherlands)"],
    ["Education", "1978 doctorate, University of Groningen"],
    ["Career", "About 6.5 years at an oil company’s research labs; from 1984 University of Groningen (professor 1987)"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Machines are made of parts that rotate and slide. Can parts that move like that be made at the scale of molecules?",
    },
    {
      title: "How he thought about it",
      body: "In 1983 Sauvage linked two ring-shaped molecules like a chain (a catenane). In 1991 Stoddart threaded a ring onto a thin axle and showed it could move along it (a rotaxane). In 1999 Feringa made the first molecular motor, with a molecular blade spinning continually in one direction.",
    },
    {
      title: "How it was confirmed",
      body: "Feringa’s group used molecular motors to rotate a glass cylinder 10,000 times larger and designed a nanocar. The Nobel Foundation’s announcement says molecular machines will most likely be used in new materials, sensors and energy storage.",
    },
  ],
  stories: [
    {
      title: "A border playground",
      body: "He grew up on a farm by the German border and made the wild land across it his playground.",
    },
    {
      title: "Three-metre sunflowers",
      body: "As a child he grew three-metre sunflowers and wondered how peat was formed.",
    },
    {
      title: "Fun chemistry",
      body: "His high-school chemistry teacher made chemistry fun with colors, smells and beautiful crystals.",
    },
  ],
  impact: {
    lead: "Molecular machines opened a new world in chemistry. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Molecular motor",
        value: "1999",
        note: "He built the first molecular motor that keeps spinning in one direction.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

import type { NobelEn } from "./types";

// フレーザー・ストッダートの英語版。日本語のページ（laureates/stoddart.ts）の訳。新しい事実は足していない。

export const STODDART_EN: NobelEn = {
  tagline:
    "A British-born chemist who made molecules with a ring threaded on an axle that can move along it. As a child he loved jigsaw puzzles.",
  data: [
    ["Born", "24 May 1942, Edinburgh, United Kingdom"],
    ["Prize", "Nobel Prize in Chemistry 2016 (one third each with Sauvage and Feringa)"],
    ["Affiliation at the time", "Northwestern University (United States)"],
    ["Education", "1964 University of Edinburgh; 1966 doctorate, Edinburgh"],
    ["Career", "Queen’s University, Canada; University of Sheffield; a chemical company lab; University of Birmingham; UCLA; Northwestern University"],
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
      title: "Jigsaw puzzles",
      body: "As a child he was hooked on jigsaw puzzles, which he says led to his interest in molecular shapes and connections and his love of construction sets.",
    },
  ],
  impact: {
    lead: "Molecular machines opened a new world in chemistry. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Rotaxane",
        value: "1991",
        note: "He threaded a ring onto an axle and showed it could move along it.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

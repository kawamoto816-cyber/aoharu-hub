import type { NobelEn } from "./types";

// マーティン・カープラスの英語版。日本語のページ（laureates/karplus.ts）の訳。新しい事実は足していない。

export const KARPLUS_EN: NobelEn = {
  tagline:
    "A chemist who created ways to compute the motion of complex molecules. As a teenager he was enthralled by tiny creatures under a microscope.",
  data: [
    ["Born", "15 March 1930, Vienna, Austria"],
    ["Died", "28 December 2024, Cambridge, Massachusetts, United States"],
    ["Prize", "Nobel Prize in Chemistry 2013 (one third each with Levitt and Warshel)"],
    ["Affiliation at the time", "University of Strasbourg (France) and Harvard University (United States)"],
    ["Education", "Harvard; 1953 doctorate, California Institute of Technology"],
    ["Career", "1953–55 University of Oxford; from 1955 University of Illinois; from 1960 Columbia University; later Harvard University"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Chemists once built molecular models from plastic balls and sticks; now they use computers. But doing everything with quantum calculations only worked for small molecules.",
    },
    {
      title: "How he thought about it",
      body: "In the 1970s Karplus, Levitt and Warshel created methods that calculate the large, slow-moving parts of a molecule with Newton’s classical physics and only the key parts where bonds change with quantum physics.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says the methods are used to simulate how drugs bind their target proteins, catalysts that clean exhaust, and photosynthesis in green leaves.",
    },
  ],
  stories: [
    {
      title: "Tiny creatures",
      body: "As a teenager he was so fascinated by rotifers under a microscope that he would not leave them even for meals.",
    },
    {
      title: "Bird watching",
      body: "After free library lectures he joined bird-watching trips and learned to identify birds by their field marks.",
    },
    {
      title: "Fixing with nail polish",
      body: "The Illinois computer read paper tape; mistakes were fixed by filling in the wrong holes with nail polish.",
    },
  ],
  impact: {
    lead: "Computing molecules became as important a tool as experiments in chemistry. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Multiscale models",
        value: "1970s",
        note: "They created methods combining classical and quantum physics to compute molecules.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

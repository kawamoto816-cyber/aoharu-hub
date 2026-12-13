import type { NobelEn } from "./types";

// ダドリー・ハーシュバックの英語版。日本語のページ（laureates/herschbach.ts）の訳。新しい事実は足していない。

export const HERSCHBACH_EN: NobelEn = {
  tagline:
    "A chemist who started the method of crossing streams of molecules to study the instant of a chemical reaction. As a boy he watched the stars from a tree.",
  data: [
    ["Born", "18 June 1932, San Jose, California, United States"],
    ["Prize", "Nobel Prize in Chemistry 1986 (one third each with Lee and Polanyi)"],
    ["Affiliation at the time", "Harvard University (United States)"],
    ["Education", "1954: Stanford University (mathematics); 1955: master’s in chemistry from the same university; 1958: doctorate, Harvard University"],
    ["Career", "1959: University of California, Berkeley; from 1963: professor at Harvard University"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In a chemical reaction, molecules collide and new molecules form. But exactly what happens at the moment of collision was not known in detail.",
    },
    {
      title: "How he thought about it",
      body: "Toward the end of the 1960s Herschbach began a method of causing reactions by crossing streams of molecules. Two streams of molecules with fixed energy (molecular beams) are made to cross, and reactions happen where they meet. By measuring the motion, mass and energy of the molecules produced, the course of the reaction was mapped.",
    },
    {
      title: "How it was confirmed",
      body: "A new field called “reaction dynamics,” which studies the instant when a reaction happens, was born. The Nobel Foundation’s announcement says it helps in understanding the chemistry of burning and of the atmosphere.",
    },
  ],
  stories: [
    {
      title: "An observatory in a tree",
      body: "At age nine an astronomy article in a magazine drew him to science. He made star maps and watched the stars from a tree in his yard.",
    },
    {
      title: "A home with an orchard",
      body: "As a boy, at a home with an orchard, he milked a cow, fed chickens and pigs, and picked fruit in summer.",
    },
    {
      title: "Study over football",
      body: "Thanks to his high school chemistry teacher he became fascinated by chemistry. In 1950 he entered Stanford on an academic scholarship rather than a football scholarship.",
    },
  ],
  impact: {
    lead: "Methods for studying the instant of reaction greatly advanced understanding of chemical reactions. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The crossed molecular beam method",
        value: "Late 1960s",
        note: "He caused reactions by crossing streams of molecules and studied them by measuring the products.",
      },
      {
        label: "Harvard University",
        value: "From 1963",
        note: "He served as a professor of chemistry at Harvard University.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

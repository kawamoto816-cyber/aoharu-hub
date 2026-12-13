import type { NobelEn } from "./types";

// クラウス・フォン・クリッツィングの英語版。日本語のページ（laureates/klitzing.ts）の訳。新しい事実は足していない。

export const KLITZING_EN: NobelEn = {
  tagline:
    "A physicist who found that when a strong magnetic force acts on electrons in a thin layer, how easily electricity flows changes in exact, staircase-like steps.",
  data: [
    ["Born", "28 June 1943, Schroda (now Poland)"],
    ["Prize", "Nobel Prize in Physics 1985 (sole laureate)"],
    ["Affiliation at the time", "Max Planck Institute for Solid State Research (Stuttgart, Germany)"],
    ["Education", "1969: physics diploma, Technical University of Braunschweig; 1972: doctorate, University of Würzburg"],
    ["Career", "1969–80: University of Würzburg; 1980–84: professor at the Technical University of Munich; from 1985: director of the Max Planck Institute for Solid State Research"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "When electricity flows through a metal strip and a magnetic force acts at right angles to it, a sideways voltage appears. This is the “Hall effect,” found more than 100 years earlier. What happens, then, with electrons moving in a very thin layer?",
    },
    {
      title: "How he thought about it",
      body: "In 1980 von Klitzing experimented with a thin layer of electrons formed at the very clean boundary between a metal and a semiconductor. As he changed the strong magnetic force, he found that how easily electricity flows changes in separate steps, like a staircase, at whole-number multiples of a fixed number.",
    },
    {
      title: "How it was confirmed",
      body: "The heights of the steps were extremely exact, off by less than one part in ten million. The Nobel Foundation’s announcement says the effect can serve as a standard for electrical resistance and provides a new way to measure an important constant of nature.",
    },
  ],
  stories: [
    {
      title: "Physics at Braunschweig",
      body: "From 1962 he studied physics at the Technical University of Braunschweig and received his diploma in 1969.",
    },
    {
      title: "Oxford and Grenoble",
      body: "While at the University of Würzburg he did research in Oxford, England, and at a strong-magnet laboratory in Grenoble, France.",
    },
    {
      title: "Director of an institute",
      body: "From January 1985, the year of the prize, he became director of the Max Planck Institute for Solid State Research in Stuttgart.",
    },
  ],
  impact: {
    lead: "The quantum Hall effect became a very exact yardstick for electricity. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Discovery of the quantum Hall effect",
        value: "1980",
        note: "He found that in a thin layer of electrons, how easily electricity flows changes in steps.",
      },
      {
        label: "A standard of electrical resistance",
        value: "Studied in several countries",
        note: "The Nobel Foundation’s announcement says measurement laboratories in several countries were studying the effect as a standard.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

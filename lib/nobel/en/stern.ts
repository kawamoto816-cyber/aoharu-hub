import type { NobelEn } from "./types";

// オットー・シュテルンの英語版。日本語のページ（laureates/stern.ts）の訳。新しい事実は足していない。

export const STERN_EN: NobelEn = {
  tagline:
    "He developed the method of sending atoms and molecules out as a narrow stream (a molecular ray) to study their properties. He showed that a stream of silver atoms splits in two inside a magnet.",
  photoAlt: "Black-and-white portrait photograph of a man with a moustache",
  photoCaption: "Otto Stern (around 1940)",
  data: [
    ["Born", "17 February 1888, Sohrau, Germany (now Żory, Poland)"],
    ["Died", "17 August 1969"],
    ["Prize", "Nobel Prize in Physics 1943 (sole laureate; awarded in 1944)"],
    [
      "Affiliation at the time",
      "Carnegie Institute of Technology (Pittsburgh, United States)",
    ],
    ["Education", "University of Breslau (doctorate 1912)"],
    [
      "Career",
      "1912: worked with Einstein at the University of Prague; 1923–1933: Professor, University of Hamburg; 1933: moved to the Carnegie Institute of Technology in the United States",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In quantum theory it was held that electrons and atoms can take only certain separate states of energy and motion. Could that be confirmed by experiment?",
    },
    {
      title: "How he thought about it",
      body: "From around 1919 Stern turned to experiment and developed the method of sending atoms and molecules out as a narrow stream (a molecular ray) to study their properties. This method became a powerful means of studying molecules, atoms and atomic nuclei.",
    },
    {
      title: "How it was confirmed",
      body: "In 1922, together with Gerlach, he passed a stream of silver atoms through a magnetic field whose strength varies from place to place. In the older physics the atoms should have landed spread out, but they split clearly into two lines. This showed that quantum theory is correct. Later he also measured the magnetic moment of the proton (its strength as a tiny magnet).",
    },
  ],
  stories: [
    {
      title: "With Einstein",
      body: "In 1912, the year of his doctorate, he worked with Einstein at the University of Prague, and followed Einstein to Zurich.",
    },
    {
      title: "From theory to experiment",
      body: "At first he wrote papers in theoretical physics, but from around 1919 his interest moved to experimental physics.",
    },
    {
      title: "A prize presented the following year",
      body: "The Physics Prize for 1943 was not decided in that year’s selection, and was awarded to Stern in the following year, 1944.",
    },
  ],
  impact: {
    lead: "The molecular ray method became an important tool for studying the properties of atoms and atomic nuclei. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Experiment with a stream of silver atoms",
        value: "1922",
        note: "The stream split in two, showing that quantum theory is correct.",
      },
      {
        label: "The wave nature of atoms and molecules",
        value: "With hydrogen and helium",
        note: "He produced interference with molecular rays, showing that atoms and molecules have the properties of waves.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

import type { NobelEn } from "./types";

// ジャン・ペランの英語版。日本語のページ（laureates/perrin.ts）の訳。新しい事実は足していない。
// 3つ目の話は、戦争にかかわる部分を訳していない（ノーベル賞ページの決まり）。

export const PERRIN_EN: NobelEn = {
  tagline:
    "By experiment he studied the jiggling of small particles in water (Brownian motion) and the way particles settle, and showed beyond doubt that atoms and molecules really exist.",
  photoAlt: "Black-and-white portrait photograph of a man with a beard",
  photoCaption: "Jean Perrin (1926)",
  data: [
    ["Born", "30 September 1870, Lille, France"],
    ["Died", "17 April 1942, New York, United States"],
    ["Prize", "Nobel Prize in Physics 1926 (sole laureate)"],
    ["Affiliation at the time", "Sorbonne University (University of Paris)"],
    ["Education", "École Normale Supérieure (doctorate 1897)"],
    [
      "Career",
      "1897: lecturer, University of Paris; 1910–1940: Professor, University of Paris",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "There was an idea that matter is made of particles (atoms and molecules) too small to see. But do those particles really exist? Showing it by experiment was difficult.",
    },
    {
      title: "How he thought about it",
      body: "Einstein had reasoned that “Brownian motion,” the jiggling of small particles in water, is caused by water molecules striking them. Perrin set out to confirm this by experiment.",
    },
    {
      title: "How it was confirmed",
      body: "In 1908 he showed that small particles suspended in a liquid do not all sink to the bottom but are distributed in a fixed proportion according to height (sedimentation equilibrium). From this, Avogadro’s number could be calculated, and it was shown beyond doubt that matter is made of particles.",
    },
  ],
  stories: [
    {
      title: "What cathode rays are",
      body: "In his early research he showed that “cathode rays,” which travel through a vacuum tube, are particles carrying negative electricity.",
    },
    {
      title: "The book “Atoms”",
      body: "His book “Atoms” (Les Atomes), written in 1913, had sold 30,000 copies by 1936.",
    },
    {
      title: "Founding institutions for science",
      body: "He founded the French National Centre for Scientific Research (CNRS) and the science museum Palais de la Découverte. In 1940 he went to the United States, where he died in 1942. In 1948 his remains were returned to France and buried in the Panthéon.",
    },
  ],
  impact: {
    lead: "Perrin’s experiments were decisive in showing that atoms and molecules really exist. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Experiment on sedimentation equilibrium",
        value: "1908",
        note: "He studied how particles in a liquid are distributed.",
      },
      {
        label: "Copies of the book “Atoms”",
        value: "30,000",
        note: "Copies sold from its publication in 1913 to 1936.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

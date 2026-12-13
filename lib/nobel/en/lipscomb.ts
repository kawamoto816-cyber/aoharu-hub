import type { NobelEn } from "./types";

// ウィリアム・リプスコムの英語版。日本語のページ（laureates/lipscomb.ts）の訳。新しい事実は足していない。

export const LIPSCOMB_EN: NobelEn = {
  tagline:
    "A chemist who studied the shapes of “boranes,” substances made of boron and hydrogen, with X-rays and, together with calculation, deepened understanding of how atoms bond. He also played the clarinet.",
  data: [
    ["Born", "9 December 1919, Cleveland, Ohio, United States"],
    ["Died", "14 April 2011, Cambridge, Massachusetts, United States"],
    ["Prize", "Nobel Prize in Chemistry 1976 (sole laureate)"],
    ["Affiliation at the time", "Harvard University (United States)"],
    [
      "Education",
      "University of Kentucky; 1941: graduate school at the California Institute of Technology (turned to chemistry under Linus Pauling)",
    ],
    ["Career", "1946: University of Minnesota; 1959: Harvard University"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Boranes are substances made of boron and hydrogen; they react vigorously with other substances and can bring about a variety of reactions. How, then, are the atoms in a borane connected?",
    },
    {
      title: "How he thought about it",
      body: "From the 1950s Lipscomb studied what boranes are made of and, using methods based on X-rays, mapped out their shapes (structures).",
    },
    {
      title: "How it was confirmed",
      body: "Combining this with quantum-mechanical calculations, he also predicted how boranes react under various conditions. This research deepened understanding of how atoms bond within molecules.",
    },
  ],
  stories: [
    {
      title: "Growing up in Kentucky",
      body: "He was born in Cleveland, Ohio, and moved to Kentucky in 1920. He lived in Lexington until he finished university.",
    },
    {
      title: "From physics to chemistry",
      body: "At graduate school at the California Institute of Technology he first studied physics. Early in 1942, drawn by Linus Pauling, he returned to chemistry.",
    },
    {
      title: "Tennis and the clarinet",
      body: "He enjoyed tennis and classical chamber music. In chamber music he played the clarinet.",
    },
  ],
  impact: {
    lead: "His research on the structure of boranes deepened understanding of how atoms bond (the chemical bond). Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Research on borane structures",
        value: "From the 1950s",
        note: "He studied the structure and reactions of boranes with X-ray methods and quantum-mechanical calculations.",
      },
      {
        label: "Harvard University",
        value: "From 1959",
        note: "He moved to Harvard University and later also pursued research on the three-dimensional shapes of enzymes.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

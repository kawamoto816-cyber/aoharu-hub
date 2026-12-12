import type { NobelEn } from "./types";

// シリル・ヒンシェルウッドの英語版。日本語のページ（laureates/hinshelwood.ts）の訳。新しい事実は足していない。

export const HINSHELWOOD_EN: NobelEn = {
  tagline:
    "He studied in what order and under what conditions chemical reactions proceed. In particular he examined by theory “chain reactions,” in which one reaction leads on to the next.",
  photoAlt:
    "Black-and-white portrait photograph of a man in a striped suit",
  photoCaption: "Cyril Hinshelwood (around 1956)",
  data: [
    [
      "Born",
      "1897, London, United Kingdom (19 May according to the “Facts” page; 19 June according to the biographical page)",
    ],
    ["Died", "9 October 1967"],
    ["Prize", "Nobel Prize in Chemistry 1956 (with Semenov; one half)"],
    ["Affiliation at the time", "University of Oxford (United Kingdom)"],
    ["Education", "University of Oxford"],
    [
      "Career",
      "1921–1937: Tutor, Trinity College, Oxford; 1937: Professor of Chemistry, University of Oxford; 1955–1960: President of the Royal Society",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In a chemical reaction, atoms and molecules are rearranged into new combinations. When the molecules formed in a reaction react at once with molecules already present, a “chain reaction” occurs in which one reaction leads on to the next. A burning fire is one example.",
    },
    {
      title: "How he thought about it",
      body: "In the 1930s Hinshelwood examined by theory under what conditions and in what order chain reactions proceed.",
    },
    {
      title: "How it was confirmed",
      body: "The results he derived from theory agreed with what was actually observed in the reaction between hydrogen and oxygen. Later he also studied the chemical changes inside bacterial cells and explained in chemical terms how bacteria respond to changes in their surroundings.",
    },
  ],
  stories: [
    {
      title: "A speaker of many languages",
      body: "He could speak many languages. His hobbies were painting, collecting Chinese ceramics and foreign literature.",
    },
    {
      title: "A book on the speed of reactions",
      body: "In 1926 he wrote a book called The Kinetics of Chemical Change. A fourth edition appeared in 1940.",
    },
    {
      title: "A book on bacteria",
      body: "In 1946 he published a book on the chemical changes inside bacterial cells. This research became important for later work on antibiotics and medicines.",
    },
  ],
  impact: {
    lead: "He clarified by theory how chemical reactions proceed, chain reactions in particular. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Theory of chain reactions",
        value: "1930s",
        note: "He examined by theory the conditions and order in which chain reactions occur.",
      },
      {
        label: "Hydrogen and oxygen",
        value: "Theory and observation agreed",
        note: "The theoretical results agreed with observations of the reaction between hydrogen and oxygen.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

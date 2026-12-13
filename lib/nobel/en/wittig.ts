import type { NobelEn } from "./types";

// ゲオルク・ウィッティヒの英語版。日本語のページ（laureates/wittig.ts）の訳。新しい事実は足していない。

export const WITTIG_EN: NobelEn = {
  tagline:
    "A chemist who found a reaction (the Wittig reaction) that uses compounds of phosphorus and carbon to make compounds with carbon–carbon double bonds. Vitamin A can also be made with this reaction.",
  data: [
    ["Born", "16 June 1897, Berlin, Germany"],
    ["Died", "26 August 1987, Heidelberg, West Germany"],
    ["Prize", "Nobel Prize in Chemistry 1979 (one half each with Brown)"],
    ["Affiliation at the time", "University of Heidelberg (Germany)"],
    ["Education", "Studied chemistry at the University of Marburg and obtained a doctorate"],
    [
      "Career",
      "1932: Technical University of Braunschweig; 1937: University of Freiburg; 1944: University of Tübingen; later the University of Heidelberg (professor emeritus from 1967)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In chemical reactions, molecules become new compounds. So even compounds not found in nature can be made in the laboratory. How, then, can the carbon compounds one wants be made well?",
    },
    {
      title: "How he thought about it",
      body: "In 1953 Wittig found that when a compound of phosphorus and carbon is reacted with another carbon compound, a compound with at least one carbon–carbon double bond is formed.",
    },
    {
      title: "How it was confirmed",
      body: "With this method, substances that work in living bodies can be made. For example, vitamin A can also be made by people using this reaction.",
    },
  ],
  stories: [
    {
      title: "A textbook of stereochemistry",
      body: "In 1930 he wrote a textbook of stereochemistry, which deals with the spatial arrangement of molecules.",
    },
    {
      title: "Reactions of alkali metals",
      body: "His main research was on reactions of organic compounds involving alkali metals such as sodium and lithium.",
    },
    {
      title: "To Heidelberg",
      body: "After teaching at several universities, he became a professor at the University of Heidelberg, and professor emeritus from 1967.",
    },
  ],
  impact: {
    lead: "As a way of making carbon–carbon double bonds, the Wittig reaction greatly advanced organic synthesis. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The Wittig reaction",
        value: "1953",
        note: "He found a reaction that makes compounds with carbon–carbon double bonds using compounds of phosphorus and carbon.",
      },
      {
        label: "University of Heidelberg",
        value: "Professor emeritus from 1967",
        note: "He served as a professor at the University of Heidelberg.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

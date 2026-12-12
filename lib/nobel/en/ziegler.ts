import type { NobelEn } from "./types";

// カール・チーグラーの英語版。日本語のページ（laureates/ziegler.ts）の訳。新しい事実は足していない。

export const ZIEGLER_EN: NobelEn = {
  tagline:
    "A German chemist who devised a method, using aluminium compounds as catalysts, of extending the long molecular chains of plastics one unit at a time.",
  data: [
    ["Born", "26 November 1898, Helsa (near Kassel), Germany"],
    ["Died", "12 August 1973"],
    ["Prize", "Nobel Prize in Chemistry 1963 (with Natta; one half)"],
    [
      "Affiliation at the time",
      "Max Planck Institute for Coal Research (Mülheim an der Ruhr, Germany)",
    ],
    ["Education", "Graduated from the University of Marburg, 1920"],
    [
      "Career",
      "Lecturer, University of Heidelberg; 1936: Professor, University of Halle; 1943–1969: Director of the Max Planck Institute for Coal Research",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Plastics are made of very large molecules in which small molecules are linked together like a long chain. How can such chains be made?",
    },
    {
      title: "How he thought about it",
      body: "In 1953 Ziegler devised a method of making the chains using aluminium compounds as catalysts. A catalyst speeds up a reaction but does not become part of the final product.",
    },
    {
      title: "How it was confirmed",
      body: "Thanks to the arrangement of the electrons around the aluminium, molecules are attracted and slip in between the chain and the aluminium atom. In this way the chain grows one unit at a time.",
    },
  ],
  stories: [
    {
      title: "Teaching in Chicago",
      body: "In 1936 he lectured as a visiting professor at the University of Chicago in the United States.",
    },
    {
      title: "An early award",
      body: "In 1935 he received the Liebig Medal for his research on carbon compounds.",
    },
    {
      title: "His family’s professions",
      body: "He married in 1922. His daughter became a doctor of medicine, and his son a physicist and patent attorney.",
    },
  ],
  impact: {
    lead: "He found new catalysts for making the chains of plastics, which also led on to Natta’s research. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Aluminium catalysts",
        value: "1953",
        note: "He devised a method of making chains using aluminium compounds as catalysts.",
      },
      {
        label: "Polyethylene",
        value: "High-density",
        note: "Among other things, he found a way to make high-density polyethylene with mixed catalysts.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

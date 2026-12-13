import type { NobelEn } from "./types";

// ウィリアム・ノールズの英語版。日本語のページ（laureates/knowles.ts）の訳。新しい事実は足していない。

export const KNOWLES_EN: NobelEn = {
  tagline:
    "A chemist whose one-form catalysts opened the way to factory production of a Parkinson’s medicine. He did his research at a company laboratory.",
  data: [
    ["Born", "1 June 1917, Taunton, Massachusetts, United States"],
    ["Died", "13 June 2012, Chesterfield, Missouri, United States"],
    ["Prize", "Nobel Prize in Chemistry 2001 (one quarter each with Ryoji Noyori)"],
    ["Affiliation at the time", "Formerly Monsanto Company (St. Louis, United States); retired 1986"],
    ["Education", "1939: Harvard University; 1942: doctorate, Columbia University"],
    ["Career", "From 1942: Monsanto (St. Louis from 1944); retired 1986"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Many molecules exist in two mirror-image forms, like a right and a left hand. In the body often only one form works, and the other can even be harmful. The Nobel Foundation’s announcement cites the thalidomide disaster of the 1960s.",
    },
    {
      title: "How he thought about it",
      body: "A catalyst with only one form makes only the desired form of a molecule. In 1968 Knowles showed this for reactions that add hydrogen. In the 1970s Sharpless developed similar catalysts for reactions that add oxygen (oxidation). One catalyst molecule can make millions of the desired molecules.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says Knowles’s method led to factory production of the Parkinson’s medicine L-DOPA, and such methods are used to make antibiotics and heart medicines. Half of the 2001 chemistry prize was shared by Knowles and Ryoji Noyori, and the other half went to Sharpless.",
    },
  ],
  stories: [
    {
      title: "Ice on snowy days",
      body: "As a boy, the only time he could get free ice for physics experiments was when it snowed.",
    },
    {
      title: "A ship without an engine",
      body: "One summer he sailed a large engine-free schooner from the United States to the Baltic.",
    },
    {
      title: "A mountain cabin",
      body: "He spent summers at a cabin in Wyoming, enjoying fishing, hiking and biking.",
    },
  ],
  impact: {
    lead: "Catalysts that make only one form became an important technology for making medicines. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Adding hydrogen",
        value: "1968",
        note: "He showed reactions adding hydrogen with a one-form catalyst.",
      },
      {
        label: "L-DOPA",
        value: "Factory production",
        note: "It led to factory production of a Parkinson’s medicine.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

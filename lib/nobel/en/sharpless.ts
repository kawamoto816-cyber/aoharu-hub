import type { NobelEn } from "./types";

// バリー・シャープレスの英語版。日本語のページ（laureates/sharpless.ts）の訳。新しい事実は足していない。

export const SHARPLESS_EN: NobelEn = {
  tagline:
    "A chemist who developed one-form catalysts for reactions that add oxygen. He received the chemistry prize again in 2022. He loves fishing.",
  data: [
    ["Born", "28 April 1941, Philadelphia, Pennsylvania, United States"],
    ["Prize", "Nobel Prize in Chemistry 2001 (one half of the prize); Nobel Prize in Chemistry again in 2022"],
    ["Affiliation at the time", "The Scripps Research Institute (La Jolla, United States)"],
    ["Education", "1963: Dartmouth College; 1968: doctorate, Stanford University"],
    ["Career", "Taught at the Massachusetts Institute of Technology; from 1990: Scripps Research Institute"],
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
      title: "Off to the shore",
      body: "Fishing was his passion; his high-school yearbook said, “I’m going to the Shore.”",
    },
    {
      title: "A dog in the lab",
      body: "His dog Lionel was a regular visitor to his MIT lab.",
    },
  ],
  impact: {
    lead: "Catalysts that make only one form became an important technology for making medicines. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Oxidation reactions",
        value: "1970s",
        note: "He developed one-form catalysts for reactions that add oxygen.",
      },
      {
        label: "A second prize",
        value: "2022",
        note: "He received the Nobel Prize in Chemistry again in 2022.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

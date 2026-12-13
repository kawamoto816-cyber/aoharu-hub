import type { NobelEn } from "./types";

// アハメッド・ズウェイルの英語版。日本語のページ（laureates/zewail.ts）の訳。新しい事実は足していない。

export const ZEWAIL_EN: NobelEn = {
  tagline:
    "An Egyptian-born chemist who turned ultra-short laser flashes into the “world’s fastest camera” to watch atoms move during chemical reactions.",
  data: [
    ["Born", "26 February 1946, Damanhur, Egypt"],
    ["Died", "2 August 2016, Pasadena, California, United States"],
    ["Prize", "Nobel Prize in Chemistry 1999 (sole laureate)"],
    ["Affiliation at the time", "California Institute of Technology (United States)"],
    ["Education", "Alexandria University; 1974: doctorate, University of Pennsylvania"],
    ["Career", "From 1974: University of California, Berkeley; from 1976: California Institute of Technology"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In a chemical reaction, atoms come apart and join together. The moment in between is extremely short and could not be seen before.",
    },
    {
      title: "How he thought about it",
      body: "From the end of the 1980s, Zewail used laser flashes lasting only femtoseconds (a millionth of a billionth of a second) to study how atoms move during a reaction. The Nobel Foundation’s announcement likens it to watching in “slow motion” with the world’s fastest camera.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says the method helps research on how catalysts work, designing molecular electronic components, life processes, and how medicines are produced.",
    },
  ],
  stories: [
    {
      title: "Mechanics problems",
      body: "He enjoyed solving tricky mechanics problems, such as the forces on a car going uphill.",
    },
    {
      title: "Spelling Feynman",
      body: "At his Caltech interview he misspelled Feynman’s name on the board. When he said, “you know how to spell Feynman,” the audience laughed.",
    },
  ],
  impact: {
    lead: "Femtochemistry opened new ways to study how reactions happen. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Femtochemistry",
        value: "Late 1980s",
        note: "He began studying atoms’ motion during reactions with ultra-short laser flashes.",
      },
      {
        label: "Linus Pauling Chair",
        value: "From 1990",
        note: "He continued his research at Caltech.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

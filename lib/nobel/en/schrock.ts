import type { NobelEn } from "./types";

// リチャード・シュロックの英語版。日本語のページ（laureates/schrock.ts）の訳。新しい事実は足していない。

export const SCHROCK_EN: NobelEn = {
  tagline:
    "An American chemist who first made an efficient metal catalyst for metathesis. As a child he caught frogs at ponds and built huts in the woods.",
  data: [
    ["Born", "4 January 1945, Berne, Indiana, United States"],
    ["Prize", "Nobel Prize in Chemistry 2005 (one third each with Chauvin and Grubbs)"],
    ["Affiliation at the time", "Massachusetts Institute of Technology (United States)"],
    ["Education", "University of California, Riverside; 1971 doctorate, Harvard University"],
    ["Career", "1971–72 University of Cambridge; 1972–75 DuPont; from 1975 MIT"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Carbon atoms in organic molecules are sometimes joined by double bonds. Breaking and joining these bonds to build new molecules at will was difficult.",
    },
    {
      title: "How he thought about it",
      body: "In 1971 Chauvin explained the mechanism of a reaction (metathesis) in which, with the help of metal-containing catalysts, double bonds break and re-form so atom groups swap partners. The Nobel Foundation’s announcement compares this to dancers changing partners.",
    },
    {
      title: "How it was confirmed",
      body: "In 1990 Schrock made an efficient metal catalyst, and in 1992 Grubbs made an even easier catalyst that is stable in air. The Nobel Foundation’s announcement says the method helps make medicines and advanced plastics more simply, efficiently and with less environmental impact.",
    },
  ],
  stories: [
    {
      title: "Shelves for test tubes",
      body: "At eight he got a chemistry set and built his own shelves for test tubes and beakers.",
    },
    {
      title: "Ponds and woods",
      body: "He fished, caught frogs and snakes at ponds, and built huts in the woods.",
    },
    {
      title: "A science fair",
      body: "He won a prize at a regional science fair with a project on osmosis in sea urchin eggs.",
    },
  ],
  impact: {
    lead: "Metathesis became an important method for greener production. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "An efficient catalyst",
        value: "1990",
        note: "He made an efficient metal catalyst for metathesis.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

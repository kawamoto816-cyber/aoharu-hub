import type { NobelEn } from "./types";

// イヴ・ショーバンの英語版。日本語のページ（laureates/chauvin.ts）の訳。新しい事実は足していない。

export const CHAUVIN_EN: NobelEn = {
  tagline:
    "A French chemist who explained the mechanism of the metathesis reaction in 1971. He said he chose chemistry “rather by chance.”",
  data: [
    ["Born", "10 October 1930, Menin, Belgium"],
    ["Died", "27 January 2015, Tours, France"],
    ["Prize", "Nobel Prize in Chemistry 2005 (one third each with Grubbs and Schrock)"],
    ["Affiliation at the time", "Institut Français du Pétrole (Rueil-Malmaison, France)"],
    ["Education", "A chemistry school"],
    ["Career", "Worked in industry; from 1960 Institut Français du Pétrole; retired 1995, then a lab in Lyon"],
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
      title: "Barges on the river",
      body: "As a child he watched river barges pulled by horses or by people with ropes from his bedroom window.",
    },
    {
      title: "Chemistry by chance",
      body: "He said he chose chemistry “rather by chance” and did not consider himself a brilliant student.",
    },
  ],
  impact: {
    lead: "Metathesis became an important method for greener production. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Mechanism of metathesis",
        value: "1971",
        note: "He explained how metal catalysts make atom groups swap partners.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

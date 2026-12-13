import type { NobelEn } from "./types";

// ロバート・グラブスの英語版。日本語のページ（laureates/grubbs.ts）の訳。新しい事実は足していない。

export const GRUBBS_EN: NobelEn = {
  tagline:
    "An American chemist who made easy-to-use metathesis catalysts that are stable in air. As a child he spent his pocket money on nails to build with scrap wood.",
  data: [
    ["Born", "27 February 1942, Kentucky, United States"],
    ["Died", "19 December 2021, Duarte, California, United States"],
    ["Prize", "Nobel Prize in Chemistry 2005 (one third each with Chauvin and Schrock)"],
    ["Affiliation at the time", "California Institute of Technology (United States)"],
    ["Education", "University of Florida (first in agricultural chemistry); 1968 doctorate in chemistry, Columbia University"],
    ["Career", "Stanford University; 1969–78 Michigan State University; from 1978 California Institute of Technology"],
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
      title: "Nails, not candy",
      body: "As a child he spent his money on nails, not candy, to build things from scrap wood.",
    },
    {
      title: "Chemistry that smells better",
      body: "After a summer job in an animal-nutrition lab, he was glad to move to organic chemistry, which “smelled much better.”",
    },
  ],
  impact: {
    lead: "Metathesis became an important method for greener production. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "An easy catalyst",
        value: "1992",
        note: "He made a metathesis catalyst that is stable in air.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

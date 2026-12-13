import type { NobelEn } from "./types";

// アジズ・サンジャルの英語版。日本語のページ（laureates/sancar.ts）の訳。新しい事実は足していない。

export const SANCAR_EN: NobelEn = {
  tagline:
    "A Turkish-born scientist who revealed how ultraviolet damage to DNA is repaired. In high school he was a soccer goalkeeper.",
  data: [
    ["Born", "8 September 1946, Savur, Turkey"],
    ["Prize", "Nobel Prize in Chemistry 2015 (one third each with Lindahl and Modrich)"],
    ["Affiliation at the time", "University of North Carolina at Chapel Hill (United States)"],
    ["Education", "From 1963 Istanbul University medical school; 1977 doctorate, University of Texas at Dallas"],
    ["Career", "1969–71 practiced medicine; from 1977 Yale; from 1982 University of North Carolina"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Our DNA is damaged every day by ultraviolet light and chemical reactions in the body. In the early 1970s Lindahl showed DNA decays far faster than thought, so fast that life could not exist without repair.",
    },
    {
      title: "How he thought about it",
      body: "The three revealed, at the molecular level, how cells monitor and repair DNA damage. Lindahl studied how damaged bases are replaced, Sancar how ultraviolet damage is repaired, and Modrich how copying errors are corrected.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says the copy-error repair system reduces mistakes about a thousandfold, and this knowledge can be used, for example, to develop new cancer treatments.",
    },
  ],
  stories: [
    {
      title: "Chasing baby goats",
      body: "As a child he looked after baby goats, which ran faster than he did, and spent hours hunting runaways.",
    },
    {
      title: "Goalkeeper",
      body: "He was goalkeeper for his high-school team, and once his teammates carried him on their shoulders after key saves.",
    },
    {
      title: "Almond blossoms",
      body: "Seeing an orchard of almond trees in bloom, he thought paradise must look like that.",
    },
  ],
  impact: {
    lead: "Revealing how DNA is repaired deepened understanding of how life protects itself. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Repairing UV damage",
        value: "1983",
        note: "He revealed how DNA damaged by ultraviolet light is repaired.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

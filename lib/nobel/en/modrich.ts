import type { NobelEn } from "./types";

// ポール・モドリッチの英語版。日本語のページ（laureates/modrich.ts）の訳。新しい事実は足していない。

export const MODRICH_EN: NobelEn = {
  tagline:
    "An American scientist who revealed how copying errors in DNA are corrected. A tiger cub once spent time in his lab.",
  data: [
    ["Born", "13 June 1946, Raton, New Mexico, United States"],
    ["Prize", "Nobel Prize in Chemistry 2015 (one third each with Lindahl and Sancar)"],
    ["Affiliation at the time", "Howard Hughes Medical Institute and Duke University School of Medicine (United States)"],
    ["Education", "Entered MIT in 1964; 1973 doctorate, Stanford University"],
    ["Career", "From 1976 Duke University"],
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
      title: "A lab in the Rockies",
      body: "At 17 he joined a summer program at a high-altitude lab in the Rockies, dating trees and collecting glacier water.",
    },
    {
      title: "A national science fair",
      body: "His high-school science project went to the National Science Fair and earned an honorable mention.",
    },
    {
      title: "A tiger cub in the lab",
      body: "In 1979 a newborn Bengal tiger cub was in his care for six months and became a celebrity in his lab.",
    },
  ],
  impact: {
    lead: "Revealing how DNA is repaired deepened understanding of how life protects itself. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Mismatch repair",
        value: "1989",
        note: "He revealed how errors made when copying DNA are corrected.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

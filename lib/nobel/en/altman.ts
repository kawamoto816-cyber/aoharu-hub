import type { NobelEn } from "./types";

// シドニー・アルトマンの英語版。日本語のページ（laureates/altman.ts）の訳。新しい事実は足していない。

export const ALTMAN_EN: NobelEn = {
  tagline:
    "He found that the part doing an enzyme’s work was RNA, not protein. At 13 he was thrilled by a book about the periodic table.",
  data: [
    ["Born", "7 May 1939, Montreal, Canada"],
    ["Died", "5 April 2022, Rockleigh, New Jersey, United States"],
    ["Prize", "Nobel Prize in Chemistry 1989 (one half each with Cech)"],
    ["Affiliation at the time", "Yale University (United States)"],
    ["Education", "Massachusetts Institute of Technology (physics); graduate school at the University of Colorado (biophysics)"],
    ["Career", "After Harvard University and the MRC Laboratory of Molecular Biology in Cambridge, England, from 1971 Yale University (professor 1980)"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Chemical reactions in living things are helped by “enzymes.” For a long time all enzymes were thought to be proteins. RNA was thought to be something that carries genetic information.",
    },
    {
      title: "How he thought about it",
      body: "In 1978 Altman studied an enzyme in E. coli that cuts RNA. The enzyme was made of protein and RNA, and stopped working when the RNA was removed. He later showed that the RNA alone can do the cutting.",
    },
    {
      title: "How it was confirmed",
      body: "That RNA can also act as an enzyme was a surprising discovery. Such RNA is called a “ribozyme.” The Nobel Foundation’s announcement says it may be usable in treatment as “gene shears” that cut harmful RNA, and that it gives clues to how life began.",
    },
  ],
  stories: [
    {
      title: "A book on the periodic table",
      body: "At about 13 he was given a book on the periodic table and saw for the first time the beauty of scientific theory and its power to predict.",
    },
    {
      title: "A class in the last semester",
      body: "In his last semester at MIT he took a short course in molecular biology and was introduced to how heredity works.",
    },
    {
      title: "Into biophysics",
      body: "In Colorado, on the advice of the physicist Gamow, he joined a biophysics laboratory.",
    },
  ],
  impact: {
    lead: "The discovery that RNA can act as an enzyme changed how we think about the workings of life. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "An RNA enzyme",
        value: "From 1978",
        note: "He showed that in an E. coli enzyme, the RNA part does the cutting.",
      },
      {
        label: "Ribozymes",
        value: "About 100 kinds",
        note: "The Nobel Foundation’s announcement says nearly 100 RNA enzymes were known by the time of the prize.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

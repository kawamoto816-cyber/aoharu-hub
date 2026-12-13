import type { NobelEn } from "./types";

// ルイス・ルロワールの英語版。日本語のページ（laureates/leloir.ts）の訳。新しい事実は足していない。

export const LELOIR_EN: NobelEn = {
  tagline:
    "An Argentine scientist who found that molecules in which a nucleotide is joined to a sugar (sugar nucleotides) are essential for turning one sugar into another and for making glycogen and starch.",
  data: [
    ["Born", "6 September 1906, Paris, France (in Buenos Aires from the age of two)"],
    ["Died", "2 December 1987"],
    ["Prize", "Nobel Prize in Chemistry 1970 (sole laureate)"],
    [
      "Affiliation at the time",
      "Institute for Biochemical Research (Buenos Aires, Argentina)",
    ],
    ["Education", "1932: qualified as a physician, University of Buenos Aires"],
    [
      "Career",
      "1932: Institute of Physiology; 1936: Cambridge, United Kingdom; 1944: St. Louis, United States; later Director of the Institute for Biochemical Research",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Carbohydrates (sugars and starch) are very important for living things to stay alive. The question was how carbohydrates are made in living bodies and how they are changed into other forms.",
    },
    {
      title: "How he thought about it",
      body: "In 1949 Leloir found that when one sugar is changed into another, a molecule in which a nucleotide (a molecule that is also a building block of DNA) is joined to a sugar is needed. This is a “sugar nucleotide.”",
    },
    {
      title: "How it was confirmed",
      body: "Sugar nucleotides also act as sugar donors when glycogen, starch and table sugar (sucrose) are made. He also showed that the pathways by which carbohydrates are made do not simply retrace the pathways of their breakdown in reverse, but go through different steps.",
    },
  ],
  stories: [
    {
      title: "An Argentine born in Paris",
      body: "He was born in Paris to Argentine parents and lived in Buenos Aires from the age of two.",
    },
    {
      title: "From physician to researcher",
      body: "He qualified as a physician at the University of Buenos Aires in 1932 and in the same year began research under Houssay.",
    },
    {
      title: "Learning in laboratories around the world",
      body: "He did research in Hopkins’s laboratory in Cambridge, United Kingdom, in 1936 and in the Coris’ laboratory in St. Louis, United States, in 1944.",
    },
  ],
  impact: {
    lead: "He clarified how sugars are made and changed in the body. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Sugar nucleotides",
        value: "1949",
        note: "He found that a molecule of a nucleotide joined to a sugar is needed for one sugar to be changed into another.",
      },
      {
        label: "Glycogen and starch",
        value: "Sugar donors in their making",
        note: "He showed that sugar nucleotides take part in making glycogen and starch.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

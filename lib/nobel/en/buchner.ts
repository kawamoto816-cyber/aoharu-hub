import type { NobelEn } from "./types";

// エドゥアルト・ブフナーの英語版。日本語のページ（laureates/buchner.ts）の訳。新しい事実は足していない。

export const BUCHNER_EN: NobelEn = {
  tagline:
    "He showed that alcohol forms from sugar with nothing but the juice pressed from yeast, even without living yeast. Fermentation turned out to be the work not of a “vital force” but of substances that cells make (enzymes).",
  photoAlt:
    "Black-and-white portrait of a man with white hair and a beard, with a signature below",
  photoCaption: "Eduard Buchner (1907)",
  data: [
    ["Born", "20 May 1860, Munich, Germany"],
    ["Died", "13 August 1917, Focșani, Romania (during the First World War)"],
    ["Prize", "Nobel Prize in Chemistry 1907 (sole laureate)"],
    ["Affiliation at the time", "Agricultural College, Berlin"],
    [
      "Education",
      "University of Munich (chemistry under Baeyer, botany under Nägeli). 1888: doctorate",
    ],
    [
      "Career",
      "University of Kiel; 1896: University of Tübingen; 1898: professor at the Agricultural College in Berlin. Later the University of Breslau and the University of Würzburg",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Yeast makes alcohol from sugar (alcoholic fermentation). Until then it was thought that living yeast cells are needed for fermentation, and that fermentation is “an expression of life.” According to the award ceremony speech, even Pasteur had not been able to extract the substance of fermentation that yeast makes.",
    },
    {
      title: "How he thought about it",
      body: "Buchner ground up yeast cells and obtained the juice pressed from them. There is no living yeast in this juice. He did the first experiment in 1893 but broke off, and in 1896 he resumed the research at the institute where his brother Hans was.",
    },
    {
      title: "How it was confirmed",
      body: "In 1897, when a sugar solution was mixed with the juice, which contained no living yeast, alcohol formed. He concluded that fermentation is brought about not by the living cell itself but by a substance the cell makes, an “enzyme.” Even when the cells were destroyed, the substance of fermentation remained.",
    },
  ],
  stories: [
    {
      title: "A brother ten years older",
      body: "After their father died in 1872, his brother Hans, ten years older, made it possible for Buchner to study at school. His first paper too (1885, on fermentation and oxygen) was research done under his brother’s guidance.",
    },
    {
      title: "Told that “nothing will come of it”",
      body: "In 1893 he did his first experiment in breaking up yeast cells, but the laboratory’s board judged that “nothing will be achieved,” and the research stopped for three years.",
    },
    {
      title: "A book with his brother",
      body: "In 1903, with his brother Hans and others, he wrote a book on fermentation by yeast juice. His brother later became known as a bacteriologist.",
    },
  ],
  impact: {
    lead: "Learning that the chemical reactions of the body can be made to happen outside living cells was a great step for biochemistry. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Year of the discovery",
        value: "1897",
        note: "He found that yeast extract (containing no living yeast) can make alcohol from a sugar solution.",
      },
      {
        label: "How long the research stopped",
        value: "3 years",
        note: "After the first experiment in 1893, the research was broken off for three years.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of the discovery of cell-free fermentation. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

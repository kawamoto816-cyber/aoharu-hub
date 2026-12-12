import type { NobelEn } from "./types";

// ハンス・フィッシャーの英語版。日本語のページ（laureates/hfischer.ts）の訳。新しい事実は足していない。

export const HFISCHER_EN: NobelEn = {
  tagline:
    "He made clear the structure of “haem,” the basis of the red pigment of blood, and in 1929 synthesised haemin artificially. He also studied chlorophyll, the green pigment of leaves.",
  photoAlt: "Black-and-white portrait photograph of a man",
  photoCaption: "Hans Fischer (1930)",
  data: [
    ["Born", "27 July 1881, Höchst, Germany"],
    ["Died", "31 March 1945, Munich, Germany"],
    ["Prize", "Nobel Prize in Chemistry 1930 (sole laureate)"],
    ["Affiliation at the time", "Technical University of Munich"],
    [
      "Education",
      "1904: degree in chemistry, University of Marburg; 1908: M.D., Munich",
    ],
    [
      "Career",
      "1916: Professor, University of Innsbruck (succeeding Windaus); 1918: University of Vienna; 1921: Professor, Technical University of Munich (succeeding Wieland)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Haemoglobin, which carries oxygen in the blood, is made of the protein globin and a part called “haem.” Chlorophyll, which is important in the photosynthesis of plants, is also a pigment. What is the structure of these pigments?",
    },
    {
      title: "How he thought about it",
      body: "Fischer studied the structure of the pigments of blood, bile and leaves, and the chemistry of a substance called “pyrrole.” He aimed to make natural pigments artificially.",
    },
    {
      title: "How it was confirmed",
      body: "He made clear how the haem part is built up, and in 1929 succeeded in synthesising haemin artificially. The synthesis of bilirubin, the pigment of bile, is also regarded as an especially important achievement.",
    },
  ],
  stories: [
    {
      title: "Chemistry and medicine at the same time",
      body: "He studied chemistry and medicine at the same time at the universities of Lausanne and Marburg. He held both a degree in chemistry and an M.D.",
    },
    {
      title: "Succeeding laureates",
      body: "He became professor in succession to Windaus at the University of Innsbruck and to Wieland at the Technical University of Munich. In Berlin he also worked under Emil Fischer.",
    },
  ],
  impact: {
    lead: "Research on the pigments of blood and leaves became a foundation for knowing important substances that work inside living things. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Synthesis of haemin",
        value: "1929",
        note: "He made the basis of the blood pigment artificially.",
      },
      {
        label: "Professor at the Technical University of Munich",
        value: "From 1921",
        note: "He was Professor of Organic Chemistry until his death.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

import type { NobelEn } from "./types";

// イレーヌ・ジョリオ＝キュリーの英語版。日本語のページ（laureates/joliotcurie.ts）の訳。新しい事実は足していない。

export const JOLIOTCURIE_EN: NobelEn = {
  tagline:
    "Together with her husband, Frédéric Joliot, she was the first to create radioactive elements artificially. Her mother was Marie Curie and her father Pierre Curie: two generations of the family received Nobel Prizes.",
  photoAlt: "Black-and-white portrait photograph of a woman",
  photoCaption: "Irène Joliot-Curie (1935)",
  data: [
    ["Born", "12 September 1897, Paris, France"],
    ["Died", "17 March 1956, Paris, France"],
    [
      "Prize",
      "Nobel Prize in Chemistry 1935 (one half each with her husband, Frédéric Joliot)",
    ],
    ["Affiliation at the time", "Institut du Radium (Paris)"],
    ["Education", "Faculty of Science, University of Paris (doctorate 1925)"],
    [
      "Career",
      "1937: Professor, Faculty of Science, University of Paris; 1946: Director of the Institut du Radium",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "It was known that elements that give off radiation (radioactive elements), such as radium, exist in nature. Then can radioactive elements be made artificially?",
    },
    {
      title: "How they thought about it",
      body: "In 1934 Irène and Frédéric directed alpha particles (helium nuclei) at a thin sheet of aluminium. Traces of a new kind of radiation then appeared in an instrument called the cloud chamber.",
    },
    {
      title: "How it was confirmed",
      body: "Even after the alpha particles were stopped, the aluminium went on giving off radiation. Atoms of aluminium had turned into phosphorus that gives off radiation (a radioactive isotope of phosphorus). For the first time in history, a radioactive element had been created artificially.",
    },
  ],
  stories: [
    {
      title: "Nobel Prizes in two generations",
      body: "Her father, Pierre Curie, and her mother, Marie Curie, also received Nobel Prizes. Irène did her research at the Institut du Radium, which her parents had founded.",
    },
    {
      title: "Research as a couple",
      body: "In 1926 she married Frédéric Joliot, and the two continued their research together. They had a daughter, Hélène, and a son, Pierre.",
    },
    {
      title: "For the position of women",
      body: "She took a strong interest in women’s role in society and in their education, and joined organisations working for these aims.",
    },
  ],
  impact: {
    lead: "The discovery of artificial radioactivity opened the way to making new radioactive elements artificially. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Discovery of artificial radioactivity",
        value: "1934",
        note: "Aluminium turned into phosphorus that gives off radiation.",
      },
      {
        label: "Doctoral thesis",
        value: "1925",
        note: "Research on the alpha rays of polonium.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

import type { NobelEn } from "./types";

// リヒャルト・ヴィルシュテッターの英語版。日本語のページ（laureates/willstatter.ts）の訳。新しい事実は足していない。

export const WILLSTATTER_EN: NobelEn = {
  tagline:
    "He studied “chlorophyll,” the pigment that makes leaves look green, and showed that magnesium is essential to it. He also studied the pigments of flowers and fruit (anthocyanins).",
  photoAlt: "Black-and-white portrait photograph of a man with a beard",
  photoCaption: "Richard Willstätter (1912)",
  data: [
    ["Born", "13 August 1872, Karlsruhe, Germany"],
    ["Died", "3 August 1942, near Locarno, Switzerland"],
    ["Prize", "Nobel Prize in Chemistry 1915 (sole laureate)"],
    [
      "Affiliation at the time",
      "Kaiser Wilhelm Institute for Chemistry (Berlin-Dahlem), University of Berlin",
    ],
    ["Education", "Studied chemistry under Baeyer at the University of Munich"],
    [
      "Career",
      "1902: associate professor at the University of Munich; 1905: Federal Polytechnic in Zurich; 1912: the institute in Berlin-Dahlem",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Leaves look green because they contain a pigment called chlorophyll. Then what substance is chlorophyll made of? Does it differ from one kind of plant to another?",
    },
    {
      title: "How he thought about it",
      body: "From 1906 to 1914 Willstätter studied the chemical structure of chlorophyll. He found that the chlorophyll of many different plants is the same, but is a mixture of two kinds, and he isolated each in pure form.",
    },
    {
      title: "How it was confirmed",
      body: "He showed that magnesium is essential to the structure of chlorophyll. He also pointed out the relation between chlorophyll and haemoglobin, found in the red blood cells.",
    },
  ],
  stories: [
    {
      title: "The colours of flowers and fruit",
      body: "From about 1912 he studied “anthocyanins,” the pigments that give flowers and fruit their colour.",
    },
    {
      title: "Research on alkaloids in his youth",
      body: "When young, he studied the structure of substances found in plants (alkaloids) and worked on making them artificially. Later he also took up research on how enzymes work and on photosynthesis.",
    },
    {
      title: "His last years in Switzerland",
      body: "In protest at growing discrimination against Jews, he resigned from his university in 1924. In 1938, with the help of a former student, he escaped from Germany to Switzerland. He spent his last three years in Switzerland writing his autobiography.",
    },
  ],
  impact: {
    lead: "The research on chlorophyll became a foundation for understanding the workings of photosynthesis through chemistry. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Research on chlorophyll",
        value: "1906–1914",
        note: "The period in which he studied the chemical structure of chlorophyll.",
      },
      {
        label: "Kinds of chlorophyll",
        value: "Two",
        note: "He found that the chlorophyll of many plants is the same, and is a mixture of two kinds.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of the research on chlorophyll. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

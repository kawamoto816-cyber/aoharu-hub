import type { NobelEn } from "./types";

// パウル・カラーの英語版。日本語のページ（laureates/karrer.ts）の訳。新しい事実は足していない。

export const KARRER_EN: NobelEn = {
  tagline:
    "He made clear the structure of the “carotenoids,” the yellow pigments of plants, and showed that they are turned into vitamin A in the body. He also determined the structure of vitamin B2.",
  photoAlt:
    "Black-and-white photograph of a white-haired man in a suit seated at a table",
  photoCaption: "Paul Karrer (1958)",
  data: [
    ["Born", "21 April 1889, Moscow, Russia (his parents were Swiss)"],
    ["Died", "18 June 1971"],
    ["Prize", "Nobel Prize in Chemistry 1937 (one half each with Haworth)"],
    ["Affiliation at the time", "University of Zurich (Switzerland)"],
    ["Education", "University of Zurich (under Werner; doctorate 1911)"],
    [
      "Career",
      "1912: chemist under Ehrlich in Frankfurt; 1919: Professor of Chemistry, University of Zurich",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "It had become clear that the body needs the substances called vitamins. But the molecular structure of not a single vitamin was yet known.",
    },
    {
      title: "How he thought about it",
      body: "Karrer studied plant pigments, especially the yellow carotenoids. He showed that some of them are turned into vitamin A in the bodies of animals. In 1930 he determined the correct structural formula of beta-carotene, the precursor of vitamin A.",
    },
    {
      title: "How it was confirmed",
      body: "In 1931 he isolated vitamin A from cod liver oil and determined its constitution. Vitamin A became the first vitamin whose structure was determined. In 1933 he also determined the structure of vitamin B2 and made it possible to produce it artificially.",
    },
  ],
  stories: [
    {
      title: "A Swiss born in Moscow",
      body: "His parents were Swiss, and Karrer was born in Moscow. In 1892 the family returned to Switzerland.",
    },
    {
      title: "A textbook translated into six languages",
      body: "The textbook of organic chemistry he wrote in 1930 went through 13 editions and was translated into English, Italian, Spanish, French, Polish and Japanese.",
    },
    {
      title: "More than 1,000 papers",
      body: "In wide-ranging research on vitamins, plant pigments, amino acids, carbohydrates and more, he wrote more than 1,000 papers.",
    },
  ],
  impact: {
    lead: "Making clear the structure of vitamins led to making vitamins artificially. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "First vitamin whose structure was determined",
        value: "Vitamin A (1931)",
        note: "He isolated it from cod liver oil and determined its constitution.",
      },
      {
        label: "Number of papers",
        value: "More than 1,000",
        note: "On vitamins, plant pigments, amino acids and more.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

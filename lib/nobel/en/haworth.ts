import type { NobelEn } from "./types";

// ノーマン・ハースの英語版。日本語のページ（laureates/haworth.ts）の訳。新しい事実は足していない。

export const HAWORTH_EN: NobelEn = {
  tagline:
    "He made clear the molecular structure of carbohydrates such as sugars, starch and cellulose. He also determined the structure of vitamin C, opening the way to making vitamin C artificially.",
  photoAlt: "Black-and-white portrait photograph of a man in a suit",
  photoCaption: "Norman Haworth",
  data: [
    ["Born", "19 March 1883, Chorley, Lancashire, United Kingdom"],
    ["Died", "19 March 1950"],
    ["Prize", "Nobel Prize in Chemistry 1937 (one half each with Karrer)"],
    ["Affiliation at the time", "Birmingham University (United Kingdom)"],
    [
      "Education",
      "University of Manchester (entered 1903, graduated 1906); Göttingen, Germany (doctorate 1910)",
    ],
    [
      "Career",
      "After the University of St Andrews and the University of Durham, 1925–1948: Professor of Chemistry, Birmingham University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Besides carbohydrates, proteins and fats, the body also needs water, salts and the substances called vitamins. Then what molecular structure do carbohydrates such as sugar and starch, and vitamin C, have?",
    },
    {
      title: "How he thought about it",
      body: "Haworth extended the method of reacting sugars with methanol to make labelled derivatives of sugars, and used them to study the structure of sugars. By about 1928 he had made clear the molecular structure of various sugars such as maltose and lactose, and of starch and cellulose.",
    },
    {
      title: "How it was confirmed",
      body: "In 1933 Haworth determined the molecular structure of vitamin C (the substance that prevents scurvy). This result opened the way to making vitamin C artificially. Because vitamin C (ascorbic acid) could be synthesised, the cost of producing it commercially fell greatly.",
    },
  ],
  stories: [
    {
      title: "Into the family trade at 14",
      body: "He left school at 14 and learned the design and manufacture of linoleum (a floor covering) under his father. Working with dyes made him interested in chemistry, and with private tuition he passed the university entrance examination.",
    },
    {
      title: "Degrees in the shortest time",
      body: "At the University of Manchester he studied under Perkin (the son). He took his doctorate in 1910 and the D.Sc. at Manchester in 1911, in the shortest time possible.",
    },
    {
      title: "A book on sugars",
      body: "In 1929 he wrote “The Constitution of Sugars,” a book on the molecular structure of sugars.",
    },
  ],
  impact: {
    lead: "Making clear the structure of carbohydrates and vitamin C led to making vitamin C artificially. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Year he determined the structure of vitamin C",
        value: "1933",
        note: "This result opened the way to making vitamin C artificially.",
      },
      {
        label: "Cost of producing vitamin C",
        value: "Fell greatly",
        note: "The synthesis of ascorbic acid greatly lowered the cost of commercial production.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

import type { NobelEn } from "./types";

// マーティン・エバンズの英語版。日本語のページ（laureates/mjevans.ts）の訳。新しい事実は足していない。

export const MJEVANS_EN: NobelEn = {
  tagline:
    "A British scientist who isolated and grew embryonic stem (ES) cells from early mouse embryos. As a child he hunted for wild orchids.",
  data: [
    ["Born", "1 January 1941, Stroud, United Kingdom"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2007 (one third each with Capecchi and Smithies)"],
    ["Affiliation at the time", "Cardiff University (United Kingdom)"],
    ["Education", "Christ’s College, Cambridge; 1969 doctorate, University College London"],
    ["Career", "University College London; University of Cambridge; from 1999 Cardiff University"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "To learn what a gene does, it helps to study animals in which that gene is switched off or changed. But changing only a chosen gene in mammals was not possible.",
    },
    {
      title: "How he thought about it",
      body: "Capecchi and Smithies showed that a chosen gene can be changed by homologous recombination, in which introduced DNA swaps places with matching DNA in the cell. In 1981 Evans isolated and grew embryonic stem (ES) cells from early mouse embryos. By 1986 these were combined, and in 1989 the first gene-targeted mice were reported.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says more than 10,000 mouse genes have been studied this way, and more than 500 mouse models of human diseases, including cardiovascular and neurodegenerative diseases, diabetes and cancer, have been made.",
    },
  ],
  stories: [
    {
      title: "Wild orchids",
      body: "From about eight he pressed flowers and learned to find every wild orchid species in Kent.",
    },
    {
      title: "Colors of the stars",
      body: "A teacher told the class, “Go out tonight and look up at the stars – they are not all the same colour.”",
    },
    {
      title: "Old science books and aquaria",
      body: "He loved old science books and kept aquaria at home.",
    },
  ],
  impact: {
    lead: "Gene-targeted mice became an essential tool in medical research. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "ES cells",
        value: "1981",
        note: "He isolated and grew embryonic stem cells from early mouse embryos.",
      },
      {
        label: "Gene-targeted mice",
        value: "1989",
        note: "The first gene-targeted mice were reported.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

import type { NobelEn } from "./types";

// オリバー・スミシーズの英語版。日本語のページ（laureates/smithies.ts）の訳。新しい事実は足していない。

export const SMITHIES_EN: NobelEn = {
  tagline:
    "A British-born scientist who showed, independently of Capecchi, how to change chosen genes. As a child he wanted to be an “inventor,” and he was also a pilot.",
  data: [
    ["Born", "23 June 1925, Halifax, United Kingdom"],
    ["Died", "10 January 2017, Chapel Hill, North Carolina, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2007 (one third each with Capecchi and Evans)"],
    ["Affiliation at the time", "University of North Carolina at Chapel Hill (United States)"],
    ["Education", "Balliol College, Oxford; 1951 doctorate in biochemistry, Oxford"],
    ["Career", "University of Wisconsin; Toronto, Canada; from 1960 University of Wisconsin; then University of North Carolina at Chapel Hill"],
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
      title: "Wanting to be an inventor",
      body: "Reading a comic about an inventor, he decided he wanted to be one. He did not yet know the word “scientist.”",
    },
    {
      title: "Flying",
      body: "He learned to fly gliders and airplanes and logged more than 4,000 hours.",
    },
    {
      title: "Singing in choirs",
      body: "He sang in choirs from childhood and joined choirs at university too.",
    },
  ],
  impact: {
    lead: "Gene-targeted mice became an essential tool in medical research. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Targeting genes",
        value: "1980s",
        note: "He showed disease-causing genes could be changed by targeting.",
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

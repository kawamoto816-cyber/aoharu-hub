import type { NobelEn } from "./types";

// マリオ・カペッキの英語版。日本語のページ（laureates/capecchi.ts）の訳。新しい事実は足していない。

export const CAPECCHI_EN: NobelEn = {
  tagline:
    "An Italian-born scientist who opened the way to gene-targeted mice by swapping in chosen genes. At a new school abroad he painted a huge mural to connect with his class.",
  data: [
    ["Born", "6 October 1937, Verona, Italy"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2007 (one third each with Evans and Smithies)"],
    ["Affiliation at the time", "University of Utah and Howard Hughes Medical Institute (United States)"],
    ["Education", "Antioch College; 1967 doctorate in biophysics, Harvard University"],
    ["Career", "Harvard Medical School; then University of Utah"],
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
      title: "A big mural",
      body: "Starting third grade in a new country, he painted a huge mural of tulips and windmills for a class studying Holland, connecting without words.",
    },
    {
      title: "Wrestling",
      body: "In high school he played football, soccer and baseball and wrestled, and was especially good at wrestling.",
    },
    {
      title: "A new city every three months",
      body: "In college he joined a program that sent him to work in a new city every three months.",
    },
  ],
  impact: {
    lead: "Gene-targeted mice became an essential tool in medical research. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Changing a chosen gene",
        value: "1980s",
        note: "He showed introduced DNA swaps with matching DNA in cells.",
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

import type { NobelEn } from "./types";

// ジョン・ケンドリューの英語版。日本語のページ（laureates/kendrew.ts）の訳。新しい事実は足していない。

export const KENDREW_EN: NobelEn = {
  tagline:
    "Using X-rays, he was the first in the world to work out the arrangement of atoms in “myoglobin,” the protein that stores oxygen in muscle.",
  data: [
    ["Born", "24 March 1917, Oxford, United Kingdom"],
    ["Died", "23 August 1997"],
    ["Prize", "Nobel Prize in Chemistry 1962 (with Perutz; one half)"],
    [
      "Affiliation at the time",
      "Medical Research Council (MRC) Laboratory of Molecular Biology (Cambridge, United Kingdom)",
    ],
    [
      "Education",
      "1939: graduated in chemistry, Trinity College, Cambridge; 1949: doctorate",
    ],
    [
      "Career",
      "1946: research with Perutz in Cambridge; 1954: Royal Institution, London",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Myoglobin is a protein that stores oxygen in muscle cells. But no one had been able to work out how the atoms of a protein are arranged.",
    },
    {
      title: "How he thought about it",
      body: "When X-rays are directed at a crystal, a pattern is formed. By photographing and studying that pattern, the shape of the molecules that make up the crystal can be found. Kendrew studied myoglobin by this method. In 1957 he built a three-dimensional model, and in 1960 he worked out almost the whole structure.",
    },
    {
      title: "How it was confirmed",
      body: "According to the “Facts” page, in 1957 Kendrew became the first person in the world to work out the atomic structure of a protein.",
    },
  ],
  stories: [
    {
      title: "An art historian mother",
      body: "His mother was an art historian who lived for many years in Florence, Italy. His father taught climatology at the University of Oxford.",
    },
    {
      title: "Drawn by Bernal and Pauling",
      body: "He gradually became interested in biology and, especially under the influence of Bernal and Pauling, decided to study the structure of proteins.",
    },
    {
      title: "Music and Italy",
      body: "His pleasures were music, the history of art (especially Italian art) and travelling in Italy.",
    },
  ],
  impact: {
    lead: "He was the first to open the way to working out the arrangement of atoms in proteins. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Atomic structure of a protein",
        value: "1957",
        note: "He worked it out for myoglobin, a first in the world.",
      },
      {
        label: "Almost the whole structure",
        value: "1960",
        note: "He worked out almost the whole structure of myoglobin.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

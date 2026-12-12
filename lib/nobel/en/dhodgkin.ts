import type { NobelEn } from "./types";

// ドロシー・ホジキンの英語版。日本語のページ（laureates/dhodgkin.ts）の訳。新しい事実は足していない。

export const DHODGKIN_EN: NobelEn = {
  tagline:
    "A British chemist who used X-rays to work out the arrangement of atoms in the medicine penicillin and in vitamin B12.",
  data: [
    ["Born", "12 May 1910, Cairo, Egypt"],
    ["Died", "29 July 1994"],
    ["Prize", "Nobel Prize in Chemistry 1964 (sole laureate)"],
    ["Affiliation at the time", "University of Oxford (United Kingdom)"],
    [
      "Education",
      "1928–1932: Somerville College, Oxford; then research under Bernal at the University of Cambridge",
    ],
    [
      "Career",
      "1934: returned to Oxford; 1956: Reader in X-ray Crystallography; 1960: Research Professor of the Royal Society",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "There are substances important to living things, such as the medicine penicillin and vitamin B12. But how their atoms are arranged was not known.",
    },
    {
      title: "How she thought about it",
      body: "When X-rays are directed at a crystal, a pattern is formed. From photographs of it, the structure of the crystal can be determined. Hodgkin combined a great many X-ray photographs with enormous calculations and keen analysis.",
    },
    {
      title: "How it was confirmed",
      body: "She worked out the structure of penicillin in 1946 and that of vitamin B12 in 1956. Vitamin B12 has the most complex structure of all the vitamins.",
    },
  ],
  stories: [
    {
      title: "A book of crystal experiments",
      body: "Her path to becoming a researcher began when, as a child, she was given a chemistry book containing experiments with crystals. She became interested in chemistry from about the age of ten.",
    },
    {
      title: "Drawn to archaeology too",
      body: "In 1923, as a girl, she visited the Sudan and came to love the country. After taking part in an excavation with her parents, she seriously considered giving up chemistry for archaeology.",
    },
    {
      title: "Two happy years in Cambridge",
      body: "She spent the two years of research under Bernal in Cambridge as happy days.",
    },
  ],
  impact: {
    lead: "She determined with X-rays the shapes of important substances such as medicines and vitamins. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The structure of penicillin",
        value: "1946",
        note: "She worked out the structure with many X-ray photographs and calculations.",
      },
      {
        label: "The structure of vitamin B12",
        value: "1956",
        note: "She worked out the most complex structure among the vitamins.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

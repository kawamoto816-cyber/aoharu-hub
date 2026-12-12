import type { NobelEn } from "./types";

// セベロ・オチョアの英語版。日本語のページ（laureates/ochoa.ts）の訳。新しい事実は足していない。

export const OCHOA_EN: NobelEn = {
  tagline:
    "A Spanish-born biochemist who, by studying bacteria, found an enzyme that links together the building blocks (nucleotides) of DNA and RNA.",
  photoAlt:
    "Black-and-white photograph of a man in a white coat holding a glass flask in a laboratory",
  photoCaption: "Severo Ochoa (before 1959)",
  data: [
    ["Born", "24 September 1905, Luarca, Spain"],
    ["Died", "1 November 1993"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1959 (with Kornberg; one half)",
    ],
    [
      "Affiliation at the time",
      "New York University College of Medicine (United States)",
    ],
    [
      "Education",
      "Graduated from the Medical School of the University of Madrid, 1929",
    ],
    [
      "Career",
      "1929: research under Meyerhof in Heidelberg; 1938–1941: University of Oxford; 1942: New York University; 1954: Professor of Biochemistry at the same university",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "DNA and RNA are the substances that carry the hereditary information of living things and determine how the body works. But how they are made, and which enzymes carry this out, was not known.",
    },
    {
      title: "How he thought about it",
      body: "Ochoa studied bacteria together with Grunberg-Manago.",
    },
    {
      title: "How it was confirmed",
      body: "In 1955 they found an enzyme that can link together nucleotides, the building blocks of RNA and DNA. At first it was thought to be the enzyme that makes RNA from the information in DNA, but this later turned out not to be the case. Even so, the enzyme had other important uses.",
    },
  ],
  stories: [
    {
      title: "Drawn by the writings of Cajal",
      body: "Reading the writings of the Spanish neurologist Ramón y Cajal drew him to biology.",
    },
    {
      title: "Around the laboratories of Europe",
      body: "After studying medicine in Madrid, he did research at laboratories in Heidelberg in Germany, in London, and in Plymouth and Oxford in the United Kingdom.",
    },
    {
      title: "Continuing his research in America",
      body: "He crossed to the United States in 1941 and worked with the Coris in St. Louis. He then moved to New York University and became a United States citizen in 1956.",
    },
  ],
  impact: {
    lead: "He opened the way to studying, through enzymes, how DNA and RNA are made. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "An enzyme that links the parts",
        value: "1955",
        note: "From research on bacteria, he found an enzyme that links nucleotides together.",
      },
      {
        label: "Subjects he studied",
        value: "How nucleic acids are made, and more",
        note: "He also studied vitamin B1, the genetic code and the enzymes of the citric acid cycle, among others.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

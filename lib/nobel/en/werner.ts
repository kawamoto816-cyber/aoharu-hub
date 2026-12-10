import type { NobelEn } from "./types";

// アルフレート・ヴェルナーの英語版。日本語のページ（laureates/werner.ts）の訳。新しい事実は足していない。

export const WERNER_EN: NobelEn = {
  tagline:
    "He proposed the “coordination theory,” in which a set number of atoms or molecules are arranged in three dimensions around a central metal atom. He brought three-dimensional thinking (stereochemistry) into inorganic chemistry.",
  photoAlt: "Black-and-white portrait photograph of a man with a moustache",
  photoCaption: "Alfred Werner (about 1915)",
  data: [
    ["Born", "12 December 1866, Mulhouse (Alsace, now France)"],
    ["Died", "15 November 1919, Zurich, Switzerland"],
    ["Prize", "Nobel Prize in Chemistry 1913 (sole laureate)"],
    ["Affiliation at the time", "University of Zurich"],
    ["Education", "Federal Polytechnic in Zurich (graduated 1889); University of Zurich"],
    [
      "Career",
      "1893: associate professor at the University of Zurich; 1895: professor of chemistry at the age of 29",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "At the time there was Kekulé’s idea that the number of “hands” with which an atom bonds (its valence) is fixed. In 1891 Werner thought that the force of bonding acts evenly from the centre of the atom, and rethought how atoms are joined to one another.",
    },
    {
      title: "How he thought about it",
      body: "In 1893 Werner proposed that a set number of atoms or molecules are arranged in three dimensions around a central atom. He named the number around it the “coordination number.” The most common is coordination number 6, in which the surrounding atoms sit at the corners of an octahedron.",
    },
    {
      title: "How it was confirmed",
      body: "From the octahedron idea, he predicted that certain compounds should have two forms that are reversed left to right, as in a mirror. After about 20 years of research, he isolated such compounds in more than 40 series and showed that his idea was right.",
    },
  ],
  stories: [
    {
      title: "His first research at 18",
      body: "He studied in Mulhouse, and at 18 carried out his first chemical research of his own devising.",
    },
    {
      title: "He stayed in Zurich",
      body: "He became a Swiss citizen in 1895. He was invited by universities such as Vienna and Basel, but declined and stayed in Zurich.",
    },
    {
      title: "150 papers",
      body: "According to the biographical page, Werner himself wrote 150 papers. In 1904 he published a textbook on new ideas in inorganic chemistry and on stereochemistry.",
    },
  ],
  impact: {
    lead: "Coordination theory became the foundation for understanding compounds that contain metals (complexes), and opened up stereochemistry in inorganic chemistry. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Optically active complexes",
        value: "Over 40 series",
        note: "The number of series of octahedral complexes with coordination number 6 in which he isolated the left-right reversed forms.",
      },
      {
        label: "Papers",
        value: "150",
        note: "The number of papers Werner himself wrote.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of coordination theory. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

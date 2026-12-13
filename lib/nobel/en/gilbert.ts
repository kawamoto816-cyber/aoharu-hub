import type { NobelEn } from "./types";

// ウォルター・ギルバートの英語版。日本語のページ（laureates/gilbert.ts）の訳。新しい事実は足していない。

export const GILBERT_EN: NobelEn = {
  tagline:
    "He moved from physics to biology and, together with Maxam, created a way of reading the order of DNA’s letters (bases) by chemical methods.",
  data: [
    ["Born", "21 March 1932, Boston, Massachusetts, United States"],
    ["Prize", "Nobel Prize in Chemistry 1980 (one quarter each with Sanger)"],
    [
      "Affiliation at the time",
      "Biological Laboratories, Harvard University (Cambridge, Massachusetts, United States)",
    ],
    [
      "Education",
      "Harvard University (chemistry and physics); 1957: doctorate, University of Cambridge, United Kingdom (under Salam)",
    ],
    [
      "Career",
      "Assistant professor of physics at Harvard University, later moving to biophysics, then biochemistry and molecular biology. From 1974: American Cancer Society Professor of Molecular Biology",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The blueprint of a living thing (its genome) is stored in DNA as a long chain of small parts called nucleotides. To map a genome, the order of these had to be determined.",
    },
    {
      title: "How he thought about it",
      body: "In 1976 Allan Maxam and Gilbert created a method of marking one end of a DNA molecule with a radioactive substance.",
    },
    {
      title: "How it was confirmed",
      body: "Using small amounts of chemicals that react only with particular nucleotides produces DNA fragments of different lengths. Lining these up by electrophoresis reveals the order of the DNA.",
    },
  ],
  stories: [
    {
      title: "A love of minerals and stars",
      body: "As a child he was absorbed in minerals and astronomy, and belonged to a mineral club and an astronomy club. In high school he became interested in chemistry.",
    },
    {
      title: "Atoms at the library",
      body: "In 1949 he was drawn to nuclear physics and read avidly about atom-smashing machines at the Library of Congress.",
    },
    {
      title: "From physics to biology",
      body: "At first he worked on the theory of elementary particles, but in the summer of 1960 he joined Watson’s experiments on messenger RNA and entered the path of biological experiments.",
    },
  ],
  impact: {
    lead: "Methods for reading the order of DNA greatly advanced research into the blueprints of living things. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Reading DNA (with Maxam)",
        value: "1976",
        note: "He created a method of reading the order of DNA using radioactive markers, chemicals and electrophoresis.",
      },
      {
        label: "Isolating a gene switch",
        value: "Mid-1960s",
        note: "He isolated and studied in detail the lactose repressor (something that stops a gene from working).",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

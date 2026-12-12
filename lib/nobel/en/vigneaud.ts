import type { NobelEn } from "./types";

// ヴィンセント・デュ・ヴィニョーの英語版。日本語のページ（laureates/vigneaud.ts）の訳。新しい事実は足していない。

export const VIGNEAUD_EN: NobelEn = {
  tagline:
    "He worked out the sequence of amino acids in “oxytocin,” a sulphur-containing hormone, and went on to succeed in making it artificially.",
  data: [
    ["Born", "18 May 1901, Chicago, United States"],
    ["Died", "11 December 1978"],
    ["Prize", "Nobel Prize in Chemistry 1955 (sole laureate)"],
    ["Affiliation at the time", "Cornell University (United States)"],
    [
      "Education",
      "University of Illinois (graduated 1923; master’s degree 1924); doctorate, University of Rochester, 1927",
    ],
    [
      "Career",
      "1932: Head of the Department of Biochemistry, George Washington University; 1938: Professor and Head of the Department of Biochemistry, Cornell University Medical College",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The element sulphur plays an important role in the substances that make up living bodies and in the chemical changes that take place inside them. Du Vigneaud at first studied the sulphur contained in insulin.",
    },
    {
      title: "How he thought about it",
      body: "He then studied two hormones released by the pituitary gland beneath the brain: oxytocin and vasopressin. Oxytocin is a sulphur-containing hormone that acts in the bodies of humans and other mammals.",
    },
    {
      title: "How it was confirmed",
      body: "In 1953 he isolated oxytocin and worked out its chemical make-up. It became the first peptide hormone whose amino acid sequence was known. He also succeeded in making oxytocin artificially.",
    },
  ],
  stories: [
    {
      title: "Starting in a hospital laboratory",
      body: "After university, from 1924 to 1925, he worked as an assistant in biochemistry at a hospital in Philadelphia.",
    },
    {
      title: "Laboratories abroad",
      body: "As a research fellow he studied under different teachers at Johns Hopkins University in the United States, and at the University of Edinburgh and a hospital in London in the United Kingdom.",
    },
    {
      title: "His trail of sulphur research in a book",
      body: "A series of lectures he gave at Cornell University in 1950 became the book A Trail of Research in Sulphur Chemistry and Metabolism and Related Fields in 1952.",
    },
  ],
  impact: {
    lead: "He worked out the make-up of a hormone and opened the way to making hormones artificially. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Oxytocin",
        value: "1953",
        note: "He isolated it and worked out its chemical make-up. It was the first peptide hormone whose amino acid sequence was known.",
      },
      {
        label: "Making it artificially",
        value: "A first for a polypeptide hormone",
        note: "He succeeded in making oxytocin artificially.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

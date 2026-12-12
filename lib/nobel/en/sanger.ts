import type { NobelEn } from "./types";

// フレデリック・サンガーの英語版。日本語のページ（laureates/sanger.ts）の訳。新しい事実は足していない。

export const SANGER_EN: NobelEn = {
  tagline:
    "He worked out the sequence of amino acids in “insulin,” the hormone that regulates blood sugar. He later also devised a way of reading DNA and received a second Nobel Prize in Chemistry in 1980.",
  photoAlt: "Black-and-white portrait photograph of a smiling man",
  photoCaption: "Frederick Sanger (1958)",
  data: [
    ["Born", "13 August 1918, Rendcomb, United Kingdom"],
    ["Died", "19 November 2013"],
    ["Prize", "Nobel Prize in Chemistry 1958 (sole laureate)"],
    ["Another Nobel Prize", "Nobel Prize in Chemistry 1980"],
    ["Affiliation at the time", "University of Cambridge (United Kingdom)"],
    ["Education", "University of Cambridge (graduated 1939; doctorate 1943)"],
    [
      "Career",
      "1940: began research in the Department of Biochemistry, University of Cambridge; 1951: member of staff of the Medical Research Council",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Proteins are molecules made of amino acids linked together like a chain, and they do important work in the cell. Insulin is a hormone that regulates the amount of sugar in the blood. But the order in which its amino acids are arranged was not yet known.",
    },
    {
      title: "How he thought about it",
      body: "From the 1940s Sanger studied the insulin molecule. He used acid to cut the molecule into small pieces and sorted the pieces by methods called electrophoresis and chromatography.",
    },
    {
      title: "How it was confirmed",
      body: "Through further study he worked out the amino acid sequences of the two chains of insulin. In 1955 he also worked out how the two chains are joined together.",
    },
  ],
  stories: [
    {
      title: "Always at Cambridge",
      body: "He studied at the University of Cambridge, began his research there, and continued to do research at Cambridge ever after.",
    },
    {
      title: "A method for reading DNA",
      body: "After insulin he moved on to research on RNA and DNA. Around 1975 he devised the “dideoxy method” for reading the sequence of DNA.",
    },
    {
      title: "Reading 5,375 letters",
      body: "In 1977 he read the sequence of the 5,375 building blocks (nucleotides) of the DNA of a virus (a phage).",
    },
  ],
  impact: {
    lead: "He opened the way to working out the amino acid sequences of proteins. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The structure of insulin",
        value: "1955",
        note: "He worked out the sequences of the two chains and how they are joined.",
      },
      {
        label: "Length of DNA read",
        value: "5,375 nucleotides (1977)",
        note: "He read the complete DNA sequence of a phage.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

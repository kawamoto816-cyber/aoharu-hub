import type { NobelEn } from "./types";

// マーシャル・ニーレンバーグの英語版。日本語のページ（laureates/nirenberg.ts）の訳。新しい事実は足していない。

export const NIRENBERG_EN: NobelEn = {
  tagline:
    "An American biochemist who showed that RNA made of a single kind of building block produces a chain of a single kind of amino acid, finding the first clue to solving the genetic code.",
  data: [
    ["Born", "10 April 1927, New York, United States"],
    ["Died", "15 January 2010"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1968 (one third)"],
    [
      "Affiliation at the time",
      "National Institutes of Health (NIH), United States",
    ],
    [
      "Education",
      "1952: master’s degree, University of Florida; 1957: doctorate, University of Michigan",
    ],
    [
      "Career",
      "From 1957: National Institutes of Health; 1962: head of the Section of Biochemical Genetics",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In the 1950s it was found that hereditary information passes from DNA to RNA and then to protein. A sequence of three nucleotides in DNA corresponds to one amino acid in a protein. How, then, is this “code” to be read?",
    },
    {
      title: "How he thought about it",
      body: "From 1959 Nirenberg began studying the steps that link DNA, RNA and protein. Together with Matthaei, he set out to read the code using artificial RNA.",
    },
    {
      title: "How it was confirmed",
      body: "When he made a long RNA consisting of a single kind of nucleotide, a long chain consisting of a single kind of amino acid was produced. With this, the first piece of the puzzle of the genetic code fell into place. The rest of the code was worked out in the years that followed.",
    },
  ],
  stories: [
    {
      title: "To Florida",
      body: "In 1939 the family moved to Orlando, Florida. He became interested in biology at an early age.",
    },
    {
      title: "Research on caddis flies",
      body: "His master’s thesis was a study of the life and classification of caddis flies, insects found near water.",
    },
    {
      title: "A chemist wife",
      body: "In 1961 he married Perola Zaltzman, who had studied chemistry at a university in Brazil.",
    },
  ],
  impact: {
    lead: "He found the first clue to solving the genetic code, leading to the later decoding. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Solving the code with artificial RNA",
        value: "With Matthaei",
        note: "He showed that various aspects of the genetic code could be solved using artificial RNA.",
      },
      {
        label: "The first piece",
        value: "One kind of RNA → one kind of amino acid",
        note: "The first piece of the puzzle of the genetic code fell into place.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

import type { NobelEn } from "./types";

// ロバート・ホリーの英語版。日本語のページ（laureates/holley.ts）の訳。新しい事実は足していない。

export const HOLLEY_EN: NobelEn = {
  tagline:
    "An American biochemist who was the first to isolate the “carrier” RNA (tRNA) that transports amino acids, and in 1964 worked out its complete sequence.",
  data: [
    ["Born", "28 January 1922, Urbana, United States"],
    ["Died", "11 February 1993"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1968 (one third)"],
    ["Affiliation at the time", "Cornell University (United States)"],
    [
      "Education",
      "1942: graduated in chemistry, University of Illinois; 1947: doctorate, Cornell University",
    ],
    [
      "Career",
      "From 1948: Cornell University; 1962: Professor of Biochemistry; 1968: Salk Institute",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In the 1950s it was found that hereditary information passes from DNA to RNA to protein. A sequence of three nucleotides (a codon) corresponds to one amino acid.",
    },
    {
      title: "How he thought about it",
      body: "Amino acids are carried to the site of protein-making (the ribosome) by RNA called tRNA. There is a tRNA for each codon. Holley set out to isolate this tRNA.",
    },
    {
      title: "How it was confirmed",
      body: "Holley was the first to isolate tRNA. Over ten years after finding the tRNA that carries alanine, at the end of 1964 he worked out its complete nucleotide sequence.",
    },
  ],
  stories: [
    {
      title: "A family of educators",
      body: "He was one of four children, and both his parents were educators.",
    },
    {
      title: "Schools in several states",
      body: "He attended public schools in Illinois, California and Idaho.",
    },
    {
      title: "A love of the sea and mountains",
      body: "With his wife and son, he especially enjoyed the sea and the mountains.",
    },
  ],
  impact: {
    lead: "He was the first to work out the structure of the RNA that carries amino acids. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Isolating tRNA",
        value: "A first",
        note: "He was the first to succeed in isolating tRNA.",
      },
      {
        label: "Determining the whole sequence",
        value: "End of 1964",
        note: "Over ten years he determined the complete nucleotide sequence of the tRNA that carries alanine.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

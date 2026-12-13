import type { NobelEn } from "./types";

// アーロン・クルーグの英語版。日本語のページ（laureates/klug.ts）の訳。新しい事実は足していない。

export const KLUG_EN: NobelEn = {
  tagline:
    "By combining electron micrographs taken from several directions, he revealed the 3D structure of viruses and chromosomes.",
  data: [
    ["Born", "11 August 1926, Zelvas, Lithuania"],
    ["Died", "20 November 2018"],
    ["Prize", "Nobel Prize in Chemistry 1982 (sole laureate)"],
    ["Affiliation at the time", "MRC Laboratory of Molecular Biology (Cambridge, United Kingdom)"],
    [
      "Education",
      "Durban High School, South Africa; University of the Witwatersrand; master’s at the University of Cape Town; doctorate at the University of Cambridge",
    ],
    [
      "Career",
      "From late 1953: Birkbeck College, London; from 1962: MRC Laboratory of Molecular Biology, Cambridge",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "To study the shape of something with X-ray methods, neatly ordered crystals are needed. But viruses, the material of chromosomes and similar things could not be made into crystals.",
    },
    {
      title: "How he thought about it",
      body: "In the 1960s Klug combined the way of thinking used to study crystals with X-rays with the electron microscope. It is a method of rebuilding a 3D shape by combining pictures taken from several directions.",
    },
    {
      title: "How it was confirmed",
      body: "With this method he studied how DNA and proteins fit together in viruses and in the material of chromosomes (chromatin). In tobacco mosaic virus, for example, a thread of nucleic acid and many identical proteins form a helix.",
    },
  ],
  stories: [
    {
      title: "Growing up in Durban",
      body: "He moved to South Africa at the age of two and grew up in Durban, with its sea and bush.",
    },
    {
      title: "Starting from one book",
      body: "After reading a book about people who studied microbes, he began studying medicine aiming for microbiology. Later he moved on to chemistry, physics and mathematics.",
    },
    {
      title: "Franklin and virus research",
      body: "Around 1953–54 he met Rosalind Franklin at Birkbeck College and joined her research on viruses.",
    },
  ],
  impact: {
    lead: "Even things that cannot be crystallized could now have their 3D structure studied with the electron microscope. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Crystallographic electron microscopy",
        value: "1960s",
        note: "He combined X-ray crystal methods with electron microscopy and studied the structure of viruses and chromosome material.",
      },
      {
        label: "Few electrons, no stain",
        value: "3D images",
        note: "The Nobel Foundation’s announcement says this method gives good images at very low radiation doses and without staining with heavy metals.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

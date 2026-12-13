import type { NobelEn } from "./types";

// ギュンター・ブローベルの英語版。日本語のページ（laureates/blobel.ts）の訳。新しい事実は足していない。

export const BLOBEL_EN: NobelEn = {
  tagline:
    "A physician-scientist who found that proteins carry “address tags” showing where they should go. He loved music and sang Bach in a cathedral.",
  data: [
    ["Born", "21 May 1936, Waltersdorf, Germany (now Niegosławice, Poland)"],
    ["Died", "18 February 2018, New York, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1999 (sole laureate)"],
    ["Affiliation at the time", "Rockefeller University and Howard Hughes Medical Institute (New York, United States)"],
    ["Education", "1960: medical degree, University of Tübingen; 1966: doctorate, University of Wisconsin, US"],
    ["Career", "From 1966: Rockefeller University (Palade’s laboratory)"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Inside a cell, many proteins are made and carried to set places to work. But how a protein knows where to go was not known.",
    },
    {
      title: "How he thought about it",
      body: "In 1971 Blobel proposed that proteins carry built-in signals, like “address tags” or “zip codes,” that show where they should go (the signal hypothesis). In 1975 he described the steps, and in 1980 the general principles of sorting.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says the discovery helps in understanding diseases caused by faulty signals, using cells as “protein factories” to make medicines, and designing drugs that reach particular parts of the cell.",
    },
  ],
  stories: [
    {
      title: "Singing Bach",
      body: "He sang in Bach’s St Matthew Passion in Freiberg Cathedral.",
    },
    {
      title: "Choosing research",
      body: "He found medicine’s unsolved problems more interesting than seeing patients, so he chose research.",
    },
    {
      title: "The foundation of his work",
      body: "He calls the 1945 discovery of the endoplasmic reticulum with the electron microscope at the Rockefeller Institute the foundation of his career.",
    },
  ],
  impact: {
    lead: "The discovery of proteins’ “address tags” greatly advanced understanding of how cells work. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Signal hypothesis",
        value: "1971",
        note: "He proposed that proteins carry signals showing where to go.",
      },
      {
        label: "Sorting principles",
        value: "1980",
        note: "He set out the general principles of protein sorting.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

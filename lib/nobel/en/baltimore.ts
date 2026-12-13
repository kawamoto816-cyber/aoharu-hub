import type { NobelEn } from "./types";

// デビッド・ボルティモアの英語版。日本語のページ（laureates/baltimore.ts）の訳。新しい事実は足していない。

export const BALTIMORE_EN: NobelEn = {
  tagline:
    "He found that the genetic material of viruses made of RNA can enter a cell’s DNA through the action of “reverse transcriptase.”",
  data: [
    ["Born", "7 March 1938, New York, United States"],
    ["Died", "6 September 2025, Woods Hole, Massachusetts, United States"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1975 (one third each with Dulbecco and Temin)",
    ],
    [
      "Affiliation at the time",
      "Massachusetts Institute of Technology (MIT, United States)",
    ],
    [
      "Education",
      "1960: graduated from Swarthmore College (chemistry); 1964: doctorate, Rockefeller University",
    ],
    [
      "Career",
      "1965–68: Salk Institute; 1968: MIT (Professor 1972); later President of the California Institute of Technology (from 1997)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Dulbecco had shown that the genetic material (DNA) of tumour viruses can enter the genes of a cell. Could viruses whose genetic material is made of RNA also enter a cell’s DNA?",
    },
    {
      title: "How he thought about it",
      body: "Baltimore and Temin, working independently, found that RNA viruses can also enter a cell’s DNA. The enzyme that acts at that point is called “reverse transcriptase.”",
    },
    {
      title: "How it was confirmed",
      body: "Genetic information had been thought to flow in only one direction, from DNA to RNA. The finding that it can pass from RNA to DNA meant this idea had to be reconsidered.",
    },
  ],
  stories: [
    {
      title: "A summer at a laboratory",
      body: "As a high-school student he spent a summer at a research laboratory, which led him to choose biology.",
    },
    {
      title: "From chemistry to molecular biology",
      body: "At college he wrote his research thesis in chemistry. A summer spent at Cold Spring Harbor led him into molecular biology.",
    },
    {
      title: "At the Salk Institute, where Dulbecco was",
      body: "From 1965 to 1968, at the Salk Institute, he pursued his own research for the first time while working in association with Dulbecco.",
    },
  ],
  impact: {
    lead: "The discovery of reverse transcriptase prompted a rethinking of how genetic information flows. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The action of reverse transcriptase",
        value: "Prize in 1975",
        note: "He found that RNA viruses can also enter a cell’s DNA through the action of reverse transcriptase.",
      },
      {
        label: "Professor at MIT",
        value: "1972",
        note: "He became Professor of Biology at the Massachusetts Institute of Technology.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

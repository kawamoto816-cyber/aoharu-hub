import type { NobelEn } from "./types";

// スタンリー・プルシナーの英語版。日本語のページ（laureates/prusiner.ts）の訳。新しい事実は足していない。

export const PRUSINER_EN: NobelEn = {
  tagline:
    "A physician-scientist who found that a protein with a changed shape, neither virus nor bacterium, can pass on disease, and named it the “prion.”",
  data: [
    ["Born", "28 May 1942, Des Moines, Iowa, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1997 (sole laureate)"],
    ["Affiliation at the time", "University of California School of Medicine, San Francisco (United States)"],
    ["Education", "1968: medical degree, University of Pennsylvania"],
    ["Career", "From 1968: US National Institutes of Health; from 1972: University of California, San Francisco"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Certain diseases of people and animals in which brain cells break down can be passed on. But what passes them on was not known.",
    },
    {
      title: "How he thought about it",
      body: "In 1982 Prusiner isolated the infectious agent from the brains of diseased animals. It was a protein with neither DNA nor RNA. He named it the “prion.”",
    },
    {
      title: "How it was confirmed",
      body: "Prion protein is also found in healthy people and animals. A prion with a changed shape changes the shape of normal prions too, and as this spreads, disease results.",
    },
  ],
  stories: [
    {
      title: "Five years of Latin",
      body: "He studied Latin for five years in high school, which later helped him write scientific papers.",
    },
    {
      title: "The rowing team",
      body: "At university he joined the rowing team.",
    },
    {
      title: "Starting from one patient",
      body: "In 1972, a patient he met as a doctor led him to begin his prion research.",
    },
  ],
  impact: {
    lead: "The discovery of prions revealed a new way that diseases are passed on. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Discovery of the prion",
        value: "1982",
        note: "He isolated the infectious protein from diseased animal brains and named it the prion.",
      },
      {
        label: "The prion gene",
        value: "1984",
        note: "The gene for the prion protein was found.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

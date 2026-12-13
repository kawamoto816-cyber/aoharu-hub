import type { NobelEn } from "./types";

// ヴェルナー・アーバーの英語版。日本語のページ（laureates/arber.ts）の訳。新しい事実は足していない。

export const ARBER_EN: NobelEn = {
  tagline:
    "He discovered “restriction enzymes,” which cut DNA at places with a particular sequence. They became a new tool for research on genes.",
  data: [
    ["Born", "3 June 1929, Gränichen, Switzerland"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1978 (one third each with Nathans and Smith)",
    ],
    [
      "Affiliation at the time",
      "Biozentrum, University of Basel (Switzerland)",
    ],
    [
      "Education",
      "1949–53: Swiss Federal Institute of Technology, Zurich; 1958: doctorate (University of Geneva)",
    ],
    [
      "Career",
      "From 1953: University of Geneva; 1965: Professor of Molecular Genetics; from 1971: University of Basel",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "DNA is a very long molecule that carries hereditary information. If it could be cut at specific places, genes could be studied in detail. But there was no tool for doing so.",
    },
    {
      title: "How he thought about it",
      body: "In the late 1960s Arber discovered “restriction enzymes.” A restriction enzyme cuts DNA at places in the DNA where there is a particular sequence.",
    },
    {
      title: "How it was confirmed",
      body: "This discovery opened the way to mapping the order of genes on chromosomes, studying the structure of genes and recombining DNA.",
    },
  ],
  stories: [
    {
      title: "From the village school",
      body: "He attended the village school in Gränichen, Switzerland, and later studied natural sciences in Zurich.",
    },
    {
      title: "An electron microscopy assistant",
      body: "From 1953 he began research at the University of Geneva as an assistant in electron microscopy.",
    },
    {
      title: "To Basel",
      body: "From 1971 he continued his research at the Biozentrum of the University of Basel.",
    },
  ],
  impact: {
    lead: "As tools that cut DNA at specific places, restriction enzymes greatly advanced research on genes. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Discovery of restriction enzymes",
        value: "Late 1960s",
        note: "He found enzymes that cut DNA at places with a particular sequence.",
      },
      {
        label: "University of Basel",
        value: "From 1971",
        note: "He did research at the Biozentrum of the University of Basel.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

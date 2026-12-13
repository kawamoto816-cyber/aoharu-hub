import type { NobelEn } from "./types";

// ダニエル・ネイサンズの英語版。日本語のページ（laureates/nathans.ts）の訳。新しい事実は足していない。

export const NATHANS_EN: NobelEn = {
  tagline:
    "He cut the DNA of a virus into pieces with various restriction enzymes, studied them and made a map of the virus’s genes.",
  data: [
    ["Born", "30 October 1928, Wilmington, Delaware, United States"],
    ["Died", "16 November 1999, Baltimore, Maryland, United States"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1978 (one third each with Arber and Smith)",
    ],
    [
      "Affiliation at the time",
      "Johns Hopkins University School of Medicine (United States)",
    ],
    [
      "Education",
      "1950: graduated from the University of Delaware (chemistry); 1954: medical degree, Washington University",
    ],
    [
      "Career",
      "1959–62: Rockefeller Institute; from 1962: Johns Hopkins University School of Medicine (Director of the Department of Microbiology from 1972)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Arber had found restriction enzymes. How, then, could this tool be used to study genes?",
    },
    {
      title: "How he thought about it",
      body: "Nathans cut the DNA of a virus called SV40 with various kinds of restriction enzymes and studied the fragments.",
    },
    {
      title: "How it was confirmed",
      body: "By studying the fragments he was able to make a map of the virus’s genes (what lies where).",
    },
  ],
  stories: [
    {
      title: "Chemistry, philosophy and literature",
      body: "At the University of Delaware he studied chemistry, and also philosophy and literature.",
    },
    {
      title: "From physician to researcher",
      body: "After taking his medical degree and working in hospitals, he began research at the Rockefeller Institute.",
    },
    {
      title: "News from Smith",
      body: "In 1969 he received news about restriction enzymes from Hamilton Smith at the same university.",
    },
  ],
  impact: {
    lead: "As tools that cut DNA at specific places, restriction enzymes greatly advanced research on genes. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "A map of a virus’s genes",
        value: "Prize in 1978",
        note: "He cut the DNA of the SV40 virus with restriction enzymes and made a map of its genes.",
      },
      {
        label: "Johns Hopkins University",
        value: "From 1962",
        note: "He did research at the medical school and later headed the Department of Microbiology.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

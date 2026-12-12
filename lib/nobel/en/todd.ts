import type { NobelEn } from "./types";

// アレクサンダー・トッドの英語版。日本語のページ（laureates/todd.ts）の訳。新しい事実は足していない。

export const TODD_EN: NobelEn = {
  tagline:
    "He took apart “nucleotides,” the building blocks of DNA and RNA, by chemical methods, examined them and worked out their structure.",
  data: [
    ["Born", "2 October 1907, Glasgow, Scotland, United Kingdom"],
    ["Died", "10 January 1997"],
    ["Prize", "Nobel Prize in Chemistry 1957 (sole laureate)"],
    ["Affiliation at the time", "University of Cambridge (United Kingdom)"],
    [
      "Education",
      "1928: University of Glasgow; 1931: doctorate, University of Frankfurt; 1933: doctorate, University of Oxford",
    ],
    [
      "Career",
      "1938–1944: Professor, University of Manchester; 1944: Professor of Organic Chemistry, University of Cambridge",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "DNA and RNA are found in almost every cell of almost every living thing. Their building blocks, nucleotides, consist of a part called a “base,” a sugar, and one or more phosphate groups. But exactly how these are joined together was not yet known in detail.",
    },
    {
      title: "How he thought about it",
      body: "From about 1940 Todd began to examine in detail how nucleotides are put together. He broke nucleotides apart by chemical methods and studied the parts.",
    },
    {
      title: "How it was confirmed",
      body: "He compared the separated parts with substances made from materials whose construction was already known. In this way he worked out the structure of nucleotides and nucleotide coenzymes.",
    },
  ],
  stories: [
    {
      title: "Under Robinson",
      body: "From 1931 to 1934 he worked with Robinson at the University of Oxford on the substances that give flowers and other things their colour.",
    },
    {
      title: "Research on vitamins too",
      body: "He also studied the chemistry of vitamin B1, vitamin E and vitamin B12, and the substances that give insects their colour.",
    },
    {
      title: "His father-in-law was a Nobel laureate too",
      body: "His wife, Alison, was the daughter of Henry Dale, who received the Nobel Prize in Physiology or Medicine.",
    },
  ],
  impact: {
    lead: "He worked out by chemistry the structure of the building blocks of DNA and RNA. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Research on nucleotides",
        value: "From about 1940",
        note: "He took nucleotides apart by chemical methods and examined their structure.",
      },
      {
        label: "The parts of a nucleotide",
        value: "Base, sugar, phosphate",
        note: "The building blocks of DNA and RNA are made up of these three parts.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

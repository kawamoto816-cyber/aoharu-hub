import type { NobelEn } from "./types";

// エドワード・ルイスの英語版。日本語のページ（laureates/eblewis.ts）の訳。新しい事実は足していない。

export const EBLEWIS_EN: NobelEn = {
  tagline:
    "By studying fruit flies with four wings, he found that the genes that build body parts are lined up on the chromosome in the same order as the body.",
  data: [
    ["Born", "20 May 1918, Wilkes-Barre, Pennsylvania, United States"],
    ["Died", "21 July 2004, Pasadena, California, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1995 (one third each with Nüsslein-Volhard and Wieschaus)"],
    ["Affiliation at the time", "California Institute of Technology (United States)"],
    ["Education", "1939: University of Minnesota; 1942: doctorate, California Institute of Technology"],
    ["Career", "From 1946: California Institute of Technology (professor 1956); 1947–48: University of Cambridge, United Kingdom"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "A single fertilized egg divides and multiplies, gradually becoming different cells such as heart and nerve cells, and a body forms. Genes were thought to control this, but which genes do what was not known.",
    },
    {
      title: "How he thought about it",
      body: "Lewis studied unusual fruit flies, such as ones with four wings. In the 1970s he found that the genes that build parts of the body are lined up on the chromosome in the same order as the body, from head to tail.",
    },
    {
      title: "How it was confirmed",
      body: "The mechanisms found in fruit flies also apply to other animals, including humans. The Nobel Foundation’s announcement says they will help explain birth defects in the shape of the body.",
    },
  ],
  stories: [
    {
      title: "Four-winged flies",
      body: "From the early 1940s he was drawn to unusual flies with four wings and studied how genes cause them.",
    },
    {
      title: "Research in Cambridge",
      body: "In 1947–48 he did research at the University of Cambridge in England on a fellowship.",
    },
    {
      title: "Ahead of his time",
      body: "In 1978 he published a summary of his research and ideas, which led others to look for similar genes in other animals.",
    },
  ],
  impact: {
    lead: "The discovery of body-building genes greatly advanced understanding of how animal bodies form. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Body order and gene order",
        value: "1970s",
        note: "He found that the genes for body parts lie on the chromosome in the same order as the body.",
      },
      {
        label: "The 1978 summary",
        value: "Toward other animals",
        note: "His published summary led others to search for similar genes in other animals.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

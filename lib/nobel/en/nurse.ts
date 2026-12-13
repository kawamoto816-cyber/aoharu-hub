import type { NobelEn } from "./types";

// ポール・ナースの英語版。日本語のページ（laureates/nurse.ts）の訳。新しい事実は足していない。

export const NURSE_EN: NobelEn = {
  tagline:
    "A British scientist who found the gene for CDK, the cell cycle’s engine, in yeast and showed humans have the same gene. He enjoys stargazing.",
  data: [
    ["Born", "25 January 1949, Norwich, United Kingdom"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2001 (one third each with Hartwell and Hunt)"],
    ["Affiliation at the time", "Imperial Cancer Research Fund (London, United Kingdom)"],
    ["Education", "From 1967 University of Birmingham (biology); doctorate, University of East Anglia"],
    ["Career", "University of Edinburgh; University of Sussex; from 1984 Imperial Cancer Research Fund; from 1988 University of Oxford; from 1993 back at the Imperial Cancer Research Fund"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Living cells multiply by repeating a sequence (the cell cycle): growing, copying their DNA and dividing in two. But what drives this sequence was not known.",
    },
    {
      title: "How he thought about it",
      body: "Around 1970 Hartwell found genes controlling the cell cycle in yeast and proposed the idea of “checkpoints.” In the mid-1970s Nurse found the gene for a molecule called CDK, and in the early 1980s Hunt discovered cyclins. The Nobel Foundation’s announcement compares CDK to an engine and cyclins to a gear box.",
    },
    {
      title: "How it was confirmed",
      body: "In 1987 Nurse found that humans have a gene with the same role. The Nobel Foundation’s announcement says the discovery helps in understanding chromosome errors in cancer, in cancer diagnosis and in research on new treatments.",
    },
  ],
  stories: [
    {
      title: "Leaves in the shade",
      body: "Walking to school, he wondered why leaves in the shade were larger than those in the sun.",
    },
    {
      title: "A satellite across the sky",
      body: "Watching a satellite cross the London sky started his love of astronomy. He still looks at stars with a telescope.",
    },
    {
      title: "Gliding",
      body: "Later he also took up gliding.",
    },
  ],
  impact: {
    lead: "Discoveries about the cell cycle greatly advanced cancer research. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The CDK gene",
        value: "Mid-1970s",
        note: "He found the gene for CDK, the cell cycle’s engine, in yeast.",
      },
      {
        label: "Human CDK",
        value: "1987",
        note: "He found humans have a gene with the same role.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

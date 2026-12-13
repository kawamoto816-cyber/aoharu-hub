import type { NobelEn } from "./types";

// ジョン・コーンフォースの英語版。日本語のページ（laureates/cornforth.ts）の訳。新しい事実は足していない。

export const CORNFORTH_EN: NobelEn = {
  tagline:
    "A chemist who used hydrogen of different weights as markers to find out which hydrogen atoms an enzyme replaces when it changes a molecule.",
  data: [
    ["Born", "7 September 1917, Sydney, Australia"],
    ["Died", "8 December 2013"],
    ["Prize", "Nobel Prize in Chemistry 1975 (shared equally with Prelog)"],
    ["Affiliation at the time", "University of Sussex (United Kingdom)"],
    [
      "Education",
      "1937: graduated from the University of Sydney; then research under Robert Robinson at the University of Oxford",
    ],
    [
      "Career",
      "1946: laboratory of the UK Medical Research Council; 1962: Shell’s laboratory of enzyme chemistry (co-director); 1975: Professor, University of Sussex",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Enzymes help chemical reactions in the body but do not become part of the product. How, then, do enzymes change molecules? For example, which hydrogen atoms in the reacting molecule do they replace?",
    },
    {
      title: "How he thought about it",
      body: "From the mid-1950s Cornforth used hydrogen of different weights (isotopes of hydrogen). Different weights mean different reaction speeds. Using this as a marker, he found out which hydrogen atoms an enzyme replaces.",
    },
    {
      title: "How it was confirmed",
      body: "Building on what he found, Cornforth was able to make a number of substances important to living things.",
    },
  ],
  stories: [
    {
      title: "Led to chemistry by a teacher",
      body: "At high school in Sydney, his chemistry teacher led him into chemistry. By about the age of 14 he had built a home-made laboratory and was doing chemistry experiments.",
    },
    {
      title: "Even after losing his hearing",
      body: "From about the age of 10 his hearing began to fail, and eventually he became completely deaf. When he entered university at 16 he could not hear the lectures, so he concentrated on experiments and on reading the original papers.",
    },
    {
      title: "To Oxford",
      body: "After the University of Sydney he won a scholarship and did research at the University of Oxford in the United Kingdom under Robert Robinson, a future Nobel laureate.",
    },
  ],
  impact: {
    lead: "Studying enzyme reactions down to the orientation of molecular shapes advanced understanding of the chemistry inside living things. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Research with isotopes",
        value: "From the mid-1950s",
        note: "Using hydrogen of different weights as markers, he found out which hydrogen an enzyme replaces.",
      },
      {
        label: "Professor at the University of Sussex",
        value: "1975",
        note: "He moved to the University of Sussex as a Royal Society Research Professor.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

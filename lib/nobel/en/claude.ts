import type { NobelEn } from "./types";

// アルベール・クロードの英語版。日本語のページ（laureates/claude.ts）の訳。新しい事実は足していない。

export const CLAUDE_EN: NobelEn = {
  tagline:
    "He began studying the tiny parts inside cells (organelles) using the newly built electron microscope and a method of breaking cells apart and separating them part by part.",
  data: [
    [
      "Born",
      "24 August 1898, Longlier, Belgium (according to the “Facts” page on the official Nobel Prize site; his own account on the same site gives 1899)",
    ],
    ["Died", "22 May 1983, Brussels, Belgium"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1974 (one third each with de Duve and Palade)",
    ],
    [
      "Affiliation at the time",
      "Université Catholique de Louvain (Belgium)",
    ],
    ["Education", "Studied medicine at the University of Liège, Belgium (1928)"],
    [
      "Career",
      "1928–29: a research institute in Berlin; 1929: Rockefeller Institute in the United States; later Director of the Jules Bordet Institute in Belgium",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Inside a cell are various tiny parts (organelles). But they were too small for an ordinary microscope, so their structure and function were not well understood.",
    },
    {
      title: "How he thought about it",
      body: "Around 1945 Claude used the newly built electron microscope. With it he could see things in far more detail than before.",
    },
    {
      title: "How it was confirmed",
      body: "Claude also devised a method of breaking cells up and spinning them in a centrifuge to separate them part by part. Each separated part could then be studied in detail, and research on cells advanced greatly.",
    },
  ],
  stories: [
    {
      title: "A small school in a forest village",
      body: "He grew up in a small village in the Ardennes region of Belgium and went to the village school, which had only one classroom. As a child he also had the job of ringing the church bell.",
    },
    {
      title: "The world inside books",
      body: "At about eight and a half, looking at the books of his older brother, who went to school, he became fascinated by the world inside books.",
    },
    {
      title: "Wanting to understand life",
      body: "He wrote that he entered medical school because he wanted to learn what life is, where it comes from and what diseases there are.",
    },
  ],
  impact: {
    lead: "His method of separating cells into their parts for study greatly advanced research on cells (cell biology). Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Research on the parts of cells",
        value: "Around 1945",
        note: "He began studying organelles with the electron microscope and a method of separating parts with a centrifuge.",
      },
      {
        label: "Rockefeller Institute",
        value: "From 1929",
        note: "He did research at the Rockefeller Institute (now Rockefeller University) in the United States.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

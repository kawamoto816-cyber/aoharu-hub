import type { NobelEn } from "./types";

// トーマス・チェックの英語版。日本語のページ（laureates/cech.ts）の訳。新しい事実は足していない。

export const CECH_EN: NobelEn = {
  tagline:
    "He found that RNA can cut and rejoin itself without any protein. As a boy he loved collecting rocks.",
  data: [
    ["Born", "8 December 1947, Chicago, Illinois, United States"],
    ["Prize", "Nobel Prize in Chemistry 1989 (one half each with Altman)"],
    ["Affiliation at the time", "University of Colorado (Boulder, United States)"],
    ["Education", "From 1966 Grinnell College; 1975: doctorate, University of California, Berkeley"],
    ["Career", "From 1975: Massachusetts Institute of Technology; from 1978: University of Colorado"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Chemical reactions in living things are helped by “enzymes.” For a long time all enzymes were thought to be proteins. RNA was thought to be something that carries genetic information.",
    },
    {
      title: "How he thought about it",
      body: "In 1982 Cech studied RNA from a tiny organism called Tetrahymena and found that, even without protein, the RNA cut and rejoined itself in a test tube. He was the first to show that RNA can work like an enzyme.",
    },
    {
      title: "How it was confirmed",
      body: "That RNA can also act as an enzyme was a surprising discovery. Such RNA is called a “ribozyme.” The Nobel Foundation’s announcement says it may be usable in treatment as “gene shears” that cut harmful RNA, and that it gives clues to how life began.",
    },
  ],
  stories: [
    {
      title: "Rocks and minerals",
      body: "In fourth grade he collected rocks and minerals and wondered how they formed.",
    },
    {
      title: "Visiting professors",
      body: "In junior high he visited the offices of geology professors at the University of Iowa, looking at crystal models and talking about meteorites and fossils.",
    },
    {
      title: "Chemistry and literature",
      body: "At Grinnell College he studied the literature of Homer and Dante as well as chemistry.",
    },
  ],
  impact: {
    lead: "The discovery that RNA can act as an enzyme changed how we think about the workings of life. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "RNA that cuts itself",
        value: "1982",
        note: "He found that RNA cuts and rejoins itself without protein.",
      },
      {
        label: "Gene shears",
        value: "Future uses",
        note: "The Nobel Foundation’s announcement says it may become a tool for cutting harmful RNA, for example in treating viral diseases.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

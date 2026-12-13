import type { NobelEn } from "./types";

// ティム・ハントの英語版。日本語のページ（laureates/hunt.ts）の訳。新しい事実は足していない。

export const HUNT_EN: NobelEn = {
  tagline:
    "A British scientist who discovered “cyclins,” the proteins that act like the gears of the cell cycle.",
  data: [
    ["Born", "19 February 1943, Neston, United Kingdom"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2001 (one third each with Hartwell and Nurse)"],
    ["Affiliation at the time", "Imperial Cancer Research Fund (London, United Kingdom)"],
    ["Education", "From 1961 Clare College, Cambridge (natural sciences); 1968: doctorate"],
    ["Career", "From 1964 research at Cambridge; research in New York; later Imperial Cancer Research Fund"],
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
      title: "An imaginary garden",
      body: "Nothing grew in his patch of the school garden, so he described an imaginary garden in his nature notes.",
    },
    {
      title: "Science lessons",
      body: "Weekly science lessons showed him biology was an easy subject for him.",
    },
    {
      title: "A factory visit",
      body: "On a factory visit he saw balances that could weigh a single hair.",
    },
  ],
  impact: {
    lead: "Discoveries about the cell cycle greatly advanced cancer research. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Cyclins",
        value: "Early 1980s",
        note: "He discovered the proteins that act as the cell cycle’s gears.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

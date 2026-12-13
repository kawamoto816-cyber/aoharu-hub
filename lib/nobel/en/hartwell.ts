import type { NobelEn } from "./types";

// リーランド・ハートウェルの英語版。日本語のページ（laureates/hartwell.ts）の訳。新しい事実は足していない。

export const HARTWELL_EN: NobelEn = {
  tagline:
    "A scientist who used baker’s yeast to find genes that control the cell cycle and the idea of “checkpoints.” As a child he collected bugs and lizards.",
  data: [
    ["Born", "30 October 1939, Los Angeles, California, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2001 (one third each with Hunt and Nurse)"],
    ["Affiliation at the time", "Fred Hutchinson Cancer Research Center (Seattle, United States)"],
    ["Education", "1961: California Institute of Technology; graduate school at MIT"],
    ["Career", "Salk Institute; from 1965 University of California, Irvine; later University of Washington"],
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
      title: "Collecting creatures",
      body: "As a child he collected bugs, lizards, snakes and spiders.",
    },
    {
      title: "From physics to biology",
      body: "At university he found biology could be quantitative and switched from physics.",
    },
    {
      title: "An inspiring teacher",
      body: "A high-school physics teacher challenged him, and his grades rose sharply.",
    },
  ],
  impact: {
    lead: "Discoveries about the cell cycle greatly advanced cancer research. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Cell-cycle genes",
        value: "Around 1970",
        note: "He found genes controlling the cell cycle in yeast and proposed checkpoints.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

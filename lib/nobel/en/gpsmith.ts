import type { NobelEn } from "./types";

// ジョージ・スミスの英語版。日本語のページ（laureates/gpsmith.ts）の訳。新しい事実は足していない。

export const GPSMITH_EN: NobelEn = {
  tagline:
    "An American scientist who developed “phage display,” making a virus show proteins on its surface. As a child he brought a snake into a tea party.",
  data: [
    ["Born", "10 March 1941, Norwalk, Connecticut, United States"],
    ["Prize", "Nobel Prize in Chemistry 2018 (one quarter each with Winter)"],
    ["Affiliation at the time", "University of Missouri (United States)"],
    ["Education", "Haverford College (biology); 1970 doctorate, Harvard University"],
    ["Career", "From 1970 research under Smithies at the University of Wisconsin; from 1975 University of Missouri"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Living things have evolved over long periods through genetic change and natural selection. Could this principle be used to make useful proteins?",
    },
    {
      title: "How he thought about it",
      body: "In 1993 Arnold “evolved” enzymes by repeatedly changing genes and selecting the best (directed evolution). In 1985 Smith developed a method to display proteins on the surface of a virus that infects bacteria (phage display), and Winter used it to evolve antibodies.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says evolved enzymes are used for greener production of medicines and renewable fuels, and in 2002 the first drug from phage display (adalimumab) was approved.",
    },
  ],
  stories: [
    {
      title: "A snake at a tea party",
      body: "At about eight, on a summer holiday, he brought a green snake he had caught into a tea party and was sent back outside.",
    },
    {
      title: "Reciting after 50 years",
      body: "More than fifty years after high school he could still recite the first 18 lines of an old Middle English poem from memory.",
    },
  ],
  impact: {
    lead: "Using evolution to make proteins opened new paths in chemistry. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Phage display",
        value: "1985",
        note: "He developed a way to make viruses display proteins on their surface.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

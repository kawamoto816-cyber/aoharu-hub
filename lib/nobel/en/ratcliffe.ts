import type { NobelEn } from "./types";

// ピーター・ラトクリフの英語版。日本語のページ（laureates/ratcliffe.ts）の訳。新しい事実は足していない。

export const RATCLIFFE_EN: NobelEn = {
  tagline:
    "A British physician-scientist who revealed how cells sense oxygen levels. As a child he built tree houses.",
  data: [
    ["Born", "14 May 1954, Lancashire, United Kingdom"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2019 (one third each with Kaelin and Semenza)"],
    ["Affiliation at the time", "University of Oxford and Francis Crick Institute (United Kingdom)"],
    ["Education", "Gonville and Caius College, Cambridge (medicine); 1987 doctorate, University of Cambridge"],
    ["Career", "Kidney-medicine training in Oxford; from 1996 professor, University of Oxford; from 2016 Francis Crick Institute"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Cells use oxygen to make energy. How cells sense when oxygen runs low, and change the body’s response, was not known.",
    },
    {
      title: "How he thought about it",
      body: "In 1991 Semenza published work on how low oxygen switches genes on, and in 1995 found a protein called HIF-1. When oxygen is low, HIF-1α is protected and switches on genes such as the one for EPO, a hormone that increases red blood cells. In 2001 Kaelin and Ratcliffe showed that when oxygen is normal, HIF-1α is tagged and destroyed with the help of a protein called VHL.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says the discoveries open promising new strategies to fight anemia, cancer and many other diseases.",
    },
  ],
  stories: [
    {
      title: "Tree houses",
      body: "As a child he built tree houses and made all sorts of things.",
    },
    {
      title: "A teacher’s words",
      body: "His chemistry teacher taught him that the key is “finding simplicity in complexity.”",
    },
  ],
  impact: {
    lead: "Discovering how cells sense oxygen led to research on treating many diseases. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "How HIF is destroyed",
        value: "2001",
        note: "He showed how HIF-1α is destroyed when oxygen is present.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

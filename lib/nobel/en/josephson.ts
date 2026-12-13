import type { NobelEn } from "./types";

// ブライアン・ジョセフソンの英語版。日本語のページ（laureates/josephson.ts）の訳。新しい事実は足していない。

export const JOSEPHSON_EN: NobelEn = {
  tagline:
    "A physicist who predicted by theory in 1962 that when a thin insulator is sandwiched between two superconductors, a current flows even with no voltage applied, among other effects.",
  data: [
    ["Born", "4 January 1940, Cardiff, Wales, United Kingdom"],
    [
      "Prize",
      "Nobel Prize in Physics 1973 (one half; the other half to Leo Esaki and Ivar Giaever)",
    ],
    ["Affiliation at the time", "University of Cambridge (United Kingdom)"],
    [
      "Education",
      "Cardiff High School; University of Cambridge: BA 1960, MA and PhD 1964",
    ],
    [
      "Career",
      "1962: Fellow of Trinity College, Cambridge; 1964–65: University of Illinois; from 1974: Professor of Physics, University of Cambridge",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In quantum physics, matter is both a wave and a particle, so a particle can sometimes pass through a barrier that older physics says it cannot get through (the tunnel effect). What, then, happens between two superconductors?",
    },
    {
      title: "How he thought about it",
      body: "A superconductor is a material whose electrical resistance disappears completely at low temperatures. In 1962 Josephson worked out by theory what happens when a thin insulator is sandwiched between two superconductors.",
    },
    {
      title: "How it was confirmed",
      body: "His prediction was unexpected. A current flows across the thin insulator even with no voltage applied. And when a direct voltage is applied, an alternating current is produced. These are called the “Josephson effects.”",
    },
  ],
  stories: [
    {
      title: "Studying and teaching at Cambridge",
      body: "After Cardiff High School he studied at the University of Cambridge. He became a Fellow of Trinity College in 1962 and from 1974 served as Professor of Physics at the University of Cambridge.",
    },
    {
      title: "Fellow laureates of the same year",
      body: "One half of the 1973 Physics Prize went to Josephson; the other half was shared by Leo Esaki, who found tunnelling in semiconductors, and Giaever, who found tunnelling in superconductors.",
    },
    {
      title: "Several awards",
      body: "According to the Nobel Foundation’s biographical page, in 1972 he received awards including the Guthrie Medal of the Institute of Physics and the Hughes Medal of the Royal Society.",
    },
  ],
  impact: {
    lead: "His prediction linking superconductivity and the tunnel effect opened new paths of research. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The prediction",
        value: "1962",
        note: "He predicted, among other things, that a current passes through a thin insulator between two superconductors.",
      },
      {
        label: "Share of the prize",
        value: "One half",
        note: "One half of the 1973 Physics Prize; the other half went to Leo Esaki and Giaever, one quarter each.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

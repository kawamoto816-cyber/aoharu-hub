import type { NobelEn } from "./types";

// アーロン・チェハノバーの英語版。日本語のページ（laureates/ciechanover.ts）の訳。新しい事実は足していない。

export const CIECHANOVER_EN: NobelEn = {
  tagline:
    "An Israeli physician-scientist who found that unneeded proteins get a “ubiquitin” tag and are broken down. At about 11 he looked at onion cells under a microscope.",
  data: [
    ["Born", "1 October 1947, Haifa (now Israel)"],
    ["Prize", "Nobel Prize in Chemistry 2004 (one third each with Hershko and Rose)"],
    ["Affiliation at the time", "Technion – Israel Institute of Technology (Haifa)"],
    ["Education", "From 1965 Hebrew University medical school; 1975 medical degree; 1982 doctorate in biology, Technion"],
    ["Career", "From 1976 research under Hershko; MIT; Technion"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In cells, proteins are not only made; those no longer needed are broken down. But how cells choose which proteins to break down was not known.",
    },
    {
      title: "How he thought about it",
      body: "In the early 1980s Ciechanover, Hershko and Rose found that proteins to be broken down are tagged with a small protein called ubiquitin. The Nobel Foundation’s announcement calls this the “kiss of death.”",
    },
    {
      title: "How it was confirmed",
      body: "Tagged proteins are taken to the cell’s “waste disposers,” the proteasomes, and chopped up, while the tag is removed and reused. The Nobel Foundation’s announcement says this system is involved in cell division and DNA repair, and could lead to medicines against diseases.",
    },
  ],
  stories: [
    {
      title: "Onion cells",
      body: "At about 11 he got a microscope and looked at onion cells.",
    },
    {
      title: "A salt-water experiment",
      body: "He soaked onion skin in salt water of different strengths and studied how the cells changed size.",
    },
    {
      title: "Pressed flowers",
      body: "He collected flowers and pressed them between the pages of an old book.",
    },
  ],
  impact: {
    lead: "The discovery of ubiquitin revealed how cells manage their proteins. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Ubiquitin tag",
        value: "Early 1980s",
        note: "They found that proteins to be degraded receive a ubiquitin tag.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

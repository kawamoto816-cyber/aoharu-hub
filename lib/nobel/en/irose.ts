import type { NobelEn } from "./types";

// アーウィン・ローズの英語版。日本語のページ（laureates/irose.ts）の訳。新しい事実は足していない。

export const IROSE_EN: NobelEn = {
  tagline:
    "An American biochemist who welcomed Hershko and colleagues to his institute and helped reveal how ubiquitin works.",
  data: [
    ["Born", "16 July 1926, Brooklyn, New York, United States"],
    ["Died", "3 June 2015, Deerfield, Massachusetts, United States"],
    ["Prize", "Nobel Prize in Chemistry 2004 (one third each with Ciechanover and Hershko)"],
    ["Affiliation at the time", "University of California, Irvine (United States)"],
    ["Education", "Washington State College; 1952 doctorate, University of Chicago"],
    ["Career", "1955–63 Yale University; from 1963 Fox Chase Cancer Center; retired 1997, then UC Irvine"],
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
      title: "Wall handball",
      body: "As a boy he played handball between the walls of his apartment building.",
    },
    {
      title: "“Nothing worth publishing”",
      body: "When Hershko asked him about protein degradation, he replied, “There is nothing worth publishing on protein degradation!” They later shared the Nobel Prize for that very topic.",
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

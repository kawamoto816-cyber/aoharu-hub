import type { NobelEn } from "./types";

// アブラム・ハーシュコの英語版。日本語のページ（laureates/hershko.ts）の訳。新しい事実は足していない。

export const HERSHKO_EN: NobelEn = {
  tagline:
    "A Hungarian-born physician-scientist who, with Ciechanover and Rose, found ubiquitin, the proteins’ “kiss of death.”",
  data: [
    ["Born", "31 December 1937, Karcag, Hungary"],
    ["Prize", "Nobel Prize in Chemistry 2004 (one third each with Ciechanover and Rose)"],
    ["Affiliation at the time", "Technion – Israel Institute of Technology (Haifa)"],
    ["Education", "From 1956 Hebrew University medical school; 1969 medical degree"],
    ["Career", "1969–71 University of California, San Francisco; from 1971 Technion; 1977–78 research in Rose’s lab"],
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
      title: "Nicknamed “Red”",
      body: "The lab called ubiquitin “Red,” because it came from a red blood fraction.",
    },
    {
      title: "Asking the experts",
      body: "A protein expert told them their factor could not be a protein, but it was. He jokes that it is “dangerous to consult experts.”",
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

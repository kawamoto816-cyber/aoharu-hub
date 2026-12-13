import type { NobelEn } from "./types";

// フィリップ・シャープの英語版。日本語のページ（laureates/psharp.ts）の訳。新しい事実は足していない。

export const PSHARP_EN: NobelEn = {
  tagline:
    "He grew up on a Kentucky farm and found that a single gene is split into pieces.",
  data: [
    ["Born", "6 June 1944, Falmouth, Kentucky, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1993 (one half each with Roberts)"],
    ["Affiliation at the time", "Center for Cancer Research, Massachusetts Institute of Technology (United States)"],
    ["Education", "Public schools in Kentucky; Union College (chemistry and mathematics); graduate school at the University of Illinois (physical chemistry)"],
    ["Career", "From 1969: California Institute of Technology; Cold Spring Harbor Laboratory; from 1974: MIT (director of the Center for Cancer Research, 1985)"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Genetic information is copied from DNA to RNA, and proteins are made from it. Until then, each gene was thought to lie in one continuous stretch on the DNA.",
    },
    {
      title: "How they thought about it",
      body: "In 1977 Roberts and Sharp, each independently, studied a cold virus (adenovirus) and found that a single gene is split into several separate pieces (split genes).",
    },
    {
      title: "How it was confirmed",
      body: "After copying to RNA, the unneeded parts are cut out and the needed parts joined together (splicing). By joining them in different ways, one gene can make different proteins. The Nobel Foundation’s announcement says this also helps research on diseases such as a certain anemia and leukemia.",
    },
  ],
  stories: [
    {
      title: "A farm by the river",
      body: "He grew up on a farm at a bend of a river in Kentucky and raised cattle to save money for college.",
    },
    {
      title: "A teacher who became a friend",
      body: "He became friends with a young chemistry professor at Union College, who encouraged him to go to graduate school.",
    },
    {
      title: "Starting from a book",
      body: "In 1966 a book on the genetic code got him interested in molecular biology.",
    },
  ],
  impact: {
    lead: "The discovery of split genes greatly changed how we think genes work. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Split genes",
        value: "1977",
        note: "He found that a single gene is divided into separate pieces.",
      },
      {
        label: "Director of the Center for Cancer Research",
        value: "From 1985",
        note: "He served as director of MIT’s Center for Cancer Research.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

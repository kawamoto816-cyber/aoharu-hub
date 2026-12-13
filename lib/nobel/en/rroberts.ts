import type { NobelEn } from "./types";

// リチャード・ロバーツの英語版。日本語のページ（laureates/rroberts.ts）の訳。新しい事実は足していない。

export const RROBERTS_EN: NobelEn = {
  tagline:
    "He found that a single gene is split into pieces. As a child he wanted to be a detective, and he loves caving and puzzles.",
  data: [
    ["Born", "6 September 1943, Derby, United Kingdom"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1993 (one half each with Sharp)"],
    ["Affiliation at the time", "New England Biolabs (Massachusetts, United States)"],
    ["Education", "Schools in Bath; 1965: University of Sheffield (chemistry); doctorate at the same university"],
    ["Career", "1969–72: Harvard University; from 1972: Cold Spring Harbor Laboratory; from 1992: New England Biolabs"],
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
      title: "From detective to chemistry",
      body: "At first he wanted to be a detective, paid to solve puzzles. A chemistry set made him fall in love with chemistry.",
    },
    {
      title: "Puzzles are fun",
      body: "His primary school headmaster gave him math problems and puzzles, and he learned that logical thinking is fun. He also loved chess and billiards.",
    },
    {
      title: "Exploring caves",
      body: "He took up caving and spent most weekends underground.",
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
        label: "Using a cold virus",
        value: "Adenovirus",
        note: "The Nobel Foundation’s announcement says the research used a common cold virus.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

import type { NobelEn } from "./types";

// ジェニファー・ダウドナの英語版。日本語のページ（laureates/doudna.ts）の訳。新しい事実は足していない。

export const DOUDNA_EN: NobelEn = {
  tagline:
    "An American chemist who, with Charpentier, developed CRISPR/Cas9 “genetic scissors” for precise gene editing. She grew up in Hawaii.",
  data: [
    ["Born", "19 February 1964, Washington, D.C., United States"],
    ["Prize", "Nobel Prize in Chemistry 2020 (one half each with Emmanuelle Charpentier)"],
    ["Affiliation at the time", "University of California, Berkeley (United States)"],
    ["Education", "1985 Pomona College (chemistry); 1989 doctorate, Harvard (under Szostak)"],
    ["Career", "From 1991 research under Cech at the University of Colorado Boulder; from 1994 Yale; from 2002 UC Berkeley"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Bacteria have a system called CRISPR that cuts invading DNA to defend against viruses.",
    },
    {
      title: "How she thought about it",
      body: "In 2012 Doudna and Charpentier simplified this system into “genetic scissors” (CRISPR/Cas9) that can be programmed to cut any chosen DNA site. Their paper was published on 17 August 2012.",
    },
    {
      title: "How it was confirmed",
      body: "This method made very precise gene editing possible. It is used for new scientific discoveries, better crops, and research on treatments for cancer and genetic diseases.",
    },
  ],
  stories: [
    {
      title: "A book about DNA",
      body: "In sixth grade she read a book about the DNA double helix and was captivated.",
    },
    {
      title: "Lava caves",
      body: "Growing up on the Big Island of Hawaii, she went on nature walks and explored lava-flow caves.",
    },
    {
      title: "Big baking pans",
      body: "As a student in 1984 she grew soil bacteria in big baking pans instead of Petri dishes, and her name appeared in a science journal for the first time.",
    },
  ],
  impact: {
    lead: "Genetic scissors brought great change to life science. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "CRISPR/Cas9",
        value: "2012",
        note: "She developed “genetic scissors” that can cut any chosen DNA site.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

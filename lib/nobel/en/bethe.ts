import type { NobelEn } from "./types";

// ハンス・ベーテの英語版。日本語のページ（laureates/bethe.ts）の訳。新しい事実は足していない。

export const BETHE_EN: NobelEn = {
  tagline:
    "A German-born American physicist who showed that the energy by which the Sun and stars shine comes from “nuclear fusion,” in which light nuclei join together.",
  data: [
    ["Born", "2 July 1906, Strasbourg (then Germany, now France)"],
    ["Died", "6 March 2005"],
    ["Prize", "Nobel Prize in Physics 1967 (sole laureate)"],
    ["Affiliation at the time", "Cornell University (United States)"],
    [
      "Education",
      "Universities of Frankfurt and Munich; 1928: doctorate under Sommerfeld",
    ],
    ["Career", "1935: Cornell University; 1937: Professor at the same university"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Energy is also released in “nuclear fusion,” in which light nuclei join to form a heavier nucleus. Where, then, does the enormous energy by which stars shine come from?",
    },
    {
      title: "How he thought about it",
      body: "In 1935–1938 Bethe studied the theory of nuclear reactions, which led to the discovery of the reactions that produce the energy of stars.",
    },
    {
      title: "How it was confirmed",
      body: "In 1938 he showed that the enormous energy given off by stars comes from nuclear fusion. He proposed that in bright stars the “carbon–nitrogen cycle” is important, while in the Sun and fainter stars it is mainly the “proton–proton reaction.”",
    },
  ],
  stories: [
    {
      title: "A pupil of Sommerfeld",
      body: "In 1928 he took his doctorate in theoretical physics under Sommerfeld at the University of Munich.",
    },
    {
      title: "At Cornell University",
      body: "He left Germany in 1933 and went to the United States by way of Britain. From 1935 he continued his research and teaching at Cornell University.",
    },
    {
      title: "Explaining the Lamb shift",
      body: "In 1947 he was the first to explain by theory the small shift in the spectrum of hydrogen light (the Lamb shift).",
    },
  ],
  impact: {
    lead: "He explained how the Sun and stars shine in terms of nuclear reactions. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The energy of stars",
        value: "1938",
        note: "He showed that the enormous energy given off by stars comes from nuclear fusion.",
      },
      {
        label: "Two reactions",
        value: "Carbon–nitrogen cycle and proton–proton reaction",
        note: "He showed that the important reaction differs between bright stars and stars like the Sun.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

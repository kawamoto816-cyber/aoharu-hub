import type { NobelEn } from "./types";

// ジャック・ショスタクの英語版。日本語のページ（laureates/szostak.ts）の訳。新しい事実は足していない。

export const SZOSTAK_EN: NobelEn = {
  tagline:
    "A scientist who, with Blackburn, showed in yeast that telomeres protect chromosomes. He entered university at 15.",
  data: [
    ["Born", "9 November 1952, London, United Kingdom"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2009 (one third each with Blackburn and Greider)"],
    ["Affiliation at the time", "Harvard Medical School, Massachusetts General Hospital and Howard Hughes Medical Institute (Boston, United States)"],
    ["Education", "Entered McGill University at 15 in 1968; 1977 doctorate, Cornell University"],
    ["Career", "Sidney Farber Cancer Institute; from 1979 Harvard Medical School; from 1984 Massachusetts General Hospital"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Chromosomal DNA is copied every time a cell divides. Yet each copy should shorten the chromosome ends a little, and how chromosomes are protected was a mystery.",
    },
    {
      title: "How he thought about it",
      body: "In 1980 Blackburn found the DNA of “telomeres” at chromosome ends, and in 1982 she and Szostak showed in yeast that telomeres protect chromosomes. On Christmas Day 1984 Greider found “telomerase,” the enzyme that builds telomere DNA.",
    },
    {
      title: "How it was confirmed",
      body: "When telomeres get short, cells age. Telomerase is often very active in cancer cells. The Nobel Foundation’s announcement says the discovery points to new treatment ideas for cancer and some inherited diseases.",
    },
  ],
  stories: [
    {
      title: "Equations in fifth grade",
      body: "Learning quadratic equations in fifth grade was a revelation to him.",
    },
    {
      title: "A basement garden",
      body: "Inspired by astronauts growing their own food, he and a friend built a small hydroponic garden in a basement.",
    },
    {
      title: "Green algae",
      body: "At university he and a friend studied green algae and found evidence they release a hormone-like substance.",
    },
  ],
  impact: {
    lead: "The discovery of telomeres greatly advanced research on cell aging and cancer. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The role of telomeres",
        value: "1982",
        note: "They showed in yeast that telomeres protect chromosomes.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

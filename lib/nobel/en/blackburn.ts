import type { NobelEn } from "./types";

// エリザベス・ブラックバーンの英語版。日本語のページ（laureates/blackburn.ts）の訳。新しい事実は足していない。

export const BLACKBURN_EN: NobelEn = {
  tagline:
    "An Australian-born scientist who found the DNA of “telomeres,” which protect chromosome ends. As a child she picked up ants and jellyfish to look at them.",
  data: [
    ["Born", "26 November 1948, Hobart, Tasmania, Australia"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2009 (one third each with Greider and Szostak)"],
    ["Affiliation at the time", "University of California, San Francisco (United States)"],
    ["Education", "University of Melbourne (biochemistry); 1975 doctorate, University of Cambridge"],
    ["Career", "1975–77 Yale University; from 1979 UC Berkeley (professor 1986); from 1990 UC San Francisco"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Chromosomal DNA is copied every time a cell divides. Yet each copy should shorten the chromosome ends a little, and how chromosomes are protected was a mystery.",
    },
    {
      title: "How she thought about it",
      body: "In 1980 Blackburn found the DNA of “telomeres” at chromosome ends, and in 1982 she and Szostak showed in yeast that telomeres protect chromosomes. On Christmas Day 1984 Greider found “telomerase,” the enzyme that builds telomere DNA.",
    },
    {
      title: "How it was confirmed",
      body: "When telomeres get short, cells age. Telomerase is often very active in cancer cells. The Nobel Foundation’s announcement says the discovery points to new treatment ideas for cancer and some inherited diseases.",
    },
  ],
  stories: [
    {
      title: "Ants and jellyfish",
      body: "As a child she picked up ants in the yard and jellyfish on the beach to look at them.",
    },
    {
      title: "Tadpoles in jars",
      body: "She kept tadpoles in glass jars at home.",
    },
  ],
  impact: {
    lead: "The discovery of telomeres greatly advanced research on cell aging and cancer. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Telomere DNA",
        value: "1980",
        note: "She found the DNA of telomeres at chromosome ends.",
      },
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

import type { NobelEn } from "./types";

// ピョートル・カピッツァの英語版。日本語のページ（laureates/kapitsa.ts）の訳。新しい事実は足していない。

export const KAPITSA_EN: NobelEn = {
  tagline:
    "He created a way of producing liquid helium in large quantities and discovered “superfluidity,” in which liquid helium at very low temperatures flows without any friction.",
  data: [
    ["Born", "9 July 1894, Kronstadt, Russian Empire"],
    ["Died", "8 April 1984, Moscow, USSR"],
    ["Prize", "Nobel Prize in Physics 1978 (one half)"],
    ["Affiliation at the time", "Academy of Sciences of the USSR (Moscow)"],
    [
      "Education",
      "1918: Petrograd Polytechnical Institute; 1923–26: University of Cambridge",
    ],
    [
      "Career",
      "1921: Cavendish Laboratory, Cambridge (under Rutherford); 1930–34: Director of the Royal Society Mond Laboratory; from 1934: founded and directed the Institute for Physical Problems in Moscow",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Materials change their properties at very low temperatures. Liquid helium attracted attention both for its own properties and as a means of cooling things. But it was hard to produce in large quantities.",
    },
    {
      title: "How he thought about it",
      body: "In 1934 Kapitsa created a method of producing liquid helium in large quantities. This was important for many experiments.",
    },
    {
      title: "How it was confirmed",
      body: "In 1937 Kapitsa discovered that at very low temperatures liquid helium flows without any friction at all. This came to be called “superfluidity.”",
    },
  ],
  stories: [
    {
      title: "To Rutherford",
      body: "In 1921, on the advice of his teacher Ioffe, he began research under Rutherford in Cambridge, United Kingdom.",
    },
    {
      title: "Research on magnetism",
      body: "In Cambridge he also worked on strong magnetic fields and served as assistant director of the laboratory.",
    },
    {
      title: "Founding an institute in Moscow",
      body: "From 1934 he did research in Moscow, where he founded the Institute for Physical Problems and served as its director.",
    },
  ],
  impact: {
    lead: "His method of producing liquid helium in large quantities and the discovery of superfluidity greatly advanced low-temperature physics. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Liquid helium in quantity",
        value: "1934",
        note: "He created a method of producing liquid helium in large quantities.",
      },
      {
        label: "Discovery of superfluidity",
        value: "1937",
        note: "He found that liquid helium flows without any friction at all.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

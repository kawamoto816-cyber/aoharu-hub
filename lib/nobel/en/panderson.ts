import type { NobelEn } from "./types";

// フィリップ・アンダーソンの英語版。日本語のページ（laureates/panderson.ts）の訳。新しい事実は足していない。

export const PANDERSON_EN: NobelEn = {
  tagline:
    "He showed by theory when electrons can move freely, and when they stay stuck in one place, in materials whose atoms are disordered.",
  data: [
    ["Born", "13 December 1923, Indianapolis, Indiana, United States"],
    ["Died", "29 March 2020, Princeton, New Jersey, United States"],
    [
      "Prize",
      "Nobel Prize in Physics 1977 (one third each with Mott and Van Vleck)",
    ],
    ["Affiliation at the time", "Bell Telephone Laboratories (United States)"],
    [
      "Education",
      "Harvard University (first mathematics, later physics); 1945–49: graduate school",
    ],
    [
      "Career",
      "Bell Laboratories; from 1967: visiting professor, University of Cambridge; from 1975: Princeton University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Even in crystalline solids, the arrangement of atoms can be disordered, as in alloys mixed in varying proportions, or in glass. How do electrons move in such materials?",
    },
    {
      title: "How he thought about it",
      body: "In 1958 Anderson showed when electrons can move freely in a disordered material, and when they become trapped in one place.",
    },
    {
      title: "How it was confirmed",
      body: "Through this and other research, understanding of electrical phenomena in disordered materials deepened.",
    },
  ],
  stories: [
    {
      title: "Saturday hikes",
      body: "As a child he enjoyed hiking, canoeing and camping with a group of family friends. He also read a great many books.",
    },
    {
      title: "From mathematics to physics",
      body: "At Harvard University he first intended to study mathematics but went on to physics.",
    },
    {
      title: "Ties with Japan",
      body: "In 1953, around the time of a conference in Kyoto, he visited Japan as a Fulbright lecturer and got to know Japanese researchers.",
    },
  ],
  impact: {
    lead: "His research on electrons in disordered materials deepened understanding of the electrical properties of matter. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Electrons in disordered materials",
        value: "1958",
        note: "He showed when electrons can move freely and when they stay in one place.",
      },
      {
        label: "Bell Laboratories",
        value: "Until 1984",
        note: "He did research at Bell Laboratories and later became a professor at Princeton University.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

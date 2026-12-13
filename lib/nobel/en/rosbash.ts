import type { NobelEn } from "./types";

// マイケル・ロスバッシュの英語版。日本語のページ（laureates/rosbash.ts）の訳。新しい事実は足していない。

export const ROSBASH_EN: NobelEn = {
  tagline:
    "An American scientist who studied clock genes and mechanisms with Hall. In graduate school he drove a white car with a blue door.",
  data: [
    ["Born", "7 March 1944, Kansas City, Missouri, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2017 (one third each with Hall and Young)"],
    ["Affiliation at the time", "Brandeis University and Howard Hughes Medical Institute (United States)"],
    ["Education", "Caltech; a year in Paris; 1970 doctorate, MIT"],
    ["Career", "About three years at the University of Edinburgh; from 1974 Brandeis University"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Living things have an inner “biological clock” that adjusts the body’s rhythm to day and night. But how this clock works was not known.",
    },
    {
      title: "How he thought about it",
      body: "In 1984 Hall, Rosbash and Young isolated a gene involved in the biological clock (period) in fruit flies. The protein it makes builds up at night and is broken down during the day.",
    },
    {
      title: "How it was confirmed",
      body: "Together with other proteins, it forms a self-regulating clockwork inside cells. The same principles apply to other animals and plants.",
    },
  ],
  stories: [
    {
      title: "A blue door",
      body: "In graduate school he and his advisor owned the same old car model; after swapping a door, he drove a white car with a blue door for a year.",
    },
    {
      title: "“I’d rather be in the lab”",
      body: "His advisor’s shirt reading “I’d rather be in the lab (or maybe playing tennis)” showed him the joy of research.",
    },
    {
      title: "A year in Paris",
      body: "He spent a year in Paris, learned French well and traveled around Europe.",
    },
  ],
  impact: {
    lead: "Discovering how the biological clock works gave major clues for research on sleep and health. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The period gene",
        value: "1984",
        note: "They isolated a biological-clock gene in fruit flies.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

import type { NobelEn } from "./types";

// マイケル・ヤングの英語版。日本語のページ（laureates/mwyoung.ts）の訳。新しい事実は足していない。

export const MWYOUNG_EN: NobelEn = {
  tagline:
    "An American scientist who revealed how the biological clock works. At 11 or 12 he read that migrating birds use an inner clock.",
  data: [
    ["Born", "28 March 1949, Miami, Florida, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2017 (one third each with Hall and Rosbash)"],
    ["Affiliation at the time", "Rockefeller University (United States)"],
    ["Education", "1975 doctorate, University of Texas"],
    ["Career", "Stanford University; from 1978 Rockefeller University"],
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
      title: "Clocks of migrating birds",
      body: "At 11 or 12 he read a book explaining that migrating birds use an inner clock.",
    },
    {
      title: "Model kits",
      body: "He built plastic model kits of the brain and the human body.",
    },
    {
      title: "Quarry ponds",
      body: "He searched for tadpoles and reptiles in the ponds of an old quarry near home.",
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

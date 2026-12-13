import type { NobelEn } from "./types";

// ジェフリー・ホールの英語版。日本語のページ（laureates/jchall.ts）の訳。新しい事実は足していない。

export const JCHALL_EN: NobelEn = {
  tagline:
    "An American scientist who isolated a biological-clock gene in fruit flies. He once recorded the flies’ courtship songs.",
  data: [
    ["Born", "3 May 1945, New York, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2017 (one third each with Rosbash and Young)"],
    ["Affiliation at the time", "University of Maine (United States)"],
    ["Education", "Amherst College; 1971 doctorate, University of Washington, Seattle"],
    ["Career", "California Institute of Technology; from 1974 Brandeis University"],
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
      title: "Fly songs",
      body: "He recorded the courtship songs of male fruit flies with microphones and tape.",
    },
    {
      title: "Flies in the dark",
      body: "At college he learned that fruit flies kept in constant darkness still have daily rhythms.",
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

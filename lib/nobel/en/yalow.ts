import type { NobelEn } from "./types";

// ロザリン・ヤローの英語版。日本語のページ（laureates/yalow.ts）の訳。新しい事実は足していない。

export const YALOW_EN: NobelEn = {
  tagline:
    "A physicist who, together with Solomon Berson, developed a method of measuring tiny amounts of hormones in the blood using markers that give off radiation.",
  data: [
    ["Born", "19 July 1921, New York, United States"],
    ["Died", "30 May 2011, New York, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1977 (one half)"],
    [
      "Affiliation at the time",
      "Veterans Administration Hospital (Bronx, New York, United States)",
    ],
    [
      "Education",
      "1941: graduated from Hunter College; 1945: doctorate in nuclear physics, University of Illinois",
    ],
    [
      "Career",
      "1946–50: taught physics at Hunter College; from 1947: Veterans Administration Hospital in the Bronx (full-time from 1950)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Hormones are present in the blood only in very tiny amounts. There was no way of measuring those amounts accurately.",
    },
    {
      title: "How she thought about it",
      body: "Yalow, a nuclear physicist, together with Solomon Berson devised a method of tracking hormones such as insulin using radioactive iodine as a marker.",
    },
    {
      title: "How it was confirmed",
      body: "The result was “radioimmunoassay.” It became possible to measure the amounts of extremely small quantities of substances, such as hormones in the blood.",
    },
  ],
  stories: [
    {
      title: "An early reader",
      body: "She could read before she entered kindergarten. By her first year of junior high school she had decided to go into mathematics.",
    },
    {
      title: "From chemistry to physics",
      body: "At high school a chemistry teacher showed her the joy of chemistry. At college she became absorbed in physics, especially nuclear physics.",
    },
    {
      title: "Twenty-two years of collaboration",
      body: "From 1950 she worked with the physician Solomon Berson. Their collaboration lasted 22 years.",
    },
  ],
  impact: {
    lead: "Radioimmunoassay came into wide use as a way of measuring extremely small amounts of substances in the blood. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Radioimmunoassay",
        value: "From 1959",
        note: "Starting with measuring insulin in the blood, she made it possible to measure tiny amounts of hormones.",
      },
      {
        label: "Collaboration with Berson",
        value: "1950–1972",
        note: "She worked with Solomon Berson for 22 years at the Veterans Administration Hospital.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

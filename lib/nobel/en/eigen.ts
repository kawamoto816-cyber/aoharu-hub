import type { NobelEn } from "./types";

// マンフレート・アイゲンの英語版。日本語のページ（laureates/eigen.ts）の訳。新しい事実は足していない。

export const EIGEN_EN: NobelEn = {
  tagline:
    "A German chemist who, using sound waves and other means, created ways to measure very fast chemical reactions lasting from one second down to a billionth of a second (one nanosecond).",
  data: [
    ["Born", "9 May 1927, Bochum, Germany"],
    ["Died", "6 February 2019"],
    ["Prize", "Nobel Prize in Chemistry 1967 (one half)"],
    [
      "Affiliation at the time",
      "Max Planck Institute for Physical Chemistry (Göttingen, Germany)",
    ],
    [
      "Education",
      "1945: physics and chemistry at the University of Göttingen; 1951: doctorate",
    ],
    [
      "Career",
      "Max Planck Institute for Physical Chemistry; 1964: Director",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In a chemical reaction, atoms and molecules rearrange into new forms. This can happen very quickly. How can reactions that are too fast be measured?",
    },
    {
      title: "How he thought about it",
      body: "In 1953 Eigen devised a way of using high-frequency sound waves to set off fast chemical reactions, such as a salt dissolving in water. From the energy of the sound waves, the speed of the reaction could be calculated.",
    },
    {
      title: "How it was confirmed",
      body: "In 1953–1963 he created a number of methods for measuring very fast reactions, from one second down to one nanosecond (a billionth of a second). He also studied the effect of electric voltage on chemical change.",
    },
  ],
  stories: [
    {
      title: "A musician’s son",
      body: "His father was a chamber musician. Eigen himself was a keen amateur musician in his spare time.",
    },
    {
      title: "Mountain climbing",
      body: "His greatest pleasure on holiday was mountain climbing.",
    },
    {
      title: "Boston every year",
      body: "With his friend and colleague De Maeyer, he went to Boston almost every year to hold discussions with American neurologists and biochemists.",
    },
  ],
  impact: {
    lead: "He opened the way to measuring very fast chemical reactions and later extended this to the chemistry of living things. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The sound-wave method",
        value: "1953",
        note: "He set off fast reactions with high-frequency sound waves and measured them.",
      },
      {
        label: "Times that can be measured",
        value: "1 second to 1 nanosecond",
        note: "In 1953–1963 he created a number of methods for measuring very fast reactions.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

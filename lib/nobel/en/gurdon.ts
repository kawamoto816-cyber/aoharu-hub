import type { NobelEn } from "./types";

// ジョン・ガードンの英語版。日本語のページ（laureates/gurdon.ts）の訳。新しい事実は足していない。

export const GURDON_EN: NobelEn = {
  tagline:
    "A British scientist who, by swapping the nucleus of a frog egg, showed that specialized cells still hold the information to build a body.",
  data: [
    ["Born", "2 October 1933, Dippenhall, United Kingdom"],
    ["Died", "7 October 2025"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2012 (one half each with Shinya Yamanaka)"],
    ["Affiliation at the time", "Gurdon Institute (Cambridge, United Kingdom)"],
    ["Education", "Eton; from 1953 University of Oxford (zoology); doctorate, Oxford"],
    ["Career", "California Institute of Technology; from 1962 University of Oxford; from 1971 Cambridge"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "As the body grows, cells become specialized, such as skin or intestinal cells. Does the nucleus of a specialized cell still hold the information to build a whole body?",
    },
    {
      title: "How he thought about it",
      body: "In 1962 Gurdon replaced the nucleus of a frog egg with the nucleus of a tadpole’s intestinal cell. The egg grew into a new frog, showing that a specialized cell’s nucleus still holds all the information to build a body.",
    },
    {
      title: "How it was confirmed",
      body: "More than 40 years later, in 2006, Shinya Yamanaka showed that adding a few genes could return mouse cells to a state able to become any cell. The two shared the 2012 Nobel Prize in Physiology or Medicine.",
    },
  ],
  stories: [
    {
      title: "Drawing an orange",
      body: "At eight, asked to draw an orange, he began with the stalk, reasoning that an orange would not float in space.",
    },
    {
      title: "Butterflies and moths",
      body: "At about eight he collected butterflies and moths and raised caterpillars.",
    },
    {
      title: "A new sawfly",
      body: "As a student he caught an insect in a wood that turned out to be a sawfly species new to Britain.",
    },
  ],
  impact: {
    lead: "The nuclear-transfer experiment became the starting point for research on “resetting” cells. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Frog nuclear transfer",
        value: "1962",
        note: "He grew a new frog from the nucleus of a tadpole intestinal cell.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

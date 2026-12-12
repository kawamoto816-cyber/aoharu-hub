import type { NobelEn } from "./types";

// ロバート・バーンズ・ウッドワードの英語版。日本語のページ（laureates/woodward.ts）の訳。新しい事実は足していない。

export const WOODWARD_EN: NobelEn = {
  tagline:
    "An American chemist who built complex natural substances such as quinine, cholesterol and chlorophyll, the substance that makes leaves green, by hand through many steps.",
  data: [
    ["Born", "10 April 1917, Boston, United States"],
    ["Died", "8 July 1979"],
    ["Prize", "Nobel Prize in Chemistry 1965 (sole laureate)"],
    ["Affiliation at the time", "Harvard University (United States)"],
    [
      "Education",
      "1936: graduated from the Massachusetts Institute of Technology; 1937: doctorate at the same institute",
    ],
    [
      "Career",
      "From 1937: Harvard University; 1950: Professor; from 1963 also directed the Woodward Research Institute in Basel, Switzerland",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Nature contains a great many organic substances, which contain carbon. Making them by hand (synthesising them) requires complicated work in many steps.",
    },
    {
      title: "How he thought about it",
      body: "Woodward mastered the art of synthesis through these many steps.",
    },
    {
      title: "How it was confirmed",
      body: "In the 1950s and 1960s he succeeded in synthesising many substances, including quinine, cholesterol, cortisone, several antibiotics and chlorophyll, which makes leaves green.",
    },
  ],
  stories: [
    {
      title: "Chemistry from an early age",
      body: "He was drawn to chemistry from a very early age, and through primary and secondary school he pursued chemistry on his own for enjoyment.",
    },
    {
      title: "Leaving university, and returning",
      body: "He entered the Massachusetts Institute of Technology in 1933, but because he neglected his formal studies he was excluded at the end of the autumn term of 1934. He was readmitted in the autumn of 1935, graduated in 1936 and took his doctorate in 1937.",
    },
    {
      title: "More than 250 colleagues",
      body: "In Cambridge (Harvard University) and later in Basel, he worked with more than 250 colleagues.",
    },
  ],
  impact: {
    lead: "He widened the way to making complex natural substances by hand. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Synthesis of many substances",
        value: "1950s–1960s",
        note: "Quinine, cholesterol, cortisone, antibiotics, chlorophyll and others.",
      },
      {
        label: "Woodward Research Institute",
        value: "From 1963",
        note: "He also directed research at the institute in Basel, Switzerland.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

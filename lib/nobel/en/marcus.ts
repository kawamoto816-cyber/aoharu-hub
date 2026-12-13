import type { NobelEn } from "./types";

// ルドルフ・マーカスの英語版。日本語のページ（laureates/marcus.ts）の訳。新しい事実は足していない。

export const MARCUS_EN: NobelEn = {
  tagline:
    "A chemist who created a theory that can calculate how fast electrons jump from molecule to molecule in a liquid.",
  data: [
    ["Born", "21 July 1923, Montreal, Canada"],
    ["Prize", "Nobel Prize in Chemistry 1992 (sole laureate)"],
    ["Affiliation at the time", "California Institute of Technology (Pasadena, United States)"],
    ["Education", "Baron Byng High School, Montreal; McGill University (chemistry, doctorate 1946)"],
    ["Career", "1949: University of North Carolina; 1950s: Polytechnic Institute of Brooklyn; 1964: University of Illinois; from 1978 professor at the California Institute of Technology"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Reactions in which electrons move from molecule to molecule happen in many places, from rusting metals to photosynthesis. But how to calculate the speed at which electrons move in a liquid was not known.",
    },
    {
      title: "How he thought about it",
      body: "From 1956 to 1965 Marcus reasoned that for an electron to move, the shapes and energies of the surrounding molecules and liquid must change a little. From how that energy changes, he built a theory that can calculate the speed of the reaction.",
    },
    {
      title: "How it was confirmed",
      body: "The theory also predicted that if the force driving the reaction becomes too large, the reaction actually slows down (the inverted region). This was doubted at first but confirmed in the late 1980s. The Nobel Foundation’s announcement says the theory helps in understanding photosynthesis, corrosion, plastics that conduct electricity and more.",
    },
  ],
  stories: [
    {
      title: "A chemistry set",
      body: "Early in high school he used a chemistry set at home and was drawn to chemistry, after mathematics.",
    },
    {
      title: "A teacher who gave him a chance",
      body: "In 1949 he began research on the theory of reaction rates under Professor Rice at the University of North Carolina.",
    },
    {
      title: "The astronomy library",
      body: "At the University of Illinois he spent his free time in the astronomy library, learning about the motion of stars and planets.",
    },
  ],
  impact: {
    lead: "Marcus’s theory became the foundation for thinking about electron-transfer reactions. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Theory of electron transfer",
        value: "1956–1965",
        note: "He created a theory that can calculate how fast electrons move in a liquid.",
      },
      {
        label: "The inverted region",
        value: "Confirmed in the late 1980s",
        note: "His prediction that reactions slow when the driving force is too large was confirmed by experiments.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

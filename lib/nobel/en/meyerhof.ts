import type { NobelEn } from "./types";

// オットー・マイヤーホフの英語版。日本語のページ（laureates/meyerhof.ts）の訳。新しい事実は足していない。

export const MEYERHOF_EN: NobelEn = {
  tagline:
    "He showed that when a muscle works, lactic acid is formed from sugar, and that during recovery at rest, part of the lactic acid is turned back into sugar with the use of oxygen.",
  photoAlt: "Black-and-white portrait photograph of a man",
  photoCaption: "Otto Meyerhof (1923)",
  data: [
    ["Born", "12 April 1884, Hanover, Germany"],
    ["Died", "6 October 1951, Philadelphia, United States"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1922 (shared with Hill; actually presented in 1923)",
    ],
    ["Affiliation at the time", "Kiel University"],
    [
      "Education",
      "Medicine at Freiburg, Berlin, Strasbourg and Heidelberg (graduated 1909)",
    ],
    [
      "Career",
      "1912: Kiel; 1924: Berlin-Dahlem; 1929: head of an institute in Heidelberg; 1940: University of Pennsylvania, United States",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "What chemical changes take place in the body when a muscle moves? How are sugar, lactic acid and oxygen involved?",
    },
    {
      title: "How he thought about it",
      body: "At the end of the 1910s, Meyerhof measured, in frog muscle, the heat given off and the amount of oxygen used. He then studied how sugar and lactic acid change inside the muscle.",
    },
    {
      title: "How it was confirmed",
      body: "When a muscle works, lactic acid is formed from sugar. During recovery, part of the lactic acid is burned with oxygen and the rest is turned back into sugar. There was a fixed relationship between the amount of oxygen and the change in lactic acid.",
    },
  ],
  stories: [
    {
      title: "Days of illness and reading",
      body: "At about 16 he spent a long time in bed with a kidney illness. During that time he read many books and wrote poetry. After studying medicine, he first did research in psychology and philosophy.",
    },
    {
      title: "Meeting Warburg",
      body: "In Heidelberg he came under the influence of Otto Warburg and turned to research on how cells work.",
    },
    {
      title: "From Germany to the United States",
      body: "In 1938, as conditions became difficult, he left Germany and moved to Paris. In 1940, when German forces entered France, he escaped through Spain to the United States and continued his research at the University of Pennsylvania.",
    },
  ],
  impact: {
    lead: "The study of sugar and lactic acid in muscle became a foundation for understanding how the body produces energy. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Extracting enzymes from muscle",
        value: "1925",
        note: "He made it possible to reproduce, in a test tube, the changes from glycogen to lactic acid.",
      },
      {
        label: "The change in the body he studied",
        value: "Sugar → lactic acid",
        note: "It later became the basis of the “Embden–Meyerhof theory of glycolysis.”",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of the research on the chemistry of muscle. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

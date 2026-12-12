import type { NobelEn } from "./types";

// ゲルハルト・ドーマクの英語版。日本語のページ（laureates/domagk.ts）の訳。新しい事実は足していない。

export const DOMAGK_EN: NobelEn = {
  tagline:
    "He found that the red dye “prontosil” acts against disease-causing bacteria. This discovery became the basis of the family of medicines called sulfa drugs.",
  photoAlt: "Black-and-white photograph of a man in a suit sitting on a chair",
  photoCaption: "Gerhard Domagk (1951)",
  data: [
    ["Born", "30 October 1895, Lagow, Brandenburg (now Poland)"],
    ["Died", "24 April 1964"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1939 (sole laureate)"],
    ["Affiliation at the time", "Münster University (Germany)"],
    [
      "Education",
      "University of Kiel (medicine; passed the state examination in 1921)",
    ],
    [
      "Career",
      "Lecturer in pathological anatomy, Münster University; from 1927: research in the laboratories of a chemical company (I.G. Farben); 1958: Professor, Münster University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In the 19th century it was learned that many diseases are caused by infection with tiny living things (micro-organisms). But for a long time it was thought difficult to make a medicine that acts against bacteria inside the body.",
    },
    {
      title: "How he thought about it",
      body: "In the laboratories of a chemical company, Domagk tested many chemical substances to see whether they act against bacteria. In 1932 he found that a red dye, “Prontosil rubrum,” protects animals against staphylococci and streptococci.",
    },
    {
      title: "How it was confirmed",
      body: "Domagk did not immediately announce whether it works in the same way in humans, but waited until the results of trials in patients by hospital doctors were complete in 1935. This discovery became the basis of the family of medicines called sulfa drugs.",
    },
  ],
  stories: [
    {
      title: "Medicines for tuberculosis too",
      body: "Afterwards he also worked on developing medicines for tuberculosis (Conteben and Neoteben). In his later years he aimed at research on medicines for cancer.",
    },
    {
      title: "Made to decline the prize",
      body: "Domagk was made to decline the prize by the authorities of his country, but later received the diploma and the medal.",
    },
    {
      title: "Painting was his pleasure",
      body: "He enjoyed painting. In 1960 he received the Order of the Rising Sun from Japan.",
    },
  ],
  impact: {
    lead: "The discovery of prontosil opened the way to curing bacterial diseases with medicines. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Sulfa drugs",
        value: "The first family of antibiotics",
        note: "Domagk’s discovery became the basis of many sulfa drugs.",
      },
      {
        label: "Results of trials in patients",
        value: "1935",
        note: "He waited until the results of trials by hospital doctors were complete.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

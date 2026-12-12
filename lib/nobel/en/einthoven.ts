import type { NobelEn } from "./types";

// ウィレム・アイントホーフェンの英語版。日本語のページ（laureates/einthoven.ts）の訳。新しい事実は足していない。

export const EINTHOVEN_EN: NobelEn = {
  tagline:
    "He built the “string galvanometer,” an instrument that accurately measures the very weak electricity that flows on the surface of the body when the heart beats, and made the electrocardiogram a tool for examining disease.",
  photoAlt: "Black-and-white portrait photograph of a bearded man",
  photoCaption: "Willem Einthoven (1906, Leiden University)",
  data: [
    [
      "Born",
      "21 May 1860, Semarang, Java, Dutch East Indies (now Indonesia)",
    ],
    ["Died", "29 September 1927, Leiden, the Netherlands"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1924 (sole laureate)"],
    ["Affiliation at the time", "Leiden University"],
    ["Education", "Studied medicine at the University of Utrecht (doctorate 1885)"],
    [
      "Career",
      "From 1886: Professor of Physiology, Leiden University (he worked there all his life)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "At the end of the 1800s it was known that when the heart beats, very weak electricity flows on the surface of the body. But that electricity is so weak that there was no way to measure it accurately.",
    },
    {
      title: "How he thought about it",
      body: "Einthoven devised the “string galvanometer,” an instrument that can measure very weak electricity accurately without correction by difficult calculations. It took three years to complete and was finished in 1903.",
    },
    {
      title: "How it was confirmed",
      body: "With the string galvanometer, the changes in the heart’s electricity could be recorded accurately. This record is the electrocardiogram. Einthoven studied the electrocardiogram from every side, and received the Nobel Prize for this work.",
    },
  ],
  stories: [
    {
      title: "Born on Java",
      body: "His father was an army doctor on Java and later became a town physician in Semarang. His father died when he was six, and four years later his mother moved with her six children to Utrecht in the Netherlands.",
    },
    {
      title: "Founding a rowing club",
      body: "As a student he loved sport and was one of the founders of the Utrecht student rowing club. He also served as president of the gymnastics and fencing union.",
    },
    {
      title: "A physician who was like a physicist",
      body: "According to the biographical page, his talent lay more in physics than in physiology. He also studied how the eye focuses, optical illusions and sound.",
    },
  ],
  impact: {
    lead: "The electrocardiogram became an important tool for examining diseases of the heart. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "String galvanometer",
        value: "1903",
        note: "He built an instrument that accurately measures very weak electricity.",
      },
      {
        label: "Time to complete",
        value: "3 years",
        note: "Improving the string galvanometer took three years of effort.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of the electrocardiogram. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

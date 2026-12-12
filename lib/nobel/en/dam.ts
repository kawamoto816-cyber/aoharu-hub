import type { NobelEn } from "./types";

// ヘンリク・ダムの英語版。日本語のページ（laureates/dam.ts）の訳。新しい事実は足していない。

export const DAM_EN: NobelEn = {
  tagline:
    "He discovered vitamin K, a substance needed for blood to clot. The discovery became especially important in treating bleeding in small children.",
  photoAlt:
    "Black-and-white photograph of a man in a suit holding his glasses in his hand",
  photoCaption: "Henrik Dam (1951)",
  data: [
    ["Born", "21 February 1895, Copenhagen, Denmark"],
    ["Died", "17 April 1976"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1943 (one half each with Doisy; awarded in 1944)",
    ],
    [
      "Affiliation at the time",
      "Polytechnic Institute, Copenhagen (Denmark)",
    ],
    [
      "Education",
      "Polytechnic Institute, Copenhagen (chemistry, 1920); studied microchemistry under Pregl in Graz, Austria; doctorate at the University of Copenhagen in 1934",
    ],
    [
      "Career",
      "Institute of Biochemistry, University of Copenhagen; 1941: Professor of Biochemistry, Polytechnic Institute, Copenhagen; 1942–1945: University of Rochester, United States",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Besides carbohydrates, proteins and fats, the body needs vitamins. Dam noticed that chickens fed on a diet low in fat did not readily stop bleeding. What were they lacking?",
    },
    {
      title: "How he thought about it",
      body: "In 1934 he showed that adding hemp seeds to the feed checks the bleeding. He therefore concluded that hemp seeds contain a substance needed for blood to clot. This is vitamin K.",
    },
    {
      title: "How it was confirmed",
      body: "After that he studied where vitamin K occurs in animals and plants, what it does, and how it can be used in human medicine. Together with Karrer of Switzerland he also worked on isolating pure vitamin K.",
    },
  ],
  stories: [
    {
      title: "With Karrer and Pregl",
      body: "He studied microchemistry under Pregl in Graz, Austria, and in 1935 did joint research with Karrer in Zurich.",
    },
    {
      title: "The prize came while he was in the United States",
      body: "He received the Nobel Prize while he was doing research at the University of Rochester in the United States, from 1942 to 1945. He returned to Denmark in 1946.",
    },
    {
      title: "A prize presented the following year",
      body: "The Prize in Physiology or Medicine for 1943 was not decided in that year’s selection, and was awarded to Dam and Doisy in the following year, 1944.",
    },
  ],
  impact: {
    lead: "The discovery of vitamin K helped in the treatment of bleeding. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Discovery of vitamin K",
        value: "1934",
        note: "He concluded that hemp seeds contain a substance needed for blood to clot.",
      },
      {
        label: "Where it became especially important",
        value: "Bleeding in small children",
        note: "Knowledge of vitamin K helped in treating bleeding in children.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

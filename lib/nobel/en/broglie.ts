import type { NobelEn } from "./types";

// ルイ・ド・ブロイの英語版。日本語のページ（laureates/broglie.ts）の訳。新しい事実は足していない。
// 2つ目の話は、軍にいたことを訳していない（ノーベル賞ページの決まり）。

export const BROGLIE_EN: NobelEn = {
  tagline:
    "He reasoned that small particles such as electrons can also be described as “waves.” He first studied history, then turned to physics and laid the foundations of a new physics.",
  photoAlt: "Black-and-white portrait photograph of a man",
  photoCaption: "Louis de Broglie (1929)",
  data: [
    ["Born", "15 August 1892, Dieppe, France"],
    ["Died", "19 March 1987"],
    ["Prize", "Nobel Prize in Physics 1929 (sole laureate)"],
    [
      "Affiliation at the time",
      "Sorbonne University (University of Paris), Institut Henri Poincaré",
    ],
    [
      "Education",
      "1910: degree in history; 1913: degree in science; 1924: doctorate, University of Paris",
    ],
    [
      "Career",
      "1932: Professor of Theoretical Physics, University of Paris; 1933: member of the French Academy of Sciences",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "It had become clear that light can be seen both as a wave and as particles. Then do “particles” such as electrons also behave as waves?",
    },
    {
      title: "How he thought about it",
      body: "In 1924, in his doctoral thesis, de Broglie put forward the idea that particles such as electrons can be described not only as particles but also as waves. The idea was so new that it was at first received with astonishment.",
    },
    {
      title: "How it was confirmed",
      body: "In 1927 Davisson and Germer found that when a stream of electrons strikes a crystal, it spreads out like a wave (it is diffracted). De Broglie’s idea was fully confirmed and became the foundation of a new physics called “wave mechanics.”",
    },
  ],
  stories: [
    {
      title: "From history to physics",
      body: "He first studied literature and history and took a degree in history in 1910. He then turned to physics and took a degree in science in 1913. He was also drawn to the experimental research of his brother Maurice and others.",
    },
    {
      title: "Wireless at the Eiffel Tower",
      body: "From 1914 to 1918 he worked with wireless and spent the time at the Eiffel Tower. In his spare time he studied technical problems.",
    },
    {
      title: "Physics for everyone",
      body: "He wrote more than 25 books. In 1952 he received the UNESCO Kalinga Prize for his work in explaining the new physics clearly to the general public.",
    },
  ],
  impact: {
    lead: "The idea that the electron is also a wave was of very great importance for the development of quantum mechanics (the physics of the world of atoms). Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Doctoral thesis",
        value: "1924",
        note: "“Researches on the quantum theory.” It set out the idea of describing the electron as a wave.",
      },
      {
        label: "Discovery of electron diffraction",
        value: "1927",
        note: "The idea was confirmed by the experiment of Davisson and Germer.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

import type { NobelEn } from "./types";

// セント＝ジェルジ・アルベルトの英語版。日本語のページ（laureates/szentgyorgyi.ts）の訳。新しい事実は足していない。

export const SZENTGYORGYI_EN: NobelEn = {
  tagline:
    "He isolated vitamin C (ascorbic acid) and studied how it works. He also found that paprika contains a large amount of vitamin C.",
  photoAlt: "Black-and-white photograph of a white-haired man",
  photoCaption: "Albert Szent-Györgyi (around 1948–1950)",
  data: [
    ["Born", "16 September 1893, Budapest, Hungary"],
    ["Died", "22 October 1986"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1937 (sole laureate)"],
    ["Affiliation at the time", "Szeged University (Hungary)"],
    ["Education", "Budapest (entered university in 1911)"],
    [
      "Career",
      "1930: Professor of Medical Chemistry, Szeged University; 1947: Institute for Muscle Research, Woods Hole, United States",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In the body, energy is extracted by “burning” (oxidising) food little by little. How does this process go forward?",
    },
    {
      title: "How he thought about it",
      body: "At the beginning of the 1930s Szent-Györgyi studied these reactions in the body and showed that substances that help a reaction without being changed themselves (catalysts) are involved in the sequence of reactions. It also became clear that substances such as fumaric acid play an important part.",
    },
    {
      title: "How it was confirmed",
      body: "While working in Cambridge and the United States, he isolated a substance from the adrenal gland (an organ above the kidney). This is what is now called ascorbic acid (vitamin C). After returning to Hungary he showed that it prevents scurvy, and found that paprika contains a large amount of vitamin C.",
    },
  ],
  stories: [
    {
      title: "Around the laboratories of Europe",
      body: "He did research in laboratories in many countries, including Leiden and Groningen in the Netherlands, Cambridge in the United Kingdom (under Hopkins) and the United States.",
    },
    {
      title: "The puzzle of muscle too",
      body: "From 1938 he began research on muscle, and found the proteins actin and myosin and the complex formed by the two.",
    },
    {
      title: "Sailing and mountaineering",
      body: "He loved sport, especially sailing and mountaineering.",
    },
  ],
  impact: {
    lead: "The discovery of vitamin C and research on oxidation in the body advanced the understanding of nutrition and of how the body works. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "A vegetable rich in vitamin C",
        value: "Paprika",
        note: "He found that paprika is a rich source of vitamin C.",
      },
      {
        label: "Research on muscle",
        value: "From 1938",
        note: "He found actin and myosin.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

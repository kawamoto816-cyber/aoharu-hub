import type { NobelEn } from "./types";

// デイビッド・ジュリアスの英語版。日本語のページ（laureates/djulius.ts）の訳。新しい事実は足していない。

export const DJULIUS_EN: NobelEn = {
  tagline:
    "An American scientist who used the burning compound in chili peppers to find the receptor that senses heat. His high-school teacher taught physics with baseballs.",
  data: [
    ["Born", "4 November 1955, New York, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2021 (one half each with Patapoutian)"],
    ["Affiliation at the time", "University of California, San Francisco (United States)"],
    ["Education", "1984 doctorate, University of California, Berkeley"],
    ["Career", "From 1984 research at Columbia University; from 1989 UC San Francisco"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "We instantly sense warmth, cold and touch. But how nerves turn heat and pressure into electrical signals was not known.",
    },
    {
      title: "How he thought about it",
      body: "In the late 1990s Julius used capsaicin, the burning compound in chili peppers, to find a heat-sensing receptor (TRPV1). Around 2002 a cold-sensing receptor (TRPM8) was also found. Patapoutian used pressure-sensitive cells and in 2010 reported the pressure-sensing receptors PIEZO1 and PIEZO2.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says the discoveries help explain how we sense body position and movement and how blood pressure and breathing are regulated, and treatments for conditions such as chronic pain are being developed.",
    },
  ],
  stories: [
    {
      title: "Physics with a baseball",
      body: "His high-school physics teacher taught by plotting the path of a baseball, which made him think of a science career.",
    },
    {
      title: "Afternoon basketball",
      body: "School ended around noon, leaving time for basketball and exploring New York City.",
    },
    {
      title: "A major-league friend",
      body: "A high-school friend later became a major-league baseball player and coach.",
    },
  ],
  impact: {
    lead: "Finding the sensors for temperature and pressure deepened understanding of our senses. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The heat receptor",
        value: "Late 1990s",
        note: "He used capsaicin to find the receptor that senses heat.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

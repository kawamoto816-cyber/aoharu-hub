import type { NobelEn } from "./types";

// アーチボルド・ヒルの英語版。日本語のページ（laureates/hill.ts）の訳。新しい事実は足していない。

export const HILL_EN: NobelEn = {
  tagline:
    "He measured the tiny amount of heat that a muscle gives off when it works, and studied how muscles use energy. He showed that muscle activity is divided into two phases: working, and recovering afterwards.",
  photoAlt: "Black-and-white portrait photograph of a white-haired man",
  photoCaption: "Archibald Hill",
  data: [
    ["Born", "26 September 1886, Bristol, United Kingdom"],
    ["Died", "3 June 1977, Cambridge, United Kingdom"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1922 (shared with Meyerhof; actually presented in 1923)",
    ],
    ["Affiliation at the time", "University of London"],
    [
      "Education",
      "Studied mathematics at the University of Cambridge (1907), then turned to physiology",
    ],
    [
      "Career",
      "1920: Professor, University of Manchester; 1923: Professor, University College London",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Muscles work with energy from chemical reactions in the body. Until then, it was thought that the movement of a muscle and the chemical reactions happen side by side at the same time.",
    },
    {
      title: "How he thought about it",
      body: "Hill measured the heat given off when a frog’s muscle works. The change is tiny, about 0.003°C, and happens within a few hundredths of a second. He devised a way to measure it accurately.",
    },
    {
      title: "How it was confirmed",
      body: "Measuring the heat showed that the chemical reactions happen later than the movement of the muscle. The chemical reactions of muscle have a “working phase,” which needs no oxygen, and a “recovery phase,” which needs oxygen.",
    },
  ],
  stories: [
    {
      title: "From mathematics to physiology",
      body: "At the University of Cambridge he studied mathematics and did very well. On his teacher’s advice he went on to research in physiology.",
    },
    {
      title: "Working with Meyerhof",
      body: "From 1919 he worked closely and continuously with Meyerhof of Germany on muscle research. The two shared the Nobel Prize for the same year.",
    },
    {
      title: "Heat in nerves too",
      body: "Later he discovered that heat is also produced when a signal travels along a nerve.",
    },
  ],
  impact: {
    lead: "The study of heat in muscle became a foundation for thinking about how the body works during exercise. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Temperature change measured",
        value: "About 0.003°C",
        note: "He measured a change that happens within a few hundredths of a second.",
      },
      {
        label: "Start of the research",
        value: "1910s",
        note: "Using frog muscle, he studied how muscles use energy.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of the research on heat in muscle. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

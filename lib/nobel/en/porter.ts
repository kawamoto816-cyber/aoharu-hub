import type { NobelEn } from "./types";

// ジョージ・ポーターの英語版。日本語のページ（laureates/porter.ts）の訳。新しい事実は足していない。

export const PORTER_EN: NobelEn = {
  tagline:
    "A British chemist who, with his teacher Norrish, created “flash photolysis,” which uses very brief flashes of light to observe substances that appear only for an instant.",
  data: [
    ["Born", "6 December 1920, Stainforth (Yorkshire), United Kingdom"],
    ["Died", "31 August 2002"],
    ["Prize", "Nobel Prize in Chemistry 1967 (one quarter)"],
    ["Affiliation at the time", "The Royal Institution (London, United Kingdom)"],
    [
      "Education",
      "1938: scholar at the University of Leeds; 1945: research under Norrish at the University of Cambridge",
    ],
    [
      "Career",
      "1955: Professor, University of Sheffield; 1966: Director of the Royal Institution",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Partway through a chemical reaction there are substances that appear for only an instant and then vanish. How can they be observed?",
    },
    {
      title: "How he thought about it",
      body: "From 1945 he did research under Norrish in Cambridge, and about a year later he hit upon the idea of using a flash of light shorter than the time those substances exist. In early summer 1947 he began building the apparatus.",
    },
    {
      title: "How it was confirmed",
      body: "He set off reactions with light and followed how they proceeded by recording the spectrum of light characteristic of each substance. By 1949 it was being used on various gases. The method is called “flash photolysis.”",
    },
  ],
  stories: [
    {
      title: "New substances seen in the darkroom",
      body: "Seeing the spectra of new, fleeting substances appear one after another under the darkroom light was one of the most thrilling experiences of his life.",
    },
    {
      title: "Communicating science",
      body: "He was interested in communication between scientists of different fields and between scientists and non-scientists, and took part in many films and television programmes.",
    },
    {
      title: "Sailing as a hobby",
      body: "His greatest pleasure was sailing.",
    },
  ],
  impact: {
    lead: "He created a way of observing substances that appear only for an instant and extended it to many problems in physics, chemistry and biology. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "A lamp for very brief flashes",
        value: "Late 1940s",
        note: "With Norrish he built a powerful lamp giving very brief flashes of light.",
      },
      {
        label: "Towards research on photosynthesis",
        value: "Shorter than a nanosecond",
        note: "He applied flash photolysis to problems of photosynthesis and extended it to times shorter than a nanosecond.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

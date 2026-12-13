import type { NobelEn } from "./types";

// ルイ・ネールの英語版。日本語のページ（laureates/neel.ts）の訳。新しい事実は足していない。

export const NEEL_EN: NobelEn = {
  tagline:
    "A French physicist who explained “antiferromagnetism,” in which the tiny magnets of neighbouring atoms point in opposite directions, and “ferrimagnetism,” in which they point in opposite directions with different strengths.",
  data: [
    ["Born", "22 November 1904, Lyon, France"],
    ["Died", "17 November 2000"],
    ["Prize", "Nobel Prize in Physics 1970 (one half)"],
    ["Affiliation at the time", "University of Grenoble (France)"],
    [
      "Education",
      "1924–1928: École Normale Supérieure, Paris; 1932: doctorate, University of Strasbourg",
    ],
    [
      "Career",
      "1937–1945: Professor, University of Strasbourg; from 1945: Professor, University of Grenoble",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Magnetism takes various forms, some of which arise from the tiny magnets (magnetic moments) of a material’s atoms. In a ferromagnetic material, the tiny magnets all line up in the same direction.",
    },
    {
      title: "How he thought about it",
      body: "In 1932 Néel explained “antiferromagnetism,” a state in which neighbouring tiny magnets in a material point in opposite directions to each other.",
    },
    {
      title: "How it was confirmed",
      body: "In 1947 he also explained “ferrimagnetism,” a state in which the tiny magnets line up in opposite directions and also differ in strength. These discoveries played an important part in the development of computer memory devices and other things.",
    },
  ],
  stories: [
    {
      title: "In Professor Weiss’s laboratory",
      body: "From 1928 to 1939 he began research on magnetism in Professor Weiss’s laboratory in Strasbourg.",
    },
    {
      title: "More than 150 papers",
      body: "Besides antiferromagnetism and ferrimagnetism, he worked on many problems, such as the magnetism of fine particles, and wrote more than 150 papers.",
    },
    {
      title: "A leader among the world’s physicists",
      body: "From 1963 to 1966 he served as President of the International Union of Pure and Applied Physics.",
    },
  ],
  impact: {
    lead: "He explained how the tiny magnets of atoms are arranged, opening up new uses. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Antiferromagnetism and ferrimagnetism",
        value: "1932 and 1947",
        note: "He explained two states in which tiny magnets line up in opposite directions.",
      },
      {
        label: "Computer memory devices",
        value: "An important part in their development",
        note: "These discoveries played an important part in the development of computer memory devices and other things.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

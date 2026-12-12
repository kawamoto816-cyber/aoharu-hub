import type { NobelEn } from "./types";

// ユージン・ウィグナーの英語版。日本語のページ（laureates/wigner.ts）の訳。新しい事実は足していない。

export const WIGNER_EN: NobelEn = {
  tagline:
    "A Hungarian-born physicist who found that the force holding together the protons and neutrons of the nucleus is very strong at close range and very weak at a distance.",
  data: [
    ["Born", "17 November 1902, Budapest (then Austria-Hungary, now Hungary)"],
    ["Died", "1 January 1995"],
    ["Prize", "Nobel Prize in Physics 1963 (one half)"],
    ["Affiliation at the time", "Princeton University (United States)"],
    [
      "Education",
      "Doctorate in engineering, Technische Hochschule Berlin",
    ],
    [
      "Career",
      "Professor of Mathematical Physics at Princeton University from 1938 to 1971",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "After the neutron was discovered, it became clear that the nucleus is made of protons and neutrons (nucleons) and that a force acts to hold the nucleons together.",
    },
    {
      title: "How he thought about it",
      body: "In 1933 Wigner found that the force holding nucleons together is very weak when they are apart and very strong when they are close, as they are inside the nucleus.",
    },
    {
      title: "How it was confirmed",
      body: "He explained a number of properties of nucleons and the force, including the fact that the force between nucleons is the same whether they are protons or neutrons. The prize citation speaks of the discovery and application of fundamental symmetry principles.",
    },
  ],
  stories: [
    {
      title: "A citizen of the United States",
      body: "He became a United States citizen on 8 January 1937.",
    },
    {
      title: "A professor for 33 years",
      body: "From 1938 to 1971 he served as Professor of Mathematical Physics at Princeton University.",
    },
    {
      title: "Many awards",
      body: "He received the Max Planck Medal of the German Physical Society and the National Medal of Science (1969), and honorary degrees from about 20 universities and other institutions.",
    },
  ],
  impact: {
    lead: "He clarified the nature of the force that holds the nucleus together. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The force holding nucleons together",
        value: "1933",
        note: "He found that the force is very strong at close range and very weak at a distance.",
      },
      {
        label: "American Physical Society",
        value: "Vice-President and President",
        note: "He served as Vice-President and President of the American Physical Society.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

import type { NobelEn } from "./types";

// ジュリアン・シュウィンガーの英語版。日本語のページ（laureates/schwinger.ts）の訳。新しい事実は足していない。

export const SCHWINGER_EN: NobelEn = {
  tagline:
    "An American physicist who, with a method called “renormalisation,” resolved the gap between theory and the properties of the electron and contributed to building a new quantum electrodynamics.",
  data: [
    ["Born", "12 February 1918, New York, United States"],
    ["Died", "16 July 1994"],
    [
      "Prize",
      "Nobel Prize in Physics 1965 (with Sin-Itiro Tomonaga and Feynman; one third)",
    ],
    ["Affiliation at the time", "Harvard University (United States)"],
    ["Education", "Columbia University; doctorate 1939"],
    [
      "Career",
      "University of California, Berkeley; later Professor, Harvard University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "After the theory of relativity and quantum mechanics were established, a first theory was formulated to describe the interaction between charged particles and the electromagnetic field.",
    },
    {
      title: "How he thought about it",
      body: "It was found, however, that the electron’s “magnetic moment” (its strength as a tiny magnet) is slightly larger than the theory predicted. The theory therefore had to be reformulated.",
    },
    {
      title: "How it was confirmed",
      body: "In 1948 Schwinger solved this problem with a method called “renormalisation” and contributed to building a new quantum electrodynamics.",
    },
  ],
  stories: [
    {
      title: "A debut at 16",
      body: "Judging by his first paper, he made his debut as a physicist at the age of 16.",
    },
    {
      title: "On Rabi’s advice",
      body: "On the kind advice of friends, especially Rabi at Columbia University, he transferred to Columbia and completed his university studies there.",
    },
    {
      title: "A night-time researcher",
      body: "He preferred to work alone and became a member of staff who did his research at night.",
    },
  ],
  impact: {
    lead: "He resolved the gap between theory and the properties of the electron, leading to a new quantum electrodynamics. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Renormalisation",
        value: "1948",
        note: "He solved the problem of the electron’s magnetic moment with the method of renormalisation.",
      },
      {
        label: "Two kinds of neutrino",
        value: "Early 1957",
        note: "He anticipated that there are two kinds of neutrino.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

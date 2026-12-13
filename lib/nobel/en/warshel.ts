import type { NobelEn } from "./types";

// アリー・ウォーシェルの英語版。日本語のページ（laureates/warshel.ts）の訳。新しい事実は足していない。

export const WARSHEL_EN: NobelEn = {
  tagline:
    "An Israeli-born chemist who combined classical and quantum physics to compute how enzymes work.",
  data: [
    ["Born", "20 November 1940, Kibbutz Sde-Nahum (now Israel)"],
    ["Prize", "Nobel Prize in Chemistry 2013 (one third each with Karplus and Levitt)"],
    ["Affiliation at the time", "University of Southern California (United States)"],
    ["Education", "From 1962 Technion; 1969 doctorate, Weizmann Institute of Science"],
    ["Career", "From 1970 Harvard; Weizmann Institute; MRC Laboratory of Molecular Biology, Cambridge; from 1976 University of Southern California"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Chemists once built molecular models from plastic balls and sticks; now they use computers. But doing everything with quantum calculations only worked for small molecules.",
    },
    {
      title: "How he thought about it",
      body: "In the 1970s Karplus, Levitt and Warshel created methods that calculate the large, slow-moving parts of a molecule with Newton’s classical physics and only the key parts where bonds change with quantum physics.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says the methods are used to simulate how drugs bind their target proteins, catalysts that clean exhaust, and photosynthesis in green leaves.",
    },
  ],
  stories: [
    {
      title: "Saturday races",
      body: "As a child there was a one-kilometre race every Saturday. He was often at the back, yet usually reached the finish first.",
    },
    {
      title: "A computer named Golem",
      body: "The institute’s computer was named Golem after a legendary clay figure, and was unusually precise for its time.",
    },
  ],
  impact: {
    lead: "Computing molecules became as important a tool as experiments in chemistry. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Multiscale models",
        value: "1970s",
        note: "They created methods combining classical and quantum physics to compute molecules.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

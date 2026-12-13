import type { NobelEn } from "./types";

// ヘラルト・トホーフトの英語版。日本語のページ（laureates/thooft.ts）の訳。新しい事実は足していない。

export const THOOFT_EN: NobelEn = {
  tagline:
    "A Dutch physicist who made the theory of particle forces precisely calculable. As a child he built robots with a construction set.",
  data: [
    ["Born", "5 July 1946, Den Helder, the Netherlands"],
    ["Prize", "Nobel Prize in Physics 1999 (one half each with Veltman)"],
    ["Affiliation at the time", "Utrecht University (the Netherlands)"],
    ["Education", "Dalton Lyceum, The Hague; Utrecht University; 1972: doctorate"],
    ["Career", "CERN; from 1974: Utrecht University"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "There was a theory that the electromagnetic force and the “weak force” acting inside atomic nuclei are really one force (the electroweak interaction). But calculations with it ran into problems such as answers becoming infinite, so precise calculation was not possible.",
    },
    {
      title: "How he thought about it",
      body: "In the early 1970s ’t Hooft and Veltman put the theory on a firm mathematical footing so that it could be calculated precisely. ’t Hooft published two papers in 1971.",
    },
    {
      title: "How it was confirmed",
      body: "The calculations became a tool for predicting the properties of new particles. W and Z particles were found in 1983, and the top quark in 1995. The Nobel Foundation’s announcement says the top quark’s mass had been predicted years earlier.",
    },
  ],
  stories: [
    {
      title: "Robots of his own design",
      body: "With a construction set he built robots that could pick things up. He preferred inventing his own models to following the book.",
    },
    {
      title: "Wheels and ants",
      body: "As a toddler he was fascinated by wheels and ants.",
    },
    {
      title: "Math Olympiad",
      body: "At 16 he placed second in the Dutch National Math Olympiad and won math books as a prize.",
    },
  ],
  impact: {
    lead: "Making electroweak theory calculable gave particle physics an important tool. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Papers of 1971",
        value: "1971",
        note: "He published two papers making electroweak theory calculable.",
      },
      {
        label: "Predicting the top quark",
        value: "1995",
        note: "The top quark was found, confirming its predicted mass.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

import type { NobelEn } from "./types";

// マルティヌス・フェルトマンの英語版。日本語のページ（laureates/veltman.ts）の訳。新しい事実は足していない。

export const VELTMAN_EN: NobelEn = {
  tagline:
    "A Dutch physicist who made the theory of particle forces calculable. To avoid calculation errors he devised a computer program that handles formulas.",
  data: [
    ["Born", "27 June 1931, Waalwijk, the Netherlands"],
    ["Died", "4 January 2021, Bilthoven, the Netherlands"],
    ["Prize", "Nobel Prize in Physics 1999 (one half each with ’t Hooft)"],
    ["Affiliation at the time", "Professor Emeritus, University of Michigan (United States)"],
    ["Education", "Finished high school 1948; Utrecht University; 1963: doctorate"],
    ["Career", "From 1961: CERN; from 1966: professor at Utrecht University; from 1981: University of Michigan"],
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
      title: "Fixing radios",
      body: "As a teenager he repaired radios and worked alongside a local plumber.",
    },
    {
      title: "A formula program",
      body: "On the CERN terrace he came up with a computer program for handling formulas (Schoonschip) to avoid algebra errors.",
    },
    {
      title: "Off to Copenhagen",
      body: "He travelled to Copenhagen to consult an expert on a math problem.",
    },
  ],
  impact: {
    lead: "Making electroweak theory calculable gave particle physics an important tool. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Schoonschip",
        value: "1960s",
        note: "He devised a computer program for handling formulas.",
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

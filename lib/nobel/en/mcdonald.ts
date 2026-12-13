import type { NobelEn } from "./types";

// アーサー・マクドナルドの英語版。日本語のページ（laureates/mcdonald.ts）の訳。新しい事実は足していない。

export const MCDONALD_EN: NobelEn = {
  tagline:
    "A physicist who showed with an underground detector in Canada that solar neutrinos change type. He shared the prize year with Takaaki Kajita.",
  data: [
    ["Born", "29 August 1943, Sydney, Nova Scotia, Canada"],
    ["Prize", "Nobel Prize in Physics 2015 (one half each with Takaaki Kajita)"],
    ["Affiliation at the time", "Queen’s University (Kingston, Canada)"],
    ["Education", "1964 Dalhousie University; 1965 master’s, Dalhousie; 1969 doctorate, California Institute of Technology"],
    ["Career", "1969–82 Chalk River Laboratories; 1982–89 professor, Princeton University; 1989–2013 professor, Queen’s University"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Neutrinos are tiny particles produced in the Sun and elsewhere, in three types: electron, muon and tau. Fewer neutrinos from the Sun were detected than expected, which was a mystery.",
    },
    {
      title: "How he thought about it",
      body: "McDonald’s team studied neutrinos from the Sun with a detector deep underground in Canada. Measurements around 2000 showed that electron-type neutrinos born in the Sun change into other types on the way.",
    },
    {
      title: "How it was confirmed",
      body: "Neutrinos changing type (oscillating) shows that neutrinos have mass. Takaaki Kajita in Japan showed the same with neutrinos made in the atmosphere, and the two shared the 2015 Nobel Prize in Physics.",
    },
  ],
  stories: [
    {
      title: "An uphill paper route",
      body: "As a teenager he delivered newspapers on a route that was almost all uphill, especially hard in winter.",
    },
    {
      title: "Measuring gravity",
      body: "As a summer student he measured gravity along roads; an anomaly he found later led to a gypsum mine.",
    },
    {
      title: "To the stars",
      body: "His graduate advisor’s motto was “To the stars through hard work and fun.”",
    },
  ],
  impact: {
    lead: "The discovery of neutrino oscillations greatly changed our understanding of particles. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Measuring solar neutrinos",
        value: "Around 2000",
        note: "He showed solar neutrinos change into other types.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

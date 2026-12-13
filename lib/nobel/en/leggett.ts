import type { NobelEn } from "./types";

// アンソニー・レゲットの英語版。日本語のページ（laureates/leggett.ts）の訳。新しい事実は足していない。

export const LEGGETT_EN: NobelEn = {
  tagline:
    "A British-born physicist who explained how liquid helium-3 becomes a frictionless “superfluid.” He first studied classics and philosophy.",
  data: [
    ["Born", "26 March 1938, London, United Kingdom"],
    ["Died", "8 March 2026"],
    ["Prize", "Nobel Prize in Physics 2003 (one third each with Abrikosov and Ginzburg)"],
    ["Affiliation at the time", "University of Illinois (Urbana, United States)"],
    ["Education", "From 1955 University of Oxford (classics and philosophy); 1961 physics at Oxford; doctorate"],
    ["Career", "1964–65 University of Illinois; from 1967 University of Sussex; from 1983 University of Illinois"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Some metals lose all electrical resistance when cooled to very low temperatures (superconductivity). Liquid helium, at very low temperature, enters a state called “superfluidity” with no viscosity at all. Theories were needed to explain why these happen.",
    },
    {
      title: "How he thought about it",
      body: "In the 1950s Ginzburg built a theory of superconductivity, and Abrikosov used it to explain that in “type II superconductors,” which stay superconducting in strong magnetic fields, the field enters in the form of vortices. In the 1970s Leggett explained theoretically how the atoms of liquid helium-3 pair up and become ordered.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says superconducting materials are used in hospital MRI (magnetic resonance imaging) machines and particle accelerators. Understanding superfluids gives insight into how matter behaves in its lowest, most ordered state.",
    },
  ],
  stories: [
    {
      title: "Holes in the garden",
      body: "As a boy he dug deep holes in the garden and wanted to be an explorer.",
    },
    {
      title: "Chess team",
      body: "He was chosen for England’s under-16 chess team.",
    },
    {
      title: "Love of mountains",
      body: "At 15 he took a mountaineering course and loved the mountains ever after.",
    },
  ],
  impact: {
    lead: "The theories of superconductivity and superfluidity became a foundation of low-temperature physics. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Theory of superfluid helium-3",
        value: "1970s",
        note: "He explained how helium-3 atoms pair up and become ordered.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

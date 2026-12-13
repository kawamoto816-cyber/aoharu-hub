import type { NobelEn } from "./types";

// アレクセイ・アブリコソフの英語版。日本語のページ（laureates/abrikosov.ts）の訳。新しい事実は足していない。

export const ABRIKOSOV_EN: NobelEn = {
  tagline:
    "A physicist who showed theoretically that magnetic fields enter “type II superconductors” as vortices, while they still carry current without resistance.",
  data: [
    ["Born", "25 June 1928, Moscow, Russia"],
    ["Died", "29 March 2017"],
    ["Prize", "Nobel Prize in Physics 2003 (one third each with Ginzburg and Leggett)"],
    ["Affiliation at the time", "Argonne National Laboratory (United States)"],
    ["Education", "1948 Moscow State University; 1951 doctorate, Institute for Physical Problems"],
    ["Career", "1950–69 professor at Moscow State University; 1988 director of the High Pressure Physics Institute; from 1991 Argonne National Laboratory"],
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
      title: "Accepted ten years later",
      body: "In 1957 he published a paper on how vortices line up in superconductors. It was confirmed by experiment and accepted about ten years later.",
    },
    {
      title: "Hydrogen planets",
      body: "In the mid-1950s he also studied the structure of planets made of hydrogen.",
    },
  ],
  impact: {
    lead: "The theories of superconductivity and superfluidity became a foundation of low-temperature physics. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Vortex lattice",
        value: "1957",
        note: "He showed magnetic vortices line up regularly in type II superconductors.",
      },
      {
        label: "MRI and accelerators",
        value: "Today",
        note: "Superconducting materials are used in MRI and particle accelerators.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

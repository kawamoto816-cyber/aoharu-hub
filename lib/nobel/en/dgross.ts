import type { NobelEn } from "./types";

// デイビッド・グロスの英語版。日本語のページ（laureates/dgross.ts）の訳。新しい事実は足していない。

export const DGROSS_EN: NobelEn = {
  tagline:
    "A physicist who showed how the “strong force” binding quarks grows stronger as they move apart. At about 13 he fell in love with physics through popular science books.",
  data: [
    ["Born", "19 February 1941, Washington, D.C., United States"],
    ["Prize", "Nobel Prize in Physics 2004 (one third each with Politzer and Wilczek)"],
    ["Affiliation at the time", "Kavli Institute for Theoretical Physics, University of California, Santa Barbara (United States)"],
    ["Education", "Hebrew University of Jerusalem; 1966 doctorate in physics, University of California, Berkeley"],
    ["Career", "From 1966 Harvard; from 1969 Princeton University; from 1996 director of the Institute for Theoretical Physics, Santa Barbara"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The protons and neutrons in atomic nuclei are each made of three even smaller particles called quarks. How the “strong force” binding quarks together works was a mystery.",
    },
    {
      title: "How he thought about it",
      body: "In 1973 Gross, Politzer and Wilczek showed that quarks behave almost like free particles when very close together, and the force grows stronger as they move apart (asymptotic freedom). The Nobel Foundation’s announcement compares this to a rubber band.",
    },
    {
      title: "How it was confirmed",
      body: "The discovery became a theory called quantum chromodynamics (QCD), part of the Standard Model of particle physics. It also explains why quarks are never found alone but in triplets inside protons and neutrons.",
    },
  ],
  stories: [
    {
      title: "Physics at 13",
      body: "At about 13 he came to love physics through popular science books.",
    },
    {
      title: "Teaching himself math",
      body: "He taught himself mathematics and was excused from math classes at school.",
    },
    {
      title: "A bookworm",
      body: "Growing up in a city without television, he read a great deal.",
    },
  ],
  impact: {
    lead: "Explaining the strong force brought the Standard Model of particle physics closer to completion. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Asymptotic freedom",
        value: "1973",
        note: "They showed quarks act freely when close and the force grows as they separate.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

import type { NobelEn } from "./types";

// フランク・ウィルチェックの英語版。日本語のページ（laureates/wilczek.ts）の訳。新しい事実は足していない。

export const WILCZEK_EN: NobelEn = {
  tagline:
    "A physicist who, as a graduate student, discovered with Gross how the quarks’ “strong force” works. From childhood he loved thinking about huge numbers.",
  data: [
    ["Born", "15 May 1951, New York, United States"],
    ["Prize", "Nobel Prize in Physics 2004 (one third each with Gross and Politzer)"],
    ["Affiliation at the time", "Massachusetts Institute of Technology (United States)"],
    ["Education", "University of Chicago (mathematics); 1974 doctorate in physics, Princeton University"],
    ["Career", "Princeton University and elsewhere; then Massachusetts Institute of Technology"],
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
      title: "Clever coin trading",
      body: "As a young child he tried to come out ahead by swapping pennies, nickels and dimes in complicated ways.",
    },
    {
      title: "Huge numbers",
      body: "To reach very large numbers, he invented his own methods of repeated calculation.",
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

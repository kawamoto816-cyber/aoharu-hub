import type { NobelEn } from "./types";

// スタンリー・コーエンの英語版。日本語のページ（laureates/scohen.ts）の訳。新しい事実は足していない。

export const SCOHEN_EN: NobelEn = {
  tagline:
    "A biochemist who found a substance that makes cells such as skin cells multiply (epidermal growth factor). As a student he collected more than 5,000 earthworms for research.",
  data: [
    ["Born", "17 November 1922, Brooklyn, New York, United States"],
    ["Died", "5 February 2020, Nashville, Tennessee, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1986 (one half each with Levi-Montalcini)"],
    ["Affiliation at the time", "Vanderbilt University School of Medicine (Nashville, United States)"],
    ["Education", "Brooklyn College (biology and chemistry); 1945: master’s, Oberlin College; 1948: doctorate in biochemistry, University of Michigan"],
    ["Career", "1952: Washington University in St. Louis; from 1953 research with Levi-Montalcini; from 1959: Vanderbilt University"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The human body develops as one cell divides and multiplies, gradually becoming different kinds of cells. What decides when cells grow, how much, and what they become?",
    },
    {
      title: "How he thought about it",
      body: "From 1953 Cohen worked with Levi-Montalcini, and in 1956 they isolated a substance that makes nerves grow (NGF). He also noticed that when an extract of mouse salivary glands was injected into newborn mice, their eyes opened early and their teeth came in early. This was “epidermal growth factor (EGF),” which makes cells such as skin cells multiply.",
    },
    {
      title: "How it was confirmed",
      body: "Learning about “growth factors,” substances that decide how cells grow, advanced understanding of birth defects, dementia, slow wound healing, cancer and more. The Nobel Foundation’s announcement says they may also help heal nerve damage and wounds of the skin.",
    },
  ],
  stories: [
    {
      title: "A college with no tuition",
      body: "At Brooklyn College, which charged no tuition, he studied both biology and chemistry, and realized that chemistry could be applied to biology.",
    },
    {
      title: "5,000 earthworms",
      body: "For his doctoral research, finished in 1948, he collected more than 5,000 earthworms from the campus lawn and studied how their bodies work when they have no food.",
    },
    {
      title: "Saving for graduate school",
      body: "To save money for graduate school, he once worked testing for bacteria at a milk plant.",
    },
  ],
  impact: {
    lead: "The discovery of growth factors greatly advanced understanding of how cells grow. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Epidermal growth factor (EGF)",
        value: "From the 1950s",
        note: "He found a growth factor that makes cells of the skin and the cornea of the eye multiply.",
      },
      {
        label: "Isolating NGF",
        value: "1956",
        note: "With Levi-Montalcini he isolated the substance that makes nerves grow.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

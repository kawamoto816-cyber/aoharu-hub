import type { NobelEn } from "./types";

// マイケル・ビショップの英語版。日本語のページ（laureates/bishop.ts）の訳。新しい事実は足していない。

export const BISHOP_EN: NobelEn = {
  tagline:
    "Together with Varmus, he found that the gene of a cancer-causing virus was originally a normal cell gene. He loves music.",
  data: [
    ["Born", "22 February 1936, York, Pennsylvania, United States"],
    ["Died", "20 March 2026, San Francisco, California, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1989 (one half each with Varmus)"],
    ["Affiliation at the time", "University of California School of Medicine, San Francisco (United States)"],
    ["Education", "Gettysburg College (chemistry); Harvard Medical School"],
    ["Career", "After the US National Institutes of Health and Hamburg, Germany, from 1968 the University of California, San Francisco"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Some viruses cause cancer in living things. Such viruses carry a gene that causes cancer (an oncogene). Where did this gene originally come from?",
    },
    {
      title: "How they thought about it",
      body: "In the mid-1970s Bishop and Varmus made a tool (a probe) for finding genes similar to the virus’s cancer gene. They then found that similar genes exist in the normal cells of many kinds of living things.",
    },
    {
      title: "How it was confirmed",
      body: "The virus’s cancer gene had originally been a normal cell gene that the virus had picked up and carried. This discovery showed that cancer can arise when the body’s own genes change, and greatly advanced understanding of how cancer works.",
    },
  ],
  stories: [
    {
      title: "Piano, organ and singing",
      body: "He grew up in rural Pennsylvania, took piano, organ and voice lessons, and came to love music for life.",
    },
    {
      title: "A doctor friend",
      body: "As a teenager he became friends with a local doctor and grew interested in medicine and the human body.",
    },
    {
      title: "A class on viruses",
      body: "In his third year of medical school he took a course on animal viruses, which led him into research.",
    },
  ],
  impact: {
    lead: "Learning that oncogenes come from normal cells greatly changed cancer research. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The origin of oncogenes",
        value: "Mid-1970s",
        note: "He showed that a virus’s cancer gene came from a normal cell gene.",
      },
      {
        label: "University of California, San Francisco",
        value: "From 1968",
        note: "He did research as a professor and later also served as the university’s chancellor.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

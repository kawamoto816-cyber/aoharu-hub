import type { NobelEn } from "./types";

// ハロルド・ヴァーマスの英語版。日本語のページ（laureates/varmus.ts）の訳。新しい事実は足していない。

export const VARMUS_EN: NobelEn = {
  tagline:
    "Together with Bishop, he found that oncogenes come from normal cells. At college he studied literature and edited the student newspaper.",
  data: [
    ["Born", "18 December 1939, Oceanside, New York, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1989 (one half each with Bishop)"],
    ["Affiliation at the time", "University of California School of Medicine, San Francisco (United States)"],
    ["Education", "From 1957 Amherst College; graduate school at Harvard University (English literature); Columbia University medical school"],
    ["Career", "After the US National Institutes of Health, from 1970 research with Bishop at the University of California, San Francisco (professor 1979)"],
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
      title: "A lover of books",
      body: "He grew up in New York and preferred reading to team sports.",
    },
    {
      title: "From science to literature",
      body: "At Amherst he planned to become a doctor, but his studies moved to philosophy and then English literature. He also served as editor of the college newspaper.",
    },
    {
      title: "Toward basic science in medical school",
      body: "Drawn by lectures from teachers at Columbia’s medical school, he went into basic science research.",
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
        label: "Research with Bishop",
        value: "From 1970",
        note: "He began joint research with Bishop at the University of California, San Francisco.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

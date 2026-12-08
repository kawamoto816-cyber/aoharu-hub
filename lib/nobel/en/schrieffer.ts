import type { NobelEn } from "./types";

// シュリーファーの英語版。日本語のページ（laureates/schrieffer.ts）の訳。新しい事実は足していない。

export const SCHRIEFFER_EN: NobelEn = {
  tagline:
    "As a graduate student, he worked with his teacher Bardeen and his colleague Cooper to build the theory that explains superconductivity (the BCS theory).",
  data: [
    ["Born", "31 May 1931, Oak Park, Illinois, USA"],
    ["Died", "27 July 2019"],
    ["Prize", "Nobel Prize in Physics 1972 (shared by three)"],
    [
      "Education",
      "Massachusetts Institute of Technology (electrical engineering, then physics); graduate school at the University of Illinois",
    ],
    [
      "Career",
      "University of Pennsylvania (1962); University of California, Santa Barbara (1980); Florida State University (1992)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Cool a metal to a very low temperature and it becomes a superconductor: its electrical resistance disappears. But no one had been able to explain why.",
    },
    {
      title: "How he thought about it",
      body: "In graduate school at the University of Illinois, he took the theory of superconductivity as the subject of his doctoral thesis under Bardeen. He worked the idea that electrons interact with the atoms of the crystal and join into pairs into a full theory.",
    },
    {
      title: "How it was confirmed",
      body: "In 1957 he published the theory of superconductivity together with Bardeen and Cooper. It is called the BCS theory after the initials of the three; the S stands for Schrieffer.",
    },
  ],
  stories: [
    {
      title: "From electrical engineering to physics",
      body: "At the Massachusetts Institute of Technology he studied electrical engineering for his first two years and then switched to physics.",
    },
    {
      title: "To a high-magnetic-field laboratory",
      body: "From 1992 he was a professor at Florida State University and served as Chief Scientist of the national laboratory for high magnetic fields there. His later research included superconductivity at higher temperatures.",
    },
  ],
  impact: {
    lead: "Research he did as a graduate student became the theory that explains superconductivity. Only what the sources say is listed here.",
    items: [
      {
        label: "BCS theory",
        value: "1957",
        note: "Published the theory of superconductivity with Bardeen and Cooper.",
      },
    ],
    moneyNote:
      "We did not find any official source that puts a monetary figure on the economic effect of the theory of superconductivity. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

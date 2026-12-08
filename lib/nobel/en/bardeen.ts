import type { NobelEn } from "./types";

// バーディーンの英語版。日本語のページ（laureates/bardeen.ts）の訳。新しい事実は足していない。

export const BARDEEN_EN: NobelEn = {
  tagline:
    "He built a semiconductor amplifier (the transistor) and later explained how superconductivity works. He received the Nobel Prize in Physics twice.",
  data: [
    ["Born", "23 May 1908, Madison, Wisconsin, USA"],
    ["Died", "30 January 1991"],
    [
      "Prizes",
      "Nobel Prize in Physics 1956 (the transistor; shared by three) and Nobel Prize in Physics 1972 (BCS theory; shared by three). The 1956 motivation is shown above; the 1972 prize was for the jointly developed theory of superconductivity",
    ],
    ["Affiliation at the time", "University of Illinois (both prizes)"],
    [
      "Education",
      "University of Wisconsin (electrical engineering, 1928); Ph.D. in mathematical physics, Princeton University (1936), under Wigner",
    ],
    [
      "Career",
      "Gulf Research Laboratories, Harvard University, University of Minnesota, Bell Telephone Laboratories (1945–1951), University of Illinois (from 1951)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Amplifiers, which make electrical signals stronger, used electron tubes. People hoped that semiconductors could be used to build smaller and more efficient amplifiers.",
    },
    {
      title: "How he thought about it",
      body: "Quantum mechanics had given a new understanding of the properties of materials. Using those ideas, he studied how electricity flows in semiconductors.",
    },
    {
      title: "How it was confirmed",
      body: "In 1947 Bardeen and Brattain built a semiconductor amplifier, and Shockley developed it further. The device was named the “transistor.” Later, in 1957, Bardeen also formulated the theory of superconductivity (BCS theory) with Cooper and Schrieffer.",
    },
  ],
  stories: [
    {
      title: "From electrical engineering to physics",
      body: "He studied electrical engineering at the University of Wisconsin and earned his doctorate in mathematical physics at Princeton under Wigner.",
    },
    {
      title: "From Bell Labs to Illinois",
      body: "He studied semiconductors at Bell Telephone Laboratories from 1945 to 1951, and from 1951 was Professor of Electrical Engineering and of Physics at the University of Illinois. He was at Illinois when he received both Nobel Prizes.",
    },
  ],
  impact: {
    lead: "He did two major pieces of work: the transistor and the theory of superconductivity. Only what the sources say is listed here.",
    items: [
      {
        label: "The transistor",
        value: "1947",
        note: "Built a semiconductor amplifier with Brattain.",
      },
      {
        label: "BCS theory",
        value: "1957",
        note: "Formulated the theory of superconductivity with Cooper and Schrieffer.",
      },
    ],
    moneyNote:
      "We did not find any official source that puts a monetary figure on the economic effect of the transistor. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

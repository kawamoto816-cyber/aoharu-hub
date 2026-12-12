import type { NobelEn } from "./types";

// ロバート・マリケンの英語版。日本語のページ（laureates/mulliken.ts）の訳。新しい事実は足していない。

export const MULLIKEN_EN: NobelEn = {
  tagline:
    "An American chemist and physicist who used quantum mechanics to develop the idea of “molecular orbitals,” which describe how electrons move in a molecule.",
  data: [
    ["Born", "7 June 1896, Newburyport, United States"],
    ["Died", "31 October 1986"],
    ["Prize", "Nobel Prize in Chemistry 1966 (sole laureate)"],
    ["Affiliation at the time", "University of Chicago (United States)"],
    [
      "Education",
      "1917: graduated from the Massachusetts Institute of Technology; 1921: doctorate, University of Chicago",
    ],
    [
      "Career",
      "1926–1928: New York University; from 1928: University of Chicago (Professor of Physics, 1931)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In Bohr’s model of the atom, electrons move in “shells” around the nucleus, each holding a fixed number. Atoms were thought to bond by sharing electrons to fill their shells.",
    },
    {
      title: "How he thought about it",
      body: "How do electrons move inside a molecule? Mulliken set out to describe in more detail how atoms share electrons.",
    },
    {
      title: "How it was confirmed",
      body: "From the mid-1920s he used quantum mechanics to build a detailed model, “molecular orbitals,” describing the motion of electrons in molecules. With it he organised the various electronic states of molecules.",
    },
  ],
  stories: [
    {
      title: "Son of a chemistry professor",
      body: "His father was a professor of organic chemistry.",
    },
    {
      title: "As a professor of physics",
      body: "Although he received the prize in chemistry, he long served as a professor of physics at the University of Chicago, and from 1961 as a professor of physics and chemistry.",
    },
    {
      title: "Cars, carpets and art",
      body: "His pleasures were driving, Oriental carpets and art.",
    },
  ],
  impact: {
    lead: "He developed a way of describing the motion of electrons in molecules, deepening understanding of the chemical bond. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Molecular orbitals",
        value: "From the mid-1920s",
        note: "He used quantum mechanics to build a model describing the motion of electrons in molecules.",
      },
      {
        label: "Organising electronic states",
        value: "Various states of molecules",
        note: "He organised the electronic states of molecules mainly with the idea of molecular orbitals.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

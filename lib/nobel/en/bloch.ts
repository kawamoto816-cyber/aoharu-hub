import type { NobelEn } from "./types";

// フェリックス・ブロッホの英語版。日本語のページ（laureates/bloch.ts）の訳。新しい事実は足していない。

export const BLOCH_EN: NobelEn = {
  tagline:
    "Using the fact that atomic nuclei behave like tiny magnets, he devised a way to study the nuclei inside matter with radio waves. Purcell made the same discovery independently at about the same time.",
  photoAlt: "Black-and-white portrait photograph of a man in a suit",
  photoCaption: "Felix Bloch (1952)",
  data: [
    ["Born", "23 October 1905, Zurich, Switzerland"],
    ["Died", "10 September 1983"],
    ["Prize", "Nobel Prize in Physics 1952 (with Purcell; one half)"],
    ["Affiliation at the time", "Stanford University (United States)"],
    [
      "Education",
      "Federal Institute of Technology in Zurich; University of Leipzig (doctorate under Heisenberg, 1928)",
    ],
    [
      "Career",
      "1934: Stanford University; 1954: first Director-General of CERN (a European research laboratory) for one year; 1961: Professor, Stanford University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The protons and neutrons in an atomic nucleus behave like tiny spinning magnets, so they line up in a magnetic field. Was there a way to measure the properties of these tiny magnets more precisely?",
    },
    {
      title: "How he thought about it",
      body: "Radio waves can change the orientation of the nuclei. When they return to their original orientation, the nuclei emit radio waves at a frequency fixed for each element. Bloch devised a way to pick up these radio waves as an electrical signal (nuclear induction).",
    },
    {
      title: "How it was confirmed",
      body: "In 1946 Bloch and Purcell, each working independently, completed methods for measuring nuclear magnetism precisely. Nuclei in solids, liquids and gases could be examined, and it became possible to study the composition of matter.",
    },
  ],
  stories: [
    {
      title: "From engineer to physicist",
      body: "He entered the Federal Institute of Technology in Zurich intending to become an engineer, but switched to physics after a year. He attended lectures by Schrödinger and Debye.",
    },
    {
      title: "The magnetism of the neutron",
      body: "In 1939 he measured the strength of the neutron as a magnet to an accuracy of about 1 percent.",
    },
    {
      title: "To America, and then to a European laboratory",
      body: "He left Germany in 1933 and moved to Stanford University in the United States in 1934. In 1954 he served for a year as the first Director-General of CERN, a European research laboratory.",
    },
  ],
  impact: {
    lead: "He opened up a way to measure nuclear magnetism precisely, which became a tool for studying the composition of matter. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "A precise method of measurement",
        value: "1946",
        note: "Together with Purcell, he developed a method for measuring nuclear magnetism precisely.",
      },
      {
        label: "The magnetism of the neutron",
        value: "Accuracy of about 1 percent",
        note: "In 1939 he measured the magnetic strength of the neutron.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

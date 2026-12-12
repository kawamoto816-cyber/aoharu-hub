import type { NobelEn } from "./types";

// ジョン・コッククロフトの英語版。日本語のページ（laureates/cockcroft.ts）の訳。新しい事実は足していない。

export const COCKCROFT_EN: NobelEn = {
  tagline:
    "Together with Walton, he built an “accelerator” that speeds up protons with strong electricity, and broke up the nucleus of lithium into two alpha particles.",
  photoAlt:
    "Black-and-white portrait photograph of a man in glasses with his hand against his cheek",
  photoCaption: "John Cockcroft (1951)",
  data: [
    ["Born", "27 May 1897, Todmorden, United Kingdom"],
    ["Died", "18 September 1967"],
    ["Prize", "Nobel Prize in Physics 1951 (with Walton; one half)"],
    [
      "Affiliation at the time",
      "Atomic Energy Research Establishment (Harwell), United Kingdom",
    ],
    [
      "Education",
      "Mathematics and electrical engineering in Manchester; University of Cambridge (mathematical tripos 1924)",
    ],
    [
      "Career",
      "1924: research under Rutherford at the Cavendish Laboratory, Cambridge; 1939: Professor, University of Cambridge; 1959: Master of Churchill College, Cambridge",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Rutherford had turned nitrogen into oxygen by bombarding it with alpha particles from radioactive substances. But with alpha particles, only a very few kinds of nuclear reaction could be brought about.",
    },
    {
      title: "How he thought about it",
      body: "From 1928 Cockcroft, together with Walton, built an “accelerator,” a machine that makes protons very fast by strong electric force. They aimed to produce particles that could penetrate more deeply.",
    },
    {
      title: "How it was confirmed",
      body: "In 1932, when the accelerated protons struck lithium, the lithium nucleus split and two alpha particles were formed. They had succeeded in turning one atomic nucleus into another with artificially accelerated particles.",
    },
  ],
  stories: [
    {
      title: "Born into a cotton-manufacturing family",
      body: "He was born into a family that had manufactured cotton goods for generations.",
    },
    {
      title: "An apprentice at an electrical company",
      body: "After studying electrical engineering in Manchester, he worked for two years as an apprentice at an electrical company. He then studied mathematics at the University of Cambridge.",
    },
    {
      title: "Research with Kapitza too",
      body: "At Cambridge he first worked with Kapitza on strong magnetic fields and very low temperatures. In 1933 he also produced artificial radioactivity using protons.",
    },
  ],
  impact: {
    lead: "He showed that atomic nuclei can be changed with an accelerator, creating a new tool for nuclear research. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Changing the nucleus of lithium",
        value: "1932",
        note: "He bombarded lithium with accelerated protons and turned its nucleus into two alpha particles.",
      },
      {
        label: "Honorary doctorates",
        value: "About 19 universities",
        note: "He received honorary doctorates from about 19 universities.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

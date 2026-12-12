import type { NobelEn } from "./types";

// ポール・ディラックの英語版。日本語のページ（laureates/dirac.ts）の訳。新しい事実は足していない。

export const DIRAC_EN: NobelEn = {
  tagline:
    "He created an equation that unites quantum theory with Einstein’s theory of relativity. From it he reasoned that there must be a particle like the electron but with positive charge (the positron), which was later found by experiment.",
  photoAlt: "Black-and-white portrait photograph of a man",
  photoCaption: "Paul Dirac (1933)",
  data: [
    ["Born", "8 August 1902, Bristol, United Kingdom"],
    ["Died", "20 October 1984"],
    ["Prize", "Nobel Prize in Physics 1933 (one half each with Schrödinger)"],
    ["Affiliation at the time", "University of Cambridge"],
    [
      "Education",
      "University of Bristol (degree in electrical engineering 1921, then two years of mathematics); University of Cambridge (doctorate 1926)",
    ],
    [
      "Career",
      "1932: Lucasian Professor of Mathematics, University of Cambridge; 1930: Fellow of the Royal Society",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In 1925–1926 a quantum theory was born that correctly describes the energy levels of the electrons in an atom. But its equations needed to be recast so as to agree with Einstein’s theory of relativity.",
    },
    {
      title: "How he thought about it",
      body: "In 1928 Dirac created an equation of quantum theory that fully agrees with the theory of relativity. It brings special relativity into Schrödinger’s equation. This equation is described as a fruitful union of relativity and quantum theory.",
    },
    {
      title: "How it was confirmed",
      body: "Among the solutions of the equation was one describing a particle the same as the electron but with positive charge. This particle is called the “positron,” and in 1932 Anderson found it by experiment.",
    },
  ],
  stories: [
    {
      title: "From electrical engineering to mathematics",
      body: "He first studied electrical engineering at the University of Bristol and took his degree in 1921. He then studied mathematics for two years and began research at the University of Cambridge.",
    },
    {
      title: "To Japan with Heisenberg",
      body: "In 1929, after spending five months in the United States, he travelled round the world. On that journey he visited Japan together with Heisenberg and returned by way of Siberia.",
    },
    {
      title: "Lucasian Professor",
      body: "In 1932 he became Lucasian Professor of Mathematics at the University of Cambridge. His book “The Principles of Quantum Mechanics” (1930) went up to a third edition (1947).",
    },
  ],
  impact: {
    lead: "Dirac’s equation united relativity and quantum theory and predicted the existence of a new particle (the positron). Only what is stated in the sources is listed here.",
    items: [
      {
        label: "A quantum theory that agrees with relativity",
        value: "1928",
        note: "He created a new equation describing the electron.",
      },
      {
        label: "Discovery of the positron",
        value: "1932",
        note: "Anderson found it by experiment, and in 1933 it was also confirmed by phenomena such as the creation of particle pairs.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};

import type { NobelEn } from "./types";

// ヴォルフガング・パウリの英語版。日本語のページ（laureates/pauli.ts）の訳。新しい事実は足していない。

export const PAULI_EN: NobelEn = {
  tagline:
    "He discovered the “exclusion principle”: in a single atom, no two electrons can be in exactly the same state. He was also the first to propose that a particle called the neutrino exists.",
  photoAlt:
    "Black-and-white portrait photograph of a man, with the photographer’s signature at the lower right",
  photoCaption: "Wolfgang Pauli",
  data: [
    ["Born", "25 April 1900, Vienna, Austria"],
    ["Died", "15 December 1958, Zurich, Switzerland"],
    ["Prize", "Nobel Prize in Physics 1945 (sole laureate)"],
    ["Affiliation at the time", "Princeton University (United States)"],
    ["Education", "University of Munich (under Sommerfeld; doctorate 1921)"],
    [
      "Career",
      "Assistant to Born in Göttingen; research under Bohr in Copenhagen; 1923–1928: lecturer, University of Hamburg; later Professor of Theoretical Physics, Federal Institute of Technology, Zurich",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In Bohr’s model of the atom, electrons move in fixed orbits around the nucleus. Then how are many electrons arranged in those orbits?",
    },
    {
      title: "How he thought about it",
      body: "In 1925 Pauli introduced two new numbers describing the state of an electron. He then proposed the principle that “in a single atom, no two electrons have exactly the same set of numbers (quantum numbers).”",
    },
    {
      title: "How it was confirmed",
      body: "This exclusion principle neatly brought together what was then known about the structure of atoms. Later it was found that the same principle applies to the protons and neutrons in the atomic nucleus.",
    },
  ],
  stories: [
    {
      title: "An account of relativity as a student",
      body: "While still a student, barely out of his teens, he wrote an article on the theory of relativity for an encyclopaedia of mathematics (1920).",
    },
    {
      title: "The invisible particle, the neutrino",
      body: "He was the first to propose the existence of the neutrino, a particle with no electric charge that carries away energy when radioactive atoms decay.",
    },
    {
      title: "Famous teachers",
      body: "He studied under Sommerfeld in Munich, was assistant to Born in Göttingen, and did research under Bohr in Copenhagen.",
    },
  ],
  impact: {
    lead: "The exclusion principle became a foundation for understanding the structure of atoms and atomic nuclei. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Year he proposed the exclusion principle",
        value: "1925",
        note: "The principle that no two electrons have the same set of quantum numbers.",
      },
      {
        label: "It applies to the nucleus too",
        value: "Protons and neutrons",
        note: "Later it was found to apply to the protons and neutrons in the atomic nucleus.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
